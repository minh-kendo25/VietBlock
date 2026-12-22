import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { unzipSync, strFromU8 } from "fflate";
import { build } from "esbuild";
import postcss from "postcss";
import parseSelectors from "postcss-selector-parser";
import React from "react";
import { renderToString } from "react-dom/server";
import * as library from "../lib/index.js";
import { blocks, presets } from "../src/catalog-data.mjs";
import { installBlock } from "../scripts/registry-install.mjs";
import { installBlocks, installFileNames } from "../src/install-data.mjs";

test("All component exports render without the catalogue or browser globals", () => {
  assert.equal(blocks.length, 483);
  for (const block of blocks) {
    const html = renderToString(React.createElement(library[block.component]));
    assert.ok(html.length > 300, block.id);
    assert.ok(html.includes("vb-root"), block.id);
  }
});
test("Every downloadable block has actual source and a buildable standalone example", async (t) => {
  await mkdir("work", { recursive: true });
  const extraction = await mkdtemp(join("work", "distribution-"));
  t.after(() => rm(extraction, { recursive: true, force: true }));
  for (const block of blocks) {
    const zip = unzipSync(await readFile(`dist/downloads/${block.id}.zip`));
    for (const name of [
      `src/${block.id}.tsx`,
      "src/shared.tsx",
      "src/theme-frame.tsx",
      "src/styles.css",
      "src/App.tsx",
      "src/main.tsx",
      "package.json",
      "dev.mjs",
      "README.md",
      "LICENSE",
      "FONT-LICENSES/BeVietnamPro-OFL.txt",
      "FONT-LICENSES/NotoSerif-OFL.txt",
      ...(block.sourceDependencies ?? []).map((name) => `src/${name}`),
    ])
      assert.ok(zip[name], `${block.id}: missing ${name}`);
    const pkg = JSON.parse(strFromU8(zip["package.json"]));
    assert.ok(
      pkg.dependencies.react &&
        pkg.dependencies["react-dom"] &&
        pkg.devDependencies.esbuild,
    );
    const component = strFromU8(zip[`src/${block.id}.tsx`]);
    const styles = strFromU8(zip["src/styles.css"]);
    assert.match(styles, /data:font\/woff2;base64,/, block.id);
    assert.equal(
      styles.includes("data:image/webp;base64,"),
      block.id === "meme-caption",
      block.id,
    );
    assert.equal(
      component,
      await readFile(`src/blocks/${block.id}.tsx`, "utf8"),
    );
    const folder = join(extraction, block.id);
    for (const [name, contents] of Object.entries(zip)) {
      const path = join(folder, name);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, contents);
    }
    await build({
      entryPoints: [join(folder, "src", "main.tsx")],
      bundle: true,
      format: "esm",
      jsx: "automatic",
      write: false,
      outdir: join(folder, "dist"),
    });
  }
});
test("All templates install scoped assets, bundle together and preserve local edits", async (t) => {
  await mkdir("work", { recursive: true });
  const cwd = await mkdtemp(join("work", "commerce-install-test-"));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await mkdir(join(cwd, "src"));
  const registry = resolve("dist/registry");
  const installEntries = Object.entries(installBlocks);
  const installedBlocks = blocks.filter(({ install }) => install);
  assert.equal(installEntries.length, blocks.length);
  assert.ok(presets.every(({ install }) => install));
  assert.deepEqual(installedBlocks.map(({ id }) => id).sort(), Object.keys(installBlocks).sort());
  const imports = [];
  const selectorParser = parseSelectors();
  for (const [id, { root, component, demo, asset }] of installEntries) {
    const request = { id, cwd, registry };
    const first = await installBlock(request);
    assert.equal(first.location, join("src", "vietblock", id));
    assert.deepEqual(first.files.map(({ name, state }) => [name, state]),
      installFileNames(id).map((name) => [name, "added"]));
    const installed = join(cwd, first.location);
    const css = await readFile(join(installed, "styles.css"), "utf8");
    assert.ok(gzipSync(css).length < 6_500, id);
    assert.doesNotMatch(css, /@font-face|data:font|data:image\/(?!svg\+xml)|\.vb-commerce-install/);
    if (demo) {
      assert.ok(css.startsWith(`.${root} {`) || css.includes(`\n.${root} {`), id);
    } else {
      const scope = `:where(.${root})`;
      postcss.parse(css).walkRules(({ selector, parent }) => {
        if (parent.name?.endsWith("keyframes")) return;
        for (const parsed of selectorParser.astSync(selector).nodes) {
          const text = parsed.toString().trim();
          assert.ok(text === `.${root}.vb-root` || text.includes(scope), `${id}: ${text}`);
        }
      });
    }
    if (asset) {
      assert.ok(css.includes(`./${asset}`), id);
      assert.deepEqual(await readFile(join(installed, asset)), await readFile(`src/assets/${asset}`), id);
    }
    const installedSource = await readFile(join(installed, `${id}.tsx`), "utf8");
    assert.equal(installedSource, await readFile(`src/blocks/${id}.tsx`, "utf8"), id);
    imports.push(`import { ${component} } from "./vietblock/${id}/${id}.tsx";`);
    imports.push(`import "./vietblock/${id}/styles.css";`);
    const consumerEdit = "/* Local theme override */\n" + css;
    await writeFile(join(installed, "styles.css"), consumerEdit);
    const retry = await installBlock({ ...request, withFonts: true });
    assert.equal(retry.files.find(({ name }) => name === "styles.css").state, "preserved");
    assert.equal(await readFile(join(installed, "styles.css"), "utf8"), consumerEdit);
    const fonts = await readFile(join(installed, "fonts.css"), "utf8");
    assert.ok(fonts.includes(`.${root} { --vb-`) && fonts.includes("Vietblocks Sans"), id);
    if (css.includes("var(--vb-font-serif")) assert.ok(fonts.includes("Vietblocks Serif"), id);
  }
  await assert.rejects(installBlock({ id: "orders-table", cwd, registry, outDir: ".." }), /inside the current project/);
  await assert.rejects(installBlock({ id: "constructor", cwd, registry }), /Unsupported VietBlock template/);
  const consumer = join(cwd, "src", "consumer.tsx");
  const tree = installEntries.map(([, { component }]) => `<${component} />`).join("\n");
  await writeFile(consumer, `import React from "react";\n${imports.join("\n")}\nexport const App = () => <>${tree}</>;`);
  const bundle = await build({
    entryPoints: [consumer], bundle: true, write: false, outdir: join(cwd, "dist"),
    jsx: "automatic", loader: { ".webp": "file" },
  });
  assert.ok(bundle.outputFiles.some((file) => file.path.endsWith(".webp")));
  for (const [id, keyframe] of [["aperture-camera", "vb-camera-float"], ["material-lab", "vb-bubble-morph"], ["climate-observatory", "vb-weather-fall"]]) {
    const css = await readFile(join(cwd, "src", "vietblock", id, "styles.css"), "utf8");
    assert.ok(css.includes(`@keyframes ${keyframe}`), id);
  }
});

test("Source archive excludes hosting identity, Git history and user data", async () => {
  const zip = unzipSync(
    await readFile("dist/downloads/viet-ui-blocks-source.zip"),
  );
  assert.ok(zip["src/blocks/orders-table.tsx"]);
  assert.ok(zip["scripts/build.mjs"]);
  assert.ok(zip["tsconfig.app.json"]);
  assert.ok(zip["src/assets.d.ts"]);
  assert.ok(zip["scripts/mcp.mjs"]);
  assert.ok(zip["AGENTS.md"]);
  assert.ok(zip["package-lock.json"]);
  for (const name of Object.keys(zip))
    assert.ok(
      !/(^|\/)(\.git|\.openai|\.env(?:\.[^/]*)?|node_modules)(\/|$)/.test(name),
      name,
    );
});
