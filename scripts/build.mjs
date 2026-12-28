import { build } from "esbuild";
import { existsSync } from "node:fs";
import { zipSync, strToU8 } from "fflate";
import {
  readFile,
  writeFile,
  mkdir,
  cp,
  readdir,
  copyFile,
  rm,
} from "node:fs/promises";
import { resolve, join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { blocks, presets, exampleCode } from "../src/catalog-data.mjs";
import { siteCatalogue, blockStylesheets } from "./catalog-index.mjs";
import { buildPages } from "./pages.mjs";
import { buildCommerceInstall } from "./commerce-install.mjs";
const root = resolve(import.meta.dirname, "..");
process.chdir(root);
// The downloadable block archive has no Studio sources. Production must never
// silently fall back to that archive's UI.
const siteOnly = process.argv.includes("--site");
const withStudio = existsSync("studio/build.cjs");
if (siteOnly && !withStudio) throw new Error("Missing VietBlock Studio");
const { name: packageName, version, devDependencies } = JSON.parse(
  await readFile("package.json", "utf8"),
);
const zipOptions = { level: 6, mtime: new Date(2000, 0, 1) };
const previousCatalog = await readFile("dist/catalog.json", "utf8")
  .then(JSON.parse)
  .catch((error) => {
    if (error.code !== "ENOENT" && !(error instanceof SyntaxError)) throw error;
  });
const previousBlocks = Array.isArray(previousCatalog?.blocks)
  ? previousCatalog.blocks
  : [];
const previousPresets = Array.isArray(previousCatalog?.presets)
  ? previousCatalog.presets
  : [];
await mkdir("dist/downloads", { recursive: true });
await mkdir("dist/sources", { recursive: true });
await mkdir("lib", { recursive: true });
execFileSync(
  process.execPath,
  [
    "node_modules/typescript/bin/tsc",
    "-p",
    "tsconfig.json",
    "--emitDeclarationOnly",
  ],
  { stdio: "inherit" },
);
await build({
  entryPoints: ["src/blocks/index.ts"],
  outfile: "lib/index.js",
  bundle: true,
  format: "esm",
  external: ["react", "react-dom", "react/jsx-runtime"],
  jsx: "automatic",
  target: "es2022",
});

if (!withStudio) await copyFile("src/site.html", "dist/index.html");
await copyFile("src/site-analytics.js", "dist/site-analytics.js");
await copyFile("src/assets/vietblock.svg", "dist/vietblock.svg");
await copyFile("src/assets/favicon.ico", "dist/favicon.ico");
await copyFile("src/assets/vietblock-icon.png", "dist/vietblock-icon.png");
await copyFile("src/robots.txt", "dist/robots.txt");
await copyFile("src/sitemap.xml", "dist/sitemap.xml");
await copyFile("LICENSE", "dist/LICENSE");
await copyFile("llms.txt", "dist/llms.txt");
if (!siteOnly) await cp("legacy/orders", "dist/demo/orders", { recursive: true });
await copyFile("legacy/orders/domain.mjs", "dist/domain.mjs");
const license = await readFile("LICENSE", "utf8");
const cssPaths = [
      "src/font-faces.css",
      "src/styles.css",
      "src/extra.css",
      "src/themes.css",
      "src/typography.css",
      "src/motion.css",
      "src/experiments.css",
      "src/prism-pass.css",
      "src/material-lab.css",
      "src/space-scenes.css",
      "src/star-atlas.css",
      "src/galactic-current.css",
      "src/edm-collection.css",
      "src/tech-collection.css",
      "src/academic-collection.css",
      "src/poster-collection.css",
      "src/sectors.css",
      "src/editions.css",
      "src/liquid.css",
      "src/heritage-collection.css",
      "src/heritage-motion.css",
      "src/dong-son-feature.css",
      "src/dong-son-orbit.css",
      "src/river-postcard-3d.css",
      "src/christmas-tree.css",
      "src/snowman-lantern.css",
      "src/new-collection.css",
];
const stylesByPath=new Map(await Promise.all(cssPaths.map(async path=>[path,await readFile(path,"utf8")])));
const css=[...stylesByPath.values()].join("\n");
const baseStyles=["src/font-faces.css","src/styles.css","src/themes.css","src/typography.css"];
const stylesBySet=new Map();
function standaloneStyles(block){
  if(block.id==="meme-caption") return memeCss;
  const needs=new Set([...baseStyles,...blockStylesheets(block)]);
  for (const path of needs) if(!stylesByPath.has(path)) throw new Error("Missing CSS for "+block.id+" ("+path+")");
  const ordered=cssPaths.filter(path=>needs.has(path));
  const key=ordered.join("|")
  if(!stylesBySet.has(key)) stylesBySet.set(key,ordered.map(path=>stylesByPath.get(path)).join("\n"));
  return stylesBySet.get(key);
}
const { outputFiles: [portraitStyles] } = await build({
  entryPoints: ["src/meme-portrait.css"],
  bundle: true,
  write: false,
  minify: true,
  loader: { ".webp": "dataurl" },
});
const memeCss = css + "\n" + portraitStyles.text;
await writeFile("lib/styles.css", memeCss);
const shared = await readFile("src/blocks/shared.tsx", "utf8");
const frame = await readFile("src/blocks/theme-frame.tsx", "utf8");
const motionScene = await readFile("src/blocks/motion-scene.tsx", "utf8");
const fontNotices = await Promise.all(
  ["BeVietnamPro-OFL.txt", "NotoSerif-OFL.txt", "README.md"].map(
    async (name) => ({
      name,
      content: await readFile(`src/assets/fonts/${name}`, "utf8"),
    }),
  ),
);
await mkdir("lib/font-licenses", { recursive: true });
for (const notice of fontNotices)
  await writeFile(`lib/font-licenses/${notice.name}`, notice.content);
const devServer = (copyAssets = "") => `import { context } from "esbuild";
import { mkdir, copyFile } from "node:fs/promises";

await mkdir("dist", { recursive: true });
await copyFile("index.html", "dist/index.html");
${copyAssets}const app = await context({
  entryPoints: ["src/main.tsx"],
  outfile: "dist/app.js",
  bundle: true,
  format: "esm",
  jsx: "automatic",
  sourcemap: true,
});
await app.watch();
const server = await app.serve({
  servedir: "dist",
  host: "127.0.0.1",
  port: Number(process.env.PORT ?? 5187),
});
console.log("Demo: http://127.0.0.1:" + server.port);
`;
for (const block of blocks) {
  const component = await readFile(`src/blocks/${block.id}.tsx`, "utf8");
  const dependencies = await Promise.all(
    (block.sourceDependencies ?? []).map(async (name) => ({
      name,
      content: await readFile(`src/blocks/${name}`, "utf8"),
    })),
  );
  const readme = `# ${block.name}\n\n${block.description}\n\n## Chạy ví dụ\n\nNode.js 22.12+. Giải nén, chạy npm install rồi npm run dev. Mở http://127.0.0.1:5187. Nếu cổng đang dùng, đổi port trong dev.mjs.\n\n## Copy vào dự án React\n\nCopy component và các file nó import từ thư mục src vào dự án của bạn, kèm styles.css. Giữ thư mục FONT-LICENSES khi phân phối font đi kèm. Xem App.tsx để import và dùng ThemeFrame.\n\n## Tùy chỉnh\n\nThemeFrame nhận theme: clean, midnight, brutal, glass, editorial, soft. Màu color: emerald, indigo, rose, amber, cyan, violet, slate, lime. Các phong cách thay cả typography, đường nét, độ bo góc và bề mặt, không chỉ màu nút. Font tiếng Việt đã nhúng trong CSS. Dùng motion={false} trên ThemeFrame để tắt chuyển động; các mẫu cũng tôn trọng prefers-reduced-motion.\n\n## Props\n\n${block.props.map(([name, type, description]) => `- ${name} (${type}): ${description}`).join("\n")}\n\n## Giới hạn\n\nDữ liệu, nhân vật, số liệu và giao dịch mẫu chỉ phục vụ minh họa. Backend của bạn chịu trách nhiệm xác thực, dữ liệu thật, giá và thanh toán. Form demo không lưu mật khẩu.\n\n## License\n\nCode MIT — xem LICENSE. Font dùng SIL Open Font License — xem FONT-LICENSES.\n`;
  const sourceFiles = [
    { name: `${block.id}.tsx`, content: component },
    ...dependencies,
    { name: "shared.tsx", content: shared },
    { name: "theme-frame.tsx", content: frame },
    { name: "motion-scene.tsx", content: motionScene },
    { name: "styles.css", content: standaloneStyles(block) },
    { name: "App.tsx", content: exampleCode(block.component, block.id) },
    { name: "README.md", content: readme },
  ];
  await writeFile(`dist/sources/${block.id}.json`, JSON.stringify(sourceFiles));
  const files = {};
  for (const f of sourceFiles)
    files[(f.name === "README.md" ? "" : "src/") + f.name] = strToU8(f.content);
  files["src/main.tsx"] = strToU8(
    `import React from 'react';\nimport {createRoot} from 'react-dom/client';\nimport App from './App';\ncreateRoot(document.getElementById('root')!).render(<App/>);\n`,
  );
  files["index.html"] = strToU8(
    `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${block.name} · Viet UI Blocks</title><link rel="stylesheet" href="/app.css"><body style="margin:0;background:${block.fullscreen ? "#080b15" : "#f2f3f6"}"><div id="root"></div><script type="module" src="/app.js"></script></body></html>`,
  );
  files["package.json"] = strToU8(
    JSON.stringify(
      {
        name: `viet-ui-${block.id}-example`,
        version,
        private: true,
        type: "module",
        scripts: { dev: "node dev.mjs" },
        dependencies: {
          react: devDependencies.react,
          "react-dom": devDependencies["react-dom"],
        },
        devDependencies: { esbuild: devDependencies.esbuild },
      },
      null,
      2,
    ),
  );
  files["dev.mjs"] = strToU8(devServer());
  files["LICENSE"] = strToU8(license);
  for (const notice of fontNotices)
    files[`FONT-LICENSES/${notice.name}`] = strToU8(notice.content);
  await writeFile(
    `dist/downloads/${block.id}.zip`,
    zipSync(files, zipOptions),
  );
  for (const preset of presets.filter((p) => p.blockId === block.id)) {
    const variant = {
      ...files,
      "src/App.tsx": strToU8(
        exampleCode(block.component, block.id, preset.theme, preset.color),
      ),
    };
    await writeFile(
      `dist/downloads/${preset.id}.zip`,
      zipSync(variant, zipOptions),
    );
  }
}
const npmCli =
  process.env.npm_execpath ||
  join(dirname(process.execPath), "node_modules/npm/bin/npm-cli.js");
execFileSync(
  process.execPath,
  [
    npmCli,
    "pack",
    "--pack-destination",
    "dist/downloads",
    "--ignore-scripts",
    "--cache",
    "work/npm-cache",
  ],
  { stdio: "inherit" },
);
await buildCommerceInstall(npmCli, { demos: !siteOnly });
// The classic examples are fixtures for the local package tests only.
if (!siteOnly) await buildPages({ devServer, devDependencies, zipOptions, fontNotices });
const source = {};
async function collect(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name, "en"));
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    if (!entry.isDirectory() && !entry.isFile()) continue;
    const path = join(folder, entry.name);
    if (entry.isDirectory()) await collect(path);
    else
      source[path.replaceAll("\\", "/")] = new Uint8Array(await readFile(path));
  }
}
for (const dir of ["src", "scripts", "tests", "legacy", "docs", "examples"]) await collect(dir);
for (const file of [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "tsconfig.app.json",
  "README.md",
  "AGENTS.md",
  "llms.txt",
  "LICENSE",
  "server.mjs",
  ".gitignore",
])
  source[file] = new Uint8Array(await readFile(file));
