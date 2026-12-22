import { readFile, writeFile } from "node:fs/promises";
import { blocks, presets } from "../src/catalog-data.mjs";
import { pages } from "../src/pages/pages.mjs";

for (const [path, lang, stats] of [
  ["README.md", "vi", "trang mẫu|block|bản phối"],
  ["docs/README.en.md", "en", "page templates|UI blocks|presets"],
]) {
  const [templates, components, styles] = stats.split("|");
  const text = await readFile(path, "utf8");
  const line = `  ${pages.length} ${templates} · ${blocks.length} ${components} · ${presets.length.toLocaleString(lang)} ${styles}`;
  const pattern = new RegExp(`^  [0-9]+ ${templates} · [0-9]+ ${components} · [0-9.,]+ ${styles}$`, "m");
  if (!pattern.test(text)) throw new Error("Missing catalogue counts in " + path);
  const next = text.replace(pattern, line);
  if (next !== text) await writeFile(path, next);
}

const lines = [
  "# VietBlock · Danh mục mã nguồn",
  "",
  "[Tiếng Việt](../README.md) · [English](README.en.md) · [Block UI](https://vietblock.io.vn/?lang=vi)",
  "",
  "Bấm tên block để chạy thử hoặc tên component để đọc mã React. Dùng Ctrl+F hoặc ⌘F để tìm theo tên.",
  "",
  "Select a block name for the live demo or a component name for the React source.",
];
const categories = new Map();
for (const block of blocks) {
  if (!categories.has(block.category)) categories.set(block.category, []);
  categories.get(block.category).push(block);
}
for (const [category, items] of categories) {
  lines.push("", "## " + category, "");
  for (const { name, id, component } of items) {
    lines.push(`- [${name}](https://vietblock.io.vn/?lang=vi&demo=${id}) · [\`${component}\`](../src/blocks/${id}.tsx)`);
  }
}
await writeFile("docs/blocks.md", lines.join("\n") + "\n");
