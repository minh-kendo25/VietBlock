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
import { blocks } from "../src/catalog-data.mjs";
const root = resolve(import.meta.dirname, "..");
process.chdir(root);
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
  minify: false,
});
await build({
  entryPoints: ["src/catalog.tsx"],
  outfile: "dist/catalog.js",
  bundle: true,
  format: "esm",
  jsx: "automatic",
  target: "es2022",
  minify: true,
});
await copyFile("src/site.html", "dist/index.html");
await copyFile("LICENSE", "dist/LICENSE");
await cp("legacy/orders", "dist/demo/orders", { recursive: true });
await copyFile("legacy/orders/domain.mjs", "dist/domain.mjs");
const license = await readFile("LICENSE", "utf8");
const css = await readFile("src/styles.css", "utf8");
const shared = await readFile("src/blocks/shared.tsx", "utf8");
const standaloneDev = `import {context} from 'esbuild';\nimport {mkdir,copyFile} from 'node:fs/promises';\nawait mkdir('dist',{recursive:true});\nawait copyFile('index.html','dist/index.html');\nconst ctx=await context({entryPoints:['src/main.tsx'],outfile:'dist/app.js',bundle:true,format:'esm',jsx:'automatic',sourcemap:true});\nawait ctx.watch();\nconst server=await ctx.serve({servedir:'dist',host:'127.0.0.1',port:5187});\nconsole.log('Demo: http://127.0.0.1:'+server.port);\n`;
for (const block of blocks) {
  const component = await readFile(`src/blocks/${block.id}.tsx`, "utf8");
  const example = `import React from 'react';\nimport {${block.component}} from './${block.id}';\nimport './styles.css';\n\nexport default function App(){\n  return <main style={{maxWidth:1000,margin:'40px auto',padding:20}}><${block.component}/></main>;\n}\n`;
  const readme = `# ${block.name}\n\n${block.description}\n\n## Chạy ví dụ độc lập\n\nCần Node.js 22.12+. Giải nén rồi chạy:\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nMở http://127.0.0.1:5187. Nếu cổng đang dùng, đổi port trong dev.mjs.\n\n## Dùng trong dự án React hiện có\n\nCopy src/${block.id}.tsx, src/shared.tsx và src/styles.css vào cùng thư mục của dự án. Import component và CSS như src/App.tsx. Xem các interface TypeScript để truyền dữ liệu hoặc callback. CSS được giới hạn trong các lớp vb-* để giảm xung đột.\n\n## Props\n\n${block.props.map(([name, type, description]) => `- ${name} (${type}): ${description}`).join("\n")}\n\n## Giới hạn\n\nDữ liệu minh họa. Backend của bạn phải kiểm tra quyền, dữ liệu, giá chính thức, trạng thái thanh toán và lịch trống. Không có API key hoặc dữ liệu cá nhân trong gói.\n\n## Giấy phép\n\nMIT — xem LICENSE.\n`;
  const sourceFiles = [
    { name: `${block.id}.tsx`, content: component },
    { name: "shared.tsx", content: shared },
    { name: "styles.css", content: css },
    { name: "App.tsx", content: example },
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
    `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${block.name} · Viet UI Blocks</title><link rel="stylesheet" href="/app.css"><body style="margin:0;background:#f4f7f3"><div id="root"></div><script type="module" src="/app.js"></script></body></html>`,
  );
  files["package.json"] = strToU8(
    JSON.stringify(
      {
        name: `viet-ui-${block.id}-example`,
        version: "0.2.0",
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
  files["dev.mjs"] = strToU8(standaloneDev);
  files["LICENSE"] = strToU8(license);
  await writeFile(
    `dist/downloads/${block.id}.zip`,
    zipSync(files, { level: 6 }),
  );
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
for (const dir of ["src", "scripts", "tests", "legacy"]) await collect(dir);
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
await writeFile("dist/catalog.json", JSON.stringify(blocks, null, 2));
console.log(
  `Built ${blocks.length} React blocks, individual projects, npm tarball and source archive.`,
);
