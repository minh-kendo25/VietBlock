// Optional browser smoke test. Start the site and install Playwright + Chromium
// locally, then run node tests/editor.browser.mjs (VB_URL overrides port 5186).
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { unzipSync, strFromU8 } from "fflate";
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({
  channel: process.env.VB_BROWSER,
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1350, height: 815 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://api.github.com/**", (route) => route.abort());
  await page.route("https://img.shields.io/**", (route) => route.abort());
  const url = new URL(
    "/pages/signal/?lang=vi&edit=1",
    process.env.VB_URL || "http://127.0.0.1:5186",
  );
  await page.goto(url.href);
  const click = (selector) => page.locator(selector).first().click();
  const heading = page.locator(".ink-view h1").first();
  const change = async (value) => {
    await heading.click();
    await page.keyboard.insertText(value);
  };
  await click(".wb-write");
  await page.locator(".draft-entry").waitFor({ state: "detached" });
  assert.equal(
    await heading.evaluate((el) =>
      el.checkVisibility({ opacityProperty: true }),
    ),
    true,
  );
  const original = await heading.textContent();
  const headline = "Đêm nhạc";
  await change(headline);
  await page.reload();
  await click(".wb-write");
  assert.equal(await heading.textContent(), headline);
  await change("Hủy thay đổi này");
  await page.keyboard.press("Escape");
  await page.reload();
  await click(".wb-write");
  assert.equal(await heading.textContent(), headline);
  await change("Sân khấu");
  await page.keyboard.press("Enter");
  await click(".ink-switch button:last-child");
  await click(".ink-view .sample-top nav a");
  await page.waitForFunction(
    () => document.querySelector(".ink-view")?.scrollTop > 0,
  );
  assert.equal(new URL(page.url()).hash, "");
  await click(".ink-switch button:first-child");
  await click(".wb-undo");
  assert.equal(await heading.textContent(), headline);
  await click(".again");
  assert.equal(await heading.textContent(), "Sân khấu");
  await click(".wb-write");
  await click("#festival-timetable .try-block");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "ZIP", exact: true }).click();
  const file = await download;
  const zip = unzipSync(await readFile(await file.path()));
  assert.match(strFromU8(zip["src/App.tsx"]), /theme="midnight" color="cyan"/);
  await file.delete();
  await page.keyboard.press("Escape");
  await click(".wb-preview");
  await click(".sample-top nav a");
  assert.equal(
    await page.locator(".wb-studio").getAttribute("data-editing"),
    "false",
  );
  assert.equal(
    await page.locator("main.sample h1").first().textContent(),
    "Sân khấu",
  );
  assert.notEqual(original, headline);
  assert.deepEqual(errors, []);
  console.log(
    "Editor: cover, recovery, cancel, anchors, history and block ZIP passed",
  );
} finally {
  await browser.close();
}
