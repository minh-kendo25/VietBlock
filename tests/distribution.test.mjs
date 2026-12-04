import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { unzipSync, strFromU8 } from "fflate";
import { build } from "esbuild";
import React from "react";
import { renderToString } from "react-dom/server";
import * as library from "../lib/index.js";
import { blocks } from "../src/catalog-data.mjs";

test("All component exports render without the catalogue or browser globals", () => {
  assert.equal(blocks.length, 32);
  for (const block of blocks) {
    const html = renderToString(React.createElement(library[block.component]));
    assert.ok(html.length > 300, block.id);
    assert.ok(html.includes("vb-root"), block.id);
  }
});
test("Every downloadable block has actual source and a buildable standalone example", async () => {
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
    assert.equal(styles.includes("data:image/webp;base64,"), block.id === "meme-caption");
    assert.equal(
      component,
      await readFile(`src/blocks/${block.id}.tsx`, "utf8"),
    );
    const folder = `work/extracted/${block.id}`;
    for (const [name, contents] of Object.entries(zip)) {
      const path = `${folder}/${name}`;
      await mkdir(path.substring(0, path.lastIndexOf("/")), {
        recursive: true,
      });
      await writeFile(path, contents);
    }
    await build({
      entryPoints: [`${folder}/src/main.tsx`],
      bundle: true,
      format: "esm",
      jsx: "automatic",
      write: false,
      outdir: `${folder}/dist`,
    });
  }
});
test("Source archive excludes hosting identity, Git history and user data", async () => {
  const zip = unzipSync(
    await readFile("dist/downloads/viet-ui-blocks-source.zip"),
  );
  assert.ok(zip["src/blocks/orders-table.tsx"]);
  assert.ok(zip["scripts/build.mjs"]);
  assert.ok(zip["package-lock.json"]);
  for (const name of Object.keys(zip))
    assert.ok(
      !/(^|\/)(\.git|\.openai|\.env|node_modules)(\/|$)/.test(name),
      name,
    );
});
