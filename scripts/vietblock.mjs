#!/usr/bin/env node
import { parseArgs } from "node:util";
import { installBlock } from "./registry-install.mjs";
import { installBlocks, installOrigin, installRegistry } from "../src/install-data.mjs";

const usage = "Usage: vietblock add <template> [--registry <url-or-folder>] [--dir <folder>] [--with-fonts]\n" +
  "Templates: " + Object.keys(installBlocks).join(", ");

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      registry: { type: "string" },
      dir: { type: "string" },
      "with-fonts": { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) {
    console.log(usage);
  } else {
    const [action, id] = positionals;
    if (positionals.length !== 2 || action !== "add") {
      throw new Error(usage);
    }
    const installed = await installBlock({
      id,
      cwd: process.cwd(),
      registry: values.registry ?? new URL(installRegistry, installOrigin).href,
      outDir: values.dir,
      withFonts: values["with-fonts"],
    });
    const { component } = installBlocks[id];
    console.log(component + ": " + installed.location);
    for (const file of installed.files) console.log("  " + file.state + " " + file.name);
    console.log(`Import ${component} from ${id}.tsx and load styles.css once.`);
    if (values["with-fonts"]) console.log("Import fonts.css after styles.css to use the optional Vietnamese font.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
