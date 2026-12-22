import { build } from "esbuild";
import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { resolve } from "node:path";
import { zipSync, strToU8 } from "fflate";
import { pages } from "../src/pages/pages.mjs";
import { components } from "../src/pages/recipe.mjs";
import { coverArt } from "../src/pages/art.mjs";
import { catalogueEntries } from "./catalog-index.mjs";

const out = "dist/pages";
const text = (file) => readFile(file, "utf8");
const contents = async (paths) =>
  (await Promise.all(paths.map(text))).join("\n");
const origin = "https://vietblock.io.vn/pages/";
const html = (p) => `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p ? p.name + " · " + p.category[0] : "Trang mẫu React"} | VietBlock</title>
<meta name="description" content="${p?.intro ?? "Dùng thử các trang web React, phối lại từng phần và tải mã nguồn."}">
<link rel="canonical" href="${origin}${p ? p.id + "/" : ""}">
<link rel="icon" href="/vietblock.svg"><link rel="stylesheet" href="/catalog.css">
<script defer src="/site-analytics.js"></script></head>
<body data-page="${p?.id ?? ""}"><div id="root"></div><script type="module" src="/catalog.js"></script></body></html>`;

export async function buildPages({
  devServer,
  devDependencies,
  zipOptions,
  fontNotices,
}) {
  const illustrations = await import("../lib/index.js");
  await mkdir(out, { recursive: true });
  await cp("src/pages/thumbs", out + "/thumbs", { recursive: true });
  const ids = ["shop", ...catalogueEntries.map((b) => b.id)];
  const meta = {};
  const base = [
    "src/font-faces.css",
    "src/styles.css",
    "src/themes.css",
    "src/typography.css",
  ];
  const kit = {};
  const optional = new Set();
  const playerStyles = [];
  const files = new Set([
    "src/pages/page.tsx",
    "src/pages/interior.tsx",
    "src/pages/wording.ts",
    "src/pages/exhibits.tsx",
    "src/pages/grid.mjs",
    "src/pages/effects.tsx",
    "src/pages/shop.tsx",
    "src/pages/page.css",
    "LICENSE",
  ]);
  for (const id of ids.slice(1)) {
    const block = catalogueEntries.find((b) => b.id === id);
    const paths = [];
    for (const path of block.files) {
      if (path.startsWith("src/blocks/")) {
        files.add(path);
        paths.push(path);
      } else if (path.endsWith(".css") && !base.includes(path)) {
        optional.add(path);
        paths.push(path.replace("src/", "src/optional/"));
      }
    }
    meta[id] = { ...block.name, description: block.description, component: block.component, files: paths };
  }
  for (const file of files) kit[file] = await readFile(file);

  for (const file of optional) {
    let css = await text(file);
    if (file === "src/meme-portrait.css") {
      const data = await readFile("src/assets/judge-whiskers.webp");
      css = css.replace(
        "./assets/judge-whiskers.webp",
        "data:image/webp;base64," + data.toString("base64"),
      );
    }
    playerStyles.push(css);
    kit[file.replace("src/", "src/optional/")] = strToU8(css);
  }
  for (const notice of fontNotices)
    kit["FONT-LICENSES/" + notice.name] = strToU8(notice.content);
  kit["src/base.css"] = strToU8(await contents(base));
  kit["dev.mjs"] = strToU8(
    devServer(`import { readdir } from "node:fs/promises";
for (const name of await readdir(".")) {
  if (name.endsWith(".svg")) await copyFile(name, "dist/" + name);
}
`),
  );
  kit["package.json"] = strToU8(
    JSON.stringify(
      {
        name: "vietblock-page",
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
  kit["index.html"] = strToU8(
    '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VietBlock</title><link rel="stylesheet" href="./app.css"><div id="root"></div><script type="module" src="./app.js"></script></html>',
  );
  kit["README.md"] = strToU8(
    "# VietBlock · Trang mẫu\n\nNode.js 22.12+. Chạy npm install rồi npm run dev và mở http://127.0.0.1:5187/.\n\nSửa nội dung và thứ tự trong src/main.tsx, props trong src/pages/sections.tsx và giao diện trong src/pages/page.css. Các block nằm trong src/blocks. Giữ LICENSE và FONT-LICENSES khi phân phối.\n\nDữ liệu mẫu chỉ ở trình duyệt. Hãy nối backend để lưu dữ liệu, xác minh đơn hàng hoặc nhận lịch thật.\n",
  );
  await writeFile(out + "/kit.zip", zipSync(kit, zipOptions));
  const config = {
    bundle: true,
    format: "esm",
    jsx: "automatic",
    target: "es2022",
    minify: true,
  };
  await build({
    ...config,
    stdin: {
      contents:
        'import { lazy } from "react"; import { mount } from "./app"; mount(lazy(() => import("virtual:studio")));',
      loader: "tsx",
      resolveDir: resolve("src/pages"),
    },
    plugins: [
      {
        name: "studio-route",
        setup(ctx) {
          ctx.onResolve({ filter: /^virtual:studio$/ }, () => ({
            path: "studio",
            namespace: "studio",
          }));
          ctx.onLoad({ filter: /.*/, namespace: "studio" }, () => ({
            contents:
              components(ids, meta) +
              '\nimport {Studio} from "./studio"; const meta=' +
              JSON.stringify(meta) +
              "; export default function Route(props){return <Studio {...props} sections={sections} meta={meta} />}",
            loader: "tsx",
            resolveDir: resolve("src/pages"),
          }));
        },
      },
    ],
    loader: { ".webp": "dataurl", ".woff2": "file" },
    assetNames: "fonts/[name]-[hash]",
    publicPath: "/",
    splitting: true,
    outdir: "dist",
    entryNames: "catalog",
    chunkNames: "chunks/[name]-[hash]",
  });
  await cp("src/assets/poster/LICENSE", "dist/fonts/BarlowCondensed-OFL.txt");
  // The portable HTML export uses the same renderers, with the artwork inlined.
  await build({
    ...config,
    format: "iife",
    stdin: {
      contents:
        components(ids, meta) +
        `
      import {Page} from "./page";
      import {createRoot} from "react-dom/client";
      const data=JSON.parse(document.getElementById("model").textContent);
      createRoot(document.getElementById("root")).render(<Page {...data} sections={sections}/>);`,
      resolveDir: resolve("src/pages"),
      loader: "tsx",
    },
    outfile: out + "/player.js",
  });
  await writeFile(
    out + "/player.css",
    [
      await contents(base),
      ...playerStyles,
      await text("src/pages/page.css"),
    ].join("\n"),
  );
  await writeFile(out + "/index.html", html());
  // Reuse the actual engraved bird vector without loading the drum renderer in the gallery.
  const { outputFiles } = await build({
    entryPoints: ["src/blocks/dong-son-bird.ts"],
    write: false,
    format: "esm",
  });
  const { dongSonBirdPath } = await import(
    "data:text/javascript," + encodeURIComponent(outputFiles[0].text)
  );
  for (const p of pages) {
    await mkdir(out + "/" + p.id, { recursive: true });
    await writeFile(out + "/" + p.id + "/index.html", html(p));
    const art = p.artwork ? illustrations[p.artwork]() : coverArt(p.id, dongSonBirdPath);
    await writeFile(out + "/" + p.id + "/cover.svg", art);
    // Inactive tiles must not run an independent SVG animation timeline.
    await writeFile(
      out + "/" + p.id + "/still.svg",
      art.replace(/<style>[\s\S]*?<\/style>/g, ""),
    );
    for (const i of p.products?.keys() ?? []) {
      await writeFile(
        out + "/" + p.id + "/item-" + i + ".svg",
        coverArt(p.id, dongSonBirdPath, i),
      );
    }
  }
  const urls = ["", ...pages.map((p) => p.id + "/")]
    .map((path) => "  <url><loc>" + origin + path + "</loc></url>")
    .join("\n");
  await writeFile(
    "dist/sitemap.xml",
    (await text("src/sitemap.xml")).replace("</urlset>", urls + "\n</urlset>"),
  );
}
