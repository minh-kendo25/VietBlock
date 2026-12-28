import {layout, place, span, gaps, resizeTile} from "../src/pages/grid.mjs";
import test from "node:test";
import { blockGroups,kind } from "../src/pages/kinds.mjs";
import { sectors, sectorBlocks } from "../src/sectors.mjs";
import { pages } from "../src/pages/pages.mjs";
import { blocksFor, readSections } from "../src/pages/recipe.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { unzipSync, strFromU8 } from "fflate";
import React from "react";
import { renderToString } from "react-dom/server";
import * as library from "../lib/index.js";
import { blocks, presets, styles, colors } from "../src/catalog-data.mjs";
import { createSourceCache } from "../src/source-cache.mjs";
test("Gallery distinguishes 483 layouts from 1449 curated style presets", () => {
  assert.equal(blocks.length, 483);
  assert.equal(presets.length, 1449);
  assert.equal(new Set(presets.map((p) => p.id)).size, 1449);
  assert.equal(styles.length, 6);
  assert.equal(colors.length, 8);
  assert.equal(new Set(blocks.map((b) => b.category)).size, 60);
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
    assert.equal(presets.filter((p) => p.blockId === b.id).length, 3, b.id);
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

test("Source requests share an in-flight response and reuse completed files", async () => {
  let respond;
  const requests = [];
  const load = createSourceCache((url) => {
    requests.push(url);
    return new Promise((resolve) => { respond = resolve; });
  });
  const started = load("orders-table");
  assert.equal(load("orders-table"), started);
  await Promise.resolve();
  const files = [{ name: "orders-table.tsx", content: "export function OrdersTable() {}" }];
  respond({ ok: true, json: async () => files });
  assert.equal(await started, files);
  assert.equal(await load("orders-table"), files);
  assert.deepEqual(requests, ["./sources/orders-table.json"]);
});

test("Source cache retries failures and only retains recently opened files", async () => {
  const requests = [];
  const load = createSourceCache(async (url) => {
    requests.push(url);
    return requests.length === 1
      ? { ok: false, status: 503 }
      : { ok: true, json: async () => [{ name: "App.tsx", content: url }] };
  }, 2);
  await assert.rejects(load("orders-table"), /503/);
  await load("orders-table");
  await load("pricing-table");
  await load("orders-table");
  await load("aperture-camera");
  await load("orders-table");
  await load("pricing-table");
  assert.deepEqual(requests.map((url) => url.match(/([^/]+)\.json/)[1]), [
    "orders-table", "orders-table", "pricing-table", "aperture-camera", "pricing-table",
  ]);
});

test("Each sector has three distinct compositions and three looks per block", () => {
  assert.equal(new Set(blockGroups.map(g => g.id)).size, blockGroups.length);
  assert.ok(pages.length >= 150);
  for (const [id] of sectors) {
    const entries = pages.filter(p => p.group === id);
    assert.ok(entries.length >= 3, id);
    const sections = entries.flatMap(p => p.sections);
    assert.equal(new Set(sections).size, sections.length, id);
    assert.deepEqual(new Set(sections), new Set(sectorBlocks.filter(b => b.sector === id).map(b => b.id)));
  }
  for (const block of blocks) {
    const looks = presets.filter(p => p.blockId === block.id).map(p => p.theme + "/" + p.color);
    assert.equal(new Set(looks).size, 3, block.id);
  }
});

test("Page gallery ships unique routes, artwork and sources for all compositions", async () => {
  const kit = unzipSync(await readFile("dist/pages/kit.zip"));
  const sitemap = await readFile("dist/pages/sitemap.xml", "utf8");
  assert.equal(new Set(pages.map(page => page.id)).size, pages.length);
  for (const page of pages) {
    const html = await readFile("dist/pages/" + page.id + "/index.html", "utf8");
    assert.ok(html.includes('data-page="' + page.id + '"'));
    assert.ok(sitemap.includes("https://vietblock.io.vn/pages/" + page.id + "/"));
    const art = ["cover", "still", ...(page.products ?? []).map((_, i) => "item-" + i)];
    for (const name of art) {
      const svg = await readFile("dist/pages/" + page.id + "/" + name + ".svg", "utf8");
      assert.match(svg, /^<svg/);
      if (name === "still") assert.doesNotMatch(svg, /<style|<animate/);
      assert.doesNotMatch(svg, /undefined|NaN/);
    }
    assert.equal(new Set(page.sections).size, page.sections.length);
    assert.equal(page.sections.includes("shop"), Boolean(page.products?.length));
    for (const id of blocksFor(page.sections)) {
      assert.ok(kit["src/blocks/" + id + ".tsx"], id);
      assert.ok(blocks.some(block => block.id === id));
    }
  }
});

test("Shared page layouts handle unknown ids, duplicates and grouped checkout", () => {
  const allowed = ["shop", "contact-form", "type-stage"];
  assert.deepEqual(readSections("type-stage,foo,type-stage,shop", [], allowed), ["type-stage", "shop"]);
  assert.deepEqual(readSections("shop", ["contact-form"], ["contact-form"]), ["contact-form"]);
  assert.deepEqual(blocksFor(["type-stage", "shop"]), ["type-stage","cart-drawer","checkout-form","order-tracker"]);
});

test("Builder includes thumbnails and export sources for every block family", async () => {
  const kit = unzipSync(await readFile("dist/pages/kit.zip"));
  assert.ok(kit["src/pages/effects.tsx"]);
  const families = new Set();
  for (const { id } of blocks) {
    families.add(kind(id));
    const jpg = await readFile("dist/pages/thumbs/" + id + ".jpg");
    assert.equal(jpg.readUInt16BE(0), 0xffd8, id);
    assert.ok(kit["src/blocks/" + id + ".tsx"], id);
  }
  assert.deepEqual(families, new Set(["ui", "assets", "background"]));
});

test("page grid preserves precise slots, swaps and whole rows across a shared link", () => {
  let tiles = place([], "faq-accordion", 5);
  assert.equal(tiles[0].at, 5);
  assert.deepEqual(gaps([]), [0,1,2,3,4,5]);
  tiles = place(tiles, "newsletter-form", 4);
  tiles = place(tiles, "faq-accordion", 4);
  assert.deepEqual(tiles.map(t=>[t.id,t.at]), [["faq-accordion",4],["newsletter-form",5]]);
  tiles = place(tiles, "orders-table", 5);
  assert.deepEqual(tiles.map(t=>t.at),[4,6,7]);
  for (const id of ["orders-table","faq-accordion","newsletter-form","activity-feed","hero-split"]) {
    for (let at=0;at<12;at++) {
      const next = place(tiles,id,at);
      assert.deepEqual(next,layout(next.map(t=>t.id),next.map(t=>String(t.at))));
      assert.equal(new Set(next.map(t=>t.id)).size,next.length);
      assert.deepEqual(new Set(next.map(t=>t.id)), new Set([...tiles.map(t=>t.id),id]));
      for(const tile of next) if(span(tile.id)===2) assert.equal(tile.at%2,0);
    }
  }
  assert.equal(layout(["orders-table"],["99999"])[0].at,0);
});

test("Full-width edits reflow both halves, survive moves and restore from shared URLs", () => {
  const ids = ["login-form", "newsletter-form", "orders-table", "profile-card"];
  for (const id of ids.slice(0, 2)) {
    const start = layout(ids);
    const wide = resizeTile(start, id);
    assert.equal(wide.find(tile => tile.id === id).size, 2);
    assert.deepEqual(wide.map(tile => tile.id), ids);
    assert.equal(resizeTile(wide, id).find(tile => tile.id === id).size, 1);
    for (let cell = 0; cell < 8; cell++) {
      const moved = place(wide, id, cell);
      assert.deepEqual(moved, layout(moved.map(t => t.id), moved.map(t => String(t.at)), [id]));
      assert.equal(moved.find(tile => tile.id === id).at % 2, 0);
    }
  }
});

test("Each block has exactly one purpose across the catalog and builder", () => {
  const ids = blockGroups.flatMap(g => g.items);
  assert.deepEqual(ids.sort(), [...blocks.map(b=>b.id), "shop"].sort());
  assert.equal(kind("network-atlas"),"ui");
  assert.equal(kind("laser-console"),"assets");
  assert.equal(kind("star-atlas"),"background");
});

test("Poster collection ships all six compositions and bilingual block demos", async () => {
  const additions = {
    dang: ["lantern-river","seat-map"], in: ["print-layers"], khoi:["tide-chart"],
    phin:["brew-dial"], chay:["race-pace","race-bib"], tan:["wave-tuner"]
  };
  for (const [pageId, ids] of Object.entries(additions)) {
    const page = pages.find(p=>p.id===pageId);
    for (const id of ids) {
      assert.ok(page.sections.includes(id));
      const block = blocks.find(b=>b.id===id);
      for (const locale of ["en","vi"]) {
        const html = renderToString(React.createElement(library[block.component],{locale}));
        assert.ok(html.includes('lang="'+locale+'"'),id);
      }
      const source = JSON.parse(await readFile("dist/sources/"+id+".json","utf8"));
      assert.ok(source.some(file=>file.name.endsWith(".css") && file.content.includes(".vb-"+id)), id);
    }
  }
});

test("Motion stays inside each illustration, with a static alternative", async () => {
  const css = await readFile("src/pages/page.css", "utf8");
  assert.doesNotMatch(css, /spin-art|float-art/);
  const names = new Set();
  for (const page of pages) {
    const svg = await readFile("dist/pages/" + page.id + "/cover.svg", "utf8");
    // These covers are rendered on the page canvas instead.
    if (["may","signal"].includes(page.id)) continue;
    assert.match(svg, /prefers-reduced-motion:\s*no-preference/, page.id);
    const fx = [...svg.matchAll(/@keyframes\s+([\w-]+)/g)].map(m=>m[1]);
    assert.ok(fx.length > 0, page.id);
    assert.ok(!names.has(fx.join(",")), page.id);
    names.add(fx.join(","));
    const still = await readFile("dist/pages/" + page.id + "/still.svg","utf8");
    assert.equal(still,svg.replace(/<style>[\s\S]*?<\/style>/g,""));
  }
});

test("Every interactive illustration changes at the range limits and supports static output", async () => {
  const scenes = pages.filter(page => page.artwork);
  assert.ok(scenes.length >= 90);
  for (const page of scenes) {
    const source = await readFile("src/blocks/" + page.id + "-scene.tsx","utf8");
    const [min, max] = [...source.matchAll(/(?:min|max)=\{(-?\d+)\}/g)].map(x => Number(x[1]));
    assert.ok(min < max, page.id);
    const art = library[page.artwork];
    const first = art(min), last = art(max);
    assert.notEqual(first, last, page.id);
    assert.doesNotMatch(first + last, /NaN|Infinity|undefined|(?:r|height|width|rx|ry)="-/, page.id);
    assert.doesNotMatch(art(min, false), /<style|<animate/, page.id);
    assert.equal(kind(page.id+"-scene"), "assets");
  }
});

test("The page kit preserves the reusable artwork helper and its controls",async()=>{
 const kit=unzipSync(await readFile("dist/pages/kit.zip"))
 assert.ok(kit["src/blocks/optic-frame.tsx"])
 for (const block of blocks.filter(b=>b.kind==="scene")) {
    const zip=unzipSync(await readFile("dist/downloads/"+block.id+".zip"))
    assert.ok(zip["src/optic-frame.tsx"],block.id)
    const styles=strFromU8(zip["src/styles.css"])
    assert.match(styles,/\.vb-optic/)
    assert.doesNotMatch(styles,/\.vb-galactic-current/)
 }
 const launch=library.LabPhaoSceneArt
 const idle=Array(18).fill(0)
 assert.doesNotMatch(launch(70,false,"#ff6644",idle), /class="rocket"/)
 assert.equal(launch(70,false,"#00ffbb",[1,0,1]).match(/class="rocket"/g)?.length,2)
 assert.doesNotMatch(launch(70,true,'"<script>'), /<script>/)
 assert.notEqual(library.LabPixelSceneArt(14,false,"#ee3355",Array(36).fill(1)),library.LabPixelSceneArt(14,false,"#ee3355",Array(36).fill(0)))
})

test("Every featured action has an existing destination even when it is not the first section",()=>{
 for (const page of pages.filter(p=>p.artwork))assert.ok(page.sections.includes(page.actionTarget),page.id)
 assert.equal(pages.find(p=>p.id==="lab-tri-nho").actionTarget,"lab-tri-nho-memory")
 assert.equal(pages.find(p=>p.id==="lab-sua-bien").actionTarget,"lab-sua-bien-scene")
})

test("Butterfly wing folds use the local thorax origin at every wingspan",()=>{
 for (const value of [0,61,100]){
  const svg=library.LabBuomSceneArt(value,true);
  assert.match(svg,/\.wing\{[^}]*transform-origin:0px 0px/);
  assert.equal((svg.match(/class="wing"/g)??[]).length,2);
  assert.match(svg,/scale\(-1 1\)/);
 }
});

test("Seat fares, grocery lines and disabled actions render in standalone blocks",()=>{
 const render=(C,p)=>renderToString(React.createElement(C,p));
 assert.match(render(library.RailFare,{count:4}),/360\.000/);
 const receipt=render(library.MarketReceipt,{items:[{name:"Súp lơ",qty:2,price:12000}],pickup:"07:30"});
 assert.match(receipt,/Súp lơ/);
 assert.match(receipt,/24\.000/);
 assert.match(receipt,/07:30/);
 assert.doesNotMatch(receipt,/Xoài/);
 const hall=render(library.CinemaHall,{});
 assert.equal((hall.match(/aria-pressed="false"/g)??[]).length,48);
 assert.doesNotMatch(hall,/aria-pressed="true"/);
});

import { inPlacement, placements, placementOf } from "../src/pages/kinds.mjs";
import { glassBlocks } from "../src/liquid-data.mjs";
test("Each block has a placement, independent from industry and material", () => {
  const slots = placements.map(([id]) => id).filter(id => id !== "body");
  for (const { id } of blocks) {
    assert.ok(slots.includes(placementOf(id)), id);
    assert.equal(slots.filter(slot => inPlacement(id, slot)).length, 1, id);
  }
  assert.ok(inPlacement("tide-forecast", "data"));
  assert.ok(inPlacement("opal-ticket", "content"));
  for (const id of ["checkout-form", "analytics-overview", "tide-forecast"]) assert.ok(inPlacement(id, "body"));
  for (const slot of ["header","menu","body","footer"]) {
    assert.equal(glassBlocks.filter(b => inPlacement(b.id, slot)).length, 2, slot);
  }
});
test("Glass blocks ship their surface helper and can render over an existing backdrop", async () => {
  for (const b of glassBlocks) {
    assert.equal(placementOf(b.id), b.slot);
    const files = JSON.parse(await readFile("dist/sources/" + b.id + ".json", "utf8"));
    assert.ok(files.some(f => f.name === "liquid-frame.tsx"));
    assert.match(files.find(f => f.name === "styles.css").content, /backdrop-filter:\s*blur/);
    const html = renderToString(React.createElement(library[b.component], {backdrop:false, locale:"en"}));
    assert.match(html, /data-scenery="clear"/);
    assert.doesNotMatch(html, /class="vl-(sky|land)"/);
  }
});

test("Each stock page has its own reading order, introduction and guidance in the portable kit", async () => {
  assert.equal(new Set(pages.map(p => p.chapter.title)).size, pages.length);
  for (const page of pages) {
    assert.equal(page.chapter.order, page.sections.join(","), page.id);
    assert.ok(page.chapter.first.length > 25 && page.chapter.last.length > 25, page.id);
  }
  const kit = unzipSync(await readFile("dist/pages/kit.zip"));
  assert.ok(kit["src/pages/interior.tsx"]);
  assert.ok(kit["src/pages/wording.ts"], "edited text renderer ships with page exports");
});

test("The aquarium time picker keeps the same wave in standalone and connected previews", () => {
  const Picker = library[blocks.find(b => b.id === "lab-sua-bien-slots").component];
  const alone = renderToString(React.createElement(Picker));
  const connected = renderToString(React.createElement(Picker, { onTime: () => {} }));
  assert.match(alone, /<svg/);
  assert.equal(alone, connected);
});

test("Studio owns the root URL and only its canonical page is indexed", async () => {
  const home = await readFile("dist/index.html", "utf8");
  assert.match(home, /<h1>VietBlock Studio<\/h1>/);
  assert.match(home, /id="studio-start"/);
  assert.match(home, /rel="canonical" href="https:\/\/vietblock\.io\.vn\/"/);
  assert.equal(home.match(/name="google-site-verification"/g)?.length, 2);
  assert.match(home, /src="\/site-analytics\.js"/);
  assert.doesNotMatch(home, /href="\/pages\/|src="\/catalog\.js"/);
  const script = home.match(/src="(\/studio\/studio-[a-f0-9]+\.js)"/)?.[1];
  assert.ok(script && (await readFile("dist" + script)).length);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  const { redirects } = JSON.parse(await readFile("vercel.json", "utf8"));
  for (const source of ["/studio", "/studio/", "/studio/index.html", "/pages/:path*", "/pages/:path*/", "/demo/:path*", "/demo/:path*/"]) {
    assert.ok(redirects.some(r => r.source === source && r.permanent && r.destination === "/"), source);
  }
  assert.deepEqual(sitemap.match(/<loc>.*?<\/loc>/g), ["<loc>https://vietblock.io.vn/</loc>"]);
});

test("Archived template HTML describes each composition without JavaScript", async () => {
  const listing = await readFile("dist/pages/index.html", "utf8");
  const paths = new Set(pages.map(p => "/pages/" + p.id + "/"));
  for (const p of pages) {
    const path = "/pages/" + p.id + "/";
    assert.ok(listing.includes('href="' + path + '"'), p.id);
    const doc = await readFile("dist" + path + "index.html", "utf8");
    assert.ok(doc.includes('rel="canonical" href="https://vietblock.io.vn' + path + '"'));
    assert.equal(doc.match(/<h1>/g)?.length, 1);
    assert.match(doc, /<article>[\s\S]*<h2>.+<\/h2>[\s\S]*<p>.+<\/p>/);
    assert.doesNotMatch(doc, /undefined|\[object Object\]/);
    const more = Array.from(doc.matchAll(/href="(\/pages\/[^"]+\/)"/g), m => m[1]);
    assert.equal(new Set(more).size, 3);
    assert.ok(more.every(url => paths.has(url) && url !== path));
  }
});
