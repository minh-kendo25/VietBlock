#!/usr/bin/env node
import { parseArgs } from "node:util";
import { installOrdersTable } from "./registry-install.mjs";

const usage =
  "Usage: vietblock add orders-table --registry <url-or-folder> [--dir <folder>] [--with-fonts]";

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
    if (positionals.length !== 2 || positionals[0] !== "add" || positionals[1] !== "orders-table" || !values.registry) {
      throw new Error(usage);
    }
    const installed = await installOrdersTable({
      cwd: process.cwd(),
      registry: values.registry,
      outDir: values.dir,
      withFonts: values["with-fonts"],
    });
    console.log("OrdersTable: " + installed.location);
    for (const file of installed.files) console.log("  " + file.state + " " + file.name);
    console.log("Import OrdersTable from orders-table.tsx and load styles.css once.");
    if (values["with-fonts"]) console.log("Import fonts.css after styles.css to use the optional Vietnamese font.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
