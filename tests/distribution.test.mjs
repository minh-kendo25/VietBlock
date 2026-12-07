import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { unzipSync, strFromU8 } from "fflate";
import { build } from "esbuild";
import React from "react";
import { renderToString } from "react-dom/server";
import * as library from "../lib/index.js";
import { blocks } from "../src/catalog-data.mjs";
import { installBlock } from "../scripts/registry-install.mjs";
import { installBlocks } from "../src/install-data.mjs";

test("All component exports render without the catalogue or browser globals", () => {
  assert.equal(blocks.length, 50);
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
test("Commerce templates install scoped assets and preserve local edits", async (t) => {
  await mkdir("work", { recursive: true });
  const cwd = await mkdtemp(join("work", "commerce-install-test-"));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await mkdir(join(cwd, "src"));
  const registry = resolve("dist/registry");
  for (const [id, { root }] of Object.entries(installBlocks)) {
    const request = { id, cwd, registry };
    const first = await installBlock(request);
    assert.equal(first.location, join("src", "vietblock", id));
    assert.deepEqual(first.files.map(({ name, state }) => [name, state]), [
      [`${id}.tsx`, "added"],
      ["shared.tsx", "added"],
      ["styles.css", "added"],
      ["LICENSE", "added"],
    ]);
    const installed = join(cwd, first.location);
    const css = await readFile(join(installed, "styles.css"), "utf8");
    assert.ok(gzipSync(css).length < 5_000, id);
    assert.ok(css.startsWith(`.${root} {`) || css.includes(`\n.${root} {`), id);
    assert.doesNotMatch(css, /@font-face|data:(?:font|image)|\.vb-commerce-install/);
    for (const other of Object.values(installBlocks)) {
      if (other.root !== root) assert.ok(!css.includes(`.${other.root} `), id);
    }
    const consumerEdit = "/* Local theme override */\n" + css;
    await writeFile(join(installed, "styles.css"), consumerEdit);
    const retry = await installBlock({ ...request, withFonts: true });
    assert.equal(retry.files.find(({ name }) => name === "styles.css").state, "preserved");
    assert.equal(await readFile(join(installed, "styles.css"), "utf8"), consumerEdit);
    const fonts = await readFile(join(installed, "fonts.css"), "utf8");
    assert.ok(fonts.includes(`.${root} { --vb-`) && fonts.includes("Vietblocks Sans"), id);
  }
  await assert.rejects(installBlock({ id: "orders-table", cwd, registry, outDir: ".." }), /inside the current project/);
  await assert.rejects(installBlock({ id: "constructor", cwd, registry }), /Unsupported VietBlock template/);
});

test("Source archive excludes hosting identity, Git history and user data", async () => {
  const zip = unzipSync(
    await readFile("dist/downloads/viet-ui-blocks-source.zip"),
  );
  assert.ok(zip["src/blocks/orders-table.tsx"]);
  assert.ok(zip["scripts/build.mjs"]);
  assert.ok(zip["scripts/mcp.mjs"]);
  assert.ok(zip["AGENTS.md"]);
  assert.ok(zip["package-lock.json"]);
  for (const name of Object.keys(zip))
    assert.ok(
      !/(^|\/)(\.git|\.openai|\.env(?:\.[^/]*)?|node_modules)(\/|$)/.test(name),
      name,
    );
});
