import { readFile, writeFile } from "node:fs/promises";
import { blocks } from "../src/catalog-data.mjs";
const text = await readFile("README.md", "utf8");
const table =
  "| Block | Component | Tương tác |\n| --- | --- | --- |\n" +
  blocks
    .map((b) => `| ${b.name} | \`${b.component}\` | ${b.tag} |`)
    .join("\n") +
  "\n";
await writeFile(
  "README.md",
  text.replace(/\| Block[^\n]*\n(?:\|[^\n]*\n)+/, table),
);
