// End-to-end checks for the hosted build. Run from the root after npm run build.
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { chromium } = require("playwright");

async function test() {
  const server = spawn(process.execPath, ["server.mjs"], {
    env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "inherit"]
  });
  let browser;
  try {
    const [output] = await once(server.stdout, "data");
    const origin = new URL(output.toString().split("Local: ")[1].trim()).origin;
    browser = await chromium.launch({channel: "chrome"});
    const page = await browser.newPage({ reducedMotion: "reduce", viewport: {width: 1366, height: 840} });
    page.setDefaultTimeout(12000);
    const errors = [], assets = new Set();
    page.on("pageerror", e => { errors.push(e.message.slice(0,160)); console.error(e.stack?.slice(0,320)); });
    page.on("response", response => {
      if(response.url().startsWith(origin) && response.status() >= 400) errors.push(response.url());
    });
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if(url.protocol === "http:" || url.protocol === "https:"){
        if(url.origin !== origin) return route.abort();
        if(url.pathname.startsWith("/studio/media/")) assets.add(url.pathname);
      }
      return route.continue();
    });

    await page.goto(origin + "/?lang=vi");
    assert.equal(new URL(page.url()).pathname, "/");
    await page.locator("#gallery[open] .covers article").first().waitFor();
    for (const width of [1366,1081,1024,900,801,390]) {
      await page.setViewportSize({width, height: 840});
      const overflow = await page.locator("#gallery").evaluate(el=>el.scrollWidth-el.clientWidth);
      assert(overflow <= 1, "Gallery overflow at " + width + ": " + overflow);
    }
    await page.setViewportSize({width:1366,height:840});
    for (const route of ["/studio", "/studio/index.html", "/pages/", "/pages/signal/", "/demo/commerce/"]) {
      const response = await page.request.get(origin + route + "?lang=en", { maxRedirects:0 });
      assert.equal(response.status(),308);
      assert.equal(response.headers().location,"/?lang=en");
    }
    console.log("Studio route",page.url(),await page.title());
    await page.locator("#gallery[open] .covers article").first().waitFor();
    assert.equal(await page.locator(".covers article").count(),130);
    await page.waitForFunction(()=>document.querySelector(".poster img").naturalWidth > 0);
    assert.equal(assets.size,0);
    console.log("Home redirects, gallery and lazy covers OK");

    const card = key => page.locator('article[data-key="' + key + '"] [data-g=view]');
    for (const key of ["an","drift","earth"]) {
      await card(key).click();
      await page.locator(".liveStage iframe").waitFor();
      const stats = await page.evaluate(()=>{
        const files = Object.values(currentSite.files);
        return { local: files.every(s=>typeof s==="string" && s.startsWith("data:")),
          model:files.some(s=>s.startsWith("data:model/")), count:files.length,
          linked: website(currentSite).includes("/studio/media/") };
      });
      assert(stats.local && !stats.linked, key + " used external media");
      if (key === "drift") assert(stats.model);
      console.log("Embedded preview and export:",key,stats.count,"files");
      if(key!=="earth")await page.locator('[data-g=back]').click();
    }
    await page.locator('[data-g=edit]').click();
    await page.locator("#page .piece").first().waitFor();
    const complete = await page.evaluate(() => {
      const media = [...Object.values(DATA.pics),DATA.shoe,trainer.file];
      return media.every(v=>v.startsWith("data:")) &&
        sites.every(([key]) => Object.values(makeSite(key).files).every(src=>
          typeof src==="string" && !src.startsWith("/studio/media/")));
    });
    assert(complete,"Editor media must be self-contained");
    console.log("All 130 templates checked. Loaded",assets.size,"editor assets");
    await page.setViewportSize({width:390,height:844});
    await page.goto(origin + "/studio/?lang=ja&mau=an");
    assert.equal(page.url(), origin + "/?lang=ja&mau=an");
    await page.locator(".liveStage iframe").waitFor();
    await page.locator('[data-g=back]').click();
    await page.waitForFunction(()=>document.querySelector(".poster img")?.naturalWidth>0);
    assert((await page.locator(".poster img").first().getAttribute("src")).includes("/covers/ja/"));
    assert.deepEqual(errors,[]);
    console.log("Mobile, Japanese deep link and browser errors OK");
  } finally {
    try {await browser?.close();} finally {server.kill();}
  }
}
test().catch(e=>{console.error(String(e.stack).slice(0,900));process.exitCode=1;});
