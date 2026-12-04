import { build } from "esbuild";
import { zipSync, strToU8 } from "fflate";
import {
  readFile,
  writeFile,
  mkdir,
  cp,
  readdir,
  copyFile,
} from "node:fs/promises";
import { resolve, join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { blocks, presets, exampleCode } from "../src/catalog-data.mjs";
const root = resolve(import.meta.dirname, "..");
process.chdir(root);
await import("./sync-readme.mjs");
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
await build({
  entryPoints: ["src/catalog.tsx"],
  outfile: "dist/catalog.js",
  bundle: true,
  format: "esm",
  jsx: "automatic",
  target: "es2022",
  minify: true,
  loader: { ".webp": "dataurl" },
});
await copyFile("src/site.html", "dist/index.html");
await copyFile("LICENSE", "dist/LICENSE");
await cp("legacy/orders", "dist/demo/orders", { recursive: true });
await copyFile("legacy/orders/domain.mjs", "dist/domain.mjs");
const license = await readFile("LICENSE", "utf8");
const css = (
  await Promise.all(
    [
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
    ].map((path) => readFile(path, "utf8")),
  )
).join("\n");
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
const dev = `import {context} from 'esbuild';\nimport {mkdir,copyFile} from 'node:fs/promises';\nawait mkdir('dist',{recursive:true});\nawait copyFile('index.html','dist/index.html');\nconst ctx=await context({entryPoints:['src/main.tsx'],outfile:'dist/app.js',bundle:true,format:'esm',jsx:'automatic',sourcemap:true});\nawait ctx.watch();\nconst server=await ctx.serve({servedir:'dist',host:'127.0.0.1',port:5187});\nconsole.log('Demo: http://127.0.0.1:'+server.port);\n`;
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
    { name: "styles.css", content: block.id === "meme-caption" ? memeCss : css },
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
        version: "0.4.0",
        private: true,
        type: "module",
        scripts: { dev: "node dev.mjs" },
        dependencies: { react: "19.3.1", "react-dom": "19.3.1" },
        devDependencies: { esbuild: "0.28.2" },
      },
      null,
      2,
    ),
  );
  files["dev.mjs"] = strToU8(dev);
  files["LICENSE"] = strToU8(license);
  for (const notice of fontNotices)
    files[`FONT-LICENSES/${notice.name}`] = strToU8(notice.content);
  await writeFile(
    `dist/downloads/${block.id}.zip`,
    zipSync(files, { level: 6 }),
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
      zipSync(variant, { level: 6 }),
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
const source = {};
async function collect(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) await collect(path);
    else
      source[path.replaceAll("\\", "/")] = new Uint8Array(await readFile(path));
  }
}
for (const dir of ["src", "scripts", "tests", "legacy", "docs"]) await collect(dir);
for (const file of [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "README.md",
  "LICENSE",
  "server.mjs",
  ".gitignore",
])
  source[file] = new Uint8Array(await readFile(file));
await writeFile(
  "dist/downloads/viet-ui-blocks-source.zip",
  zipSync(source, { level: 6 }),
);
await writeFile(
  "dist/catalog.json",
  JSON.stringify({ blocks, presets }, null, 2),
);
console.log(
  `Built ${blocks.length} components, ${presets.length} curated presets, standalone downloads and npm library.`,
);