await writeFile(
  "dist/downloads/viet-ui-blocks-source.zip",
  zipSync(source, zipOptions),
);
async function removeStaleTemplates(directory, extension, current, previous) {
  const ids = new Set(current.map((entry) => entry.id));
  for (const entry of previous) {
    const id = entry?.id;
    if (
      typeof id !== "string" ||
      !/^[a-z0-9]+(?:-+[a-z0-9]+)*$/.test(id) ||
      ids.has(id)
    ) {
      continue;
    }
    await rm(join(directory, `${id}${extension}`), { force: true });
  }
}
// The previous manifest limits cleanup to artifacts generated by this build.
await removeStaleTemplates("dist/sources", ".json", blocks, previousBlocks);
await removeStaleTemplates(
  "dist/downloads",
  ".zip",
  [...blocks, ...presets],
  [...previousBlocks, ...previousPresets],
);
const previousVersion = previousCatalog?.packageVersion;
if (
  typeof previousVersion === "string" &&
  /^[0-9]+\.[0-9]+\.[0-9]+(?:[-+][a-z0-9.-]+)?$/i.test(previousVersion) &&
  previousVersion !== version
) {
  await rm(join("dist/downloads", `${packageName}-${previousVersion}.tgz`), { force: true });
}
await writeFile(
  "dist/catalog.json",
  JSON.stringify(siteCatalogue(version), null, 2),
);
console.log(
  `Built ${blocks.length} components, ${presets.length} curated presets, standalone downloads and npm library.`,
);

// The standalone UI blocks source archive omits Studio and its media.
if (withStudio) {
  execFileSync(process.execPath, ["studio/build.cjs", "--web"], { stdio: "inherit" });
}
