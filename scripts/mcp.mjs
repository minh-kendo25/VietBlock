import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFile, realpath } from "node:fs/promises";
import { resolve, relative, isAbsolute, sep } from "node:path";
import { searchBlocks, getBlock } from "./catalog-index.mjs";

const root = await realpath(resolve(import.meta.dirname, ".."));
const { version } = JSON.parse(await readFile(resolve(root, "package.json"), "utf8"));
const server = new McpServer({ name: "vietblock", version }, {
  instructions: "Search for reusable VietBlock React blocks, then get one block for installation and example code. Read individual source files only if you need to adapt the component. Catalogue tools are read-only.",
});

const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
const blockId = z.string().max(120).describe("A block or preset ID returned by search_blocks");
const response = (value) => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
const problem = (message) => ({ content: [{ type: "text", text: message }], isError: true });

server.registerTool("search_blocks", {
  description: "Find React blocks by task, name, category, or curated theme. Search accepts Vietnamese without accents and English. Returns compact bilingual results.",
  inputSchema: {
    query: z.string().max(160).optional(),
    category: z.string().max(48).optional().describe("Category in either language, e.g. EDM, Technology, Academic"),
    theme: z.enum(["clean", "midnight", "brutal", "glass", "editorial", "soft"]).optional(),
    limit: z.number().int().min(1).max(20).optional(),
  },
  annotations: readOnly,
}, async (args) => response(searchBlocks(args)));

server.registerTool("get_block", {
  description: "Get the exact template, supported props, preset details, repository file paths, and ready-to-use React example. Paths for preview and ZIP are relative to the built VietBlock gallery.",
  inputSchema: {
    id: blockId,
    locale: z.enum(["vi", "en"]).optional(),
  },
  annotations: readOnly,
}, async ({ id, locale }) => {
  const block = getBlock(id, locale);
  if (!block) return problem("Unknown block or preset ID. Search the catalogue first.");
  return response({
    ...block,
    package: `./downloads/viet-ui-blocks-${version}.tgz`,
    license: "MIT (bundled fonts are OFL)",
  });
});

server.registerTool("read_block_file", {
  description: "Read one permitted file from a template. Omit path to read its TSX component. Use the next line number to continue large files.",
  inputSchema: {
    id: blockId,
    path: z.string().max(160).optional().describe("An exact repository path from get_block"),
    startLine: z.number().int().min(1).max(100_000).optional(),
  },
  annotations: readOnly,
}, async ({ id, path, startLine = 1 }) => {
  const block = getBlock(id);
  if (!block) return problem("Unknown block or preset ID. Search the catalogue first.");
  const selected = path ?? block.componentPath;
  if (!block.files.includes(selected)) return problem("Choose a path from this block's files list.");
  const target = await realpath(resolve(root, selected));
  const location = relative(root, target);
  if (isAbsolute(location) || location === ".." || location.startsWith(`..${sep}`)) {
    return problem("The file is outside the VietBlock checkout.");
  }
  const lines = (await readFile(target, "utf8")).split(/\r?\n/);
  if (startLine > lines.length) return problem(`This file has only ${lines.length} lines.`);
  const excerpt = [];
  let size = 0;
  for (let index = startLine - 1; index < lines.length && excerpt.length < 200; index++) {
    const line = lines[index];
    if (line.length > 14_000 && !excerpt.length) {
      return problem("This source line is too long for the tool. Open the file in the checkout.");
    }
    if (size + line.length > 14_000) break;
    excerpt.push(line);
    size += line.length + 1;
  }
  const nextLine = startLine + excerpt.length;
  const continuation = nextLine <= lines.length ? `\nNext startLine: ${nextLine}` : "";
  return {
    content: [{
      type: "text",
      text: `${selected} · lines ${startLine}–${nextLine - 1} of ${lines.length}${continuation}\n\n${excerpt.join("\n")}`,
    }],
  };
});

await server.connect(new StdioServerTransport());
