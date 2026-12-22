import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { createAiPrompt } from "../src/ai-prompt.mjs";

test("AI prompts use the exact preset or request the base block for a custom style", () => {
  const options = {
    blockId: "network-atlas",
    component: "NetworkAtlas",
    theme: "glass",
    color: "cyan",
    locale: "vi",
    demoLocale: "vi",
    motion: true,
  };
  const preset = createAiPrompt({
    ...options,
    presetId: "network-atlas--glass--cyan",
  });
  assert.match(preset, /get_block với \{"id":"network-atlas--glass--cyan","locale":"vi"\}/);
  assert.ok(preset.includes('theme="glass", color="cyan", motion={true}'));
  const custom = createAiPrompt({ ...options, color: "rose", locale: "en", motion: false });
  assert.match(custom, /get_block with \{"id":"network-atlas","locale":"vi"\}/);
  assert.ok(custom.includes('theme="glass", color="rose", motion={false}'));
  assert.ok(custom.includes("/src/blocks/network-atlas.tsx"));
});

test("VietBlock MCP searches and returns an exact preset and selected source over stdio", async (t) => {
  const client = new Client({ name: "vietblock-tests", version: "1.0.0" });
  t.after(() => client.close());
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [resolve("scripts/mcp.mjs")],
    cwd: tmpdir(),
  }));
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name), ["search_blocks", "get_block", "read_block_file"]);
  assert.ok(tools.every((tool) => tool.annotations?.readOnlyHint));

  const call = (name, args) => client.callTool({ name, arguments: args });
  const text = (result) => result.content[0].text;
  const matches = JSON.parse(text(await call("search_blocks", { query: "quan ly don hang" })));
  assert.equal(matches[0].id, "orders-table");
  const christmas = JSON.parse(text(await call("search_blocks", { category: "Christmas" })));
  assert.deepEqual(christmas.map((entry) => entry.id).sort(), ["christmas-tree", "snowman-lantern"]);
  const edm = JSON.parse(text(await call("search_blocks", { category: "edm" })));
  assert.equal(edm.length, 4);
  const result = await call("get_block", { id: "laser-console--glass--violet", locale: "en" });
  const block = JSON.parse(text(result));
  assert.match(block.example, /theme="glass" color="violet".*\n\s*<LaserConsole locale="en"/);
  assert.equal(block.presets.length, 3);
  assert.equal(block.selected.zip, "./downloads/laser-console--glass--violet.zip");
  assert.ok(block.files.includes("src/edm-collection.css"));

  const orbit = JSON.parse(text(await call("get_block", { id: "dong-son-orbit--midnight--amber", locale: "en" })));
  assert.match(orbit.example, /<DongSonOrbit locale="en"/);
  assert.equal(orbit.fullscreen, true);
  for (const file of ["src/dong-son-feature.css", "src/dong-son-orbit.css", "src/blocks/dong-son-bird.ts"]) {
    assert.ok(orbit.files.includes(file), file);
  }

  const relief = JSON.parse(text(await call("get_block", { id: "dong-son-drum", locale: "en" })));
  assert.match(relief.example, /<DongSonDrum locale="en"/);
  assert.equal(relief.fullscreen, true);
  for (const file of ["src/dong-son-feature.css", "src/blocks/dong-son-drum-renderer.ts", "src/blocks/dong-son-bird.ts"]) {
    assert.ok(relief.files.includes(file), file);
  }

  const source = await call("read_block_file", { id: "laser-console" });
  assert.equal(source.isError, undefined);
  assert.match(text(source), /^src\/blocks\/laser-console\.tsx · lines 1–/);
  const chunks = [];
  let page = source;
  for (;;) {
    assert.equal(page.isError, undefined);
    const output = text(page);
    const split = output.indexOf("\n\n");
    assert.ok(split > 0);
    chunks.push(output.slice(split + 2));
    const next = output.slice(0, split).match(/Next startLine: (\d+)/);
    if (!next) break;
    assert.ok(chunks.length < 20, "source pagination should reach the last line");
    page = await call("read_block_file", { id: "laser-console", startLine: Number(next[1]) });
  }
  const expectedSource = await readFile("src/blocks/laser-console.tsx", "utf8");
  assert.equal(chunks.join("\n"), expectedSource.replaceAll("\r\n", "\n"));
  assert.equal((await call("read_block_file", { id: "laser-console", path: "../.env" })).isError, true);
  assert.equal((await call("get_block", { id: "missing-block" })).isError, true);
});

test("Built catalogue gives every block a source route, a ZIP, and localized metadata", async () => {
  const catalogue = JSON.parse(await readFile("dist/catalog.json", "utf8"));
  assert.equal(catalogue.schemaVersion, 1);
  assert.equal(catalogue.entries.length, 483);
  for (const entry of catalogue.entries) {
    assert.ok(entry.name.vi && entry.name.en && entry.description.en);
    assert.ok(entry.files.includes(entry.componentPath));
    const files = JSON.parse(await readFile(new URL(entry.source, new URL("../dist/", import.meta.url)), "utf8"));
    assert.ok(files.some(({name, content}) => name === entry.componentPath.split("/").at(-1) && content.includes(entry.component)));
    assert.equal(entry.presets.length, 3);
  }
});
