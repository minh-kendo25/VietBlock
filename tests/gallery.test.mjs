import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { unzipSync, strFromU8 } from "fflate";
import React from "react";
import { renderToString } from "react-dom/server";
import * as library from "../lib/index.js";
import { blocks, presets, styles, colors } from "../src/catalog-data.mjs";
test("Gallery distinguishes 50 layouts from 100 curated style presets", () => {
  assert.equal(blocks.length, 50);
  assert.equal(presets.length, 100);
  assert.equal(new Set(presets.map((p) => p.id)).size, 100);
  assert.equal(styles.length, 6);
  assert.equal(colors.length, 8);
  assert.equal(new Set(blocks.map((b) => b.category)).size, 17);
  assert.deepEqual(blocks.filter((block) => block.category === "Giáng sinh").map((block) => block.id), [
    "christmas-tree", "snowman-lantern",
  ]);
  assert.deepEqual(blocks.filter((block) => block.category === "Bản sắc Việt").map((block) => block.id), [
    "dong-son-drum", "dong-son-orbit", "bamboo-atelier", "river-postcard",
  ]);
  for (const category of ["EDM", "Công nghệ", "Học thuật"]) {
    assert.equal(blocks.filter((b) => b.category === category).length, 4, category);
  }
  for (const b of blocks)
    assert.equal(presets.filter((p) => p.blockId === b.id).length, 2, b.id);
  for (const p of presets) {
    assert.ok(styles.some((s) => s.id === p.theme));
    assert.ok(colors.some((c) => c.id === p.color));
  }
});
test("Every preset archive contains its declared theme and color and a rendering component", async () => {
  for (const p of presets) {
    const zip = unzipSync(await readFile(`dist/downloads/${p.id}.zip`));
    const app = strFromU8(zip["src/App.tsx"]);
    assert.ok(app.includes(`theme="${p.theme}"`), p.id);
    assert.ok(app.includes(`color="${p.color}"`), p.id);
    assert.ok(zip["src/theme-frame.tsx"]);
    const html = renderToString(
      React.createElement(
        library.ThemeFrame,
        { theme: p.theme, color: p.color },
        React.createElement(library[p.component]),
      ),
    );
    assert.ok(html.includes(`vb-theme-${p.theme}`), p.id);
  }
});
