import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { unzipSync, strFromU8 } from "fflate";
import React from "react";
import { renderToString } from "react-dom/server";
import { ThemeFrame, HeroCentered } from "../lib/index.js";
test("Embedded fonts match files verified for Vietnamese NFC and NFD glyph coverage", async () => {
  const reports = JSON.parse(
    await readFile("src/assets/fonts/coverage.json", "utf8"),
  );
  const faceCss = await readFile("src/font-faces.css", "utf8");
  assert.equal(reports.length, 6);
  for (const report of reports) {
    assert.deepEqual(report.missingVietnameseGlyphs, []);
    assert.ok(report.requiredGlyphs > 100);
    const bytes = await readFile(`src/assets/fonts/${report.file}`);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      report.sha256,
    );
    assert.ok(faceCss.includes(bytes.toString("base64")), report.file);
  }
  const html = await readFile("src/site.html", "utf8");
  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.ok(!html.includes("fonts.gstatic.com"));
});
test("Standalone animated hero carries motion helper, embedded fonts and original font licenses", async () => {
  const zip = unzipSync(await readFile("dist/downloads/hero-centered.zip"));
  assert.ok(zip["src/motion-scene.tsx"]);
  assert.ok(zip["FONT-LICENSES/BeVietnamPro-OFL.txt"]);
  assert.ok(zip["FONT-LICENSES/NotoSerif-OFL.txt"]);
  const css = strFromU8(zip["src/styles.css"]);
  assert.ok(css.includes("data:font/woff2;base64,"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes("Vietblocks Serif"));
  assert.ok(css.includes("@keyframes vb-bar-grow"));
});
test("Motion off is explicit in reusable markup and Canvas hero is safe for server rendering", () => {
  const html = renderToString(
    React.createElement(
      ThemeFrame,
      { motion: false },
      React.createElement(HeroCentered),
    ),
  );
  assert.ok(html.includes('data-motion="off"'));
  assert.ok(html.includes("<canvas"));
  assert.ok(html.includes('data-paused="true"'));
});
