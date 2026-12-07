import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { installOrdersTable } from "./registry-install.mjs";
import { ordersInstallVersion } from "../src/orders-install.mjs";

async function registryFile(id, files) {
  const contents = await Promise.all(files.map(async ([name, path]) => ({
    name,
    content: await readFile(path, "utf8"),
  })));
  await writeFile("dist/registry/" + id + ".json", JSON.stringify({ schemaVersion: 1, id, files: contents }));
}

export async function buildOrdersPilot(npmCli) {
  await mkdir("dist/registry", { recursive: true });
  await mkdir("dist/demo/orders-install", { recursive: true });
  await mkdir("work", { recursive: true });
  await registryFile("orders-table", [
    ["orders-table.tsx", "src/blocks/orders-table.tsx"],
    ["shared.tsx", "src/blocks/shared.tsx"],
    ["styles.css", "src/orders-table-install.css"],
    ["LICENSE", "LICENSE"],
  ]);

  const fontFaces = (await readFile("src/font-faces.css", "utf8"))
    .split(/\r?\n/).filter((line) => line.startsWith("@font-face{font-family:'Vietblocks Sans';"));
  if (!fontFaces.length) throw new Error("Vietnamese sans font definitions are missing.");
  const fontContents = fontFaces.concat(
    '.vb-orders-table { --vb-orders-font: "Vietblocks Sans", system-ui, sans-serif; }',
  ).join("\n");
  await writeFile("dist/registry/orders-table-fonts.json", JSON.stringify({
    schemaVersion: 1,
    id: "orders-table-fonts",
    files: [
      { name: "fonts.css", content: fontContents },
      { name: "FONT-LICENSE.txt", content: await readFile("src/assets/fonts/BeVietnamPro-OFL.txt", "utf8") },
    ],
  }));

  const stage = await mkdtemp(resolve("work/orders-pilot-"));
  try {
    const demo = join(stage, "demo");
    await cp("examples/orders-table", demo, { recursive: true });
    await installOrdersTable({ cwd: demo, registry: resolve("dist/registry") });
    const output = "dist/demo/orders-install";
    await build({
      entryPoints: [join(demo, "app.tsx")],
      outfile: output + "/app.js",
      bundle: true,
      format: "esm",
      jsx: "automatic",
      target: "es2022",
      minify: true,
    });
    await copyFile(join(demo, "index.html"), output + "/index.html");
    const [html, css, js] = await Promise.all(
      ["index.html", "app.css", "app.js"].map((name) => readFile(join(output, name), "utf8")),
    );
    const standalone = html
      .replace(/<link rel="stylesheet" href="\.\/app\.css"\s*\/?\s*>/, () => "<style>" + css + "</style>")
      .replace('<script type="module" src="./app.js"></script>',
        () => '<script type="module">' + js.replace(/<\/script/gi, "<\\/script") + "</script>");
    if (standalone === html || standalone.includes('src="./app.js"') || standalone.includes('href="./app.css"')) {
      throw new Error("OrdersTable offline demo could not embed its assets.");
    }
    await writeFile(output + "/standalone.html", standalone);

    const cli = join(stage, "cli");
    await mkdir(cli);
    for (const file of ["vietblock.mjs", "registry-install.mjs"]) {
      await copyFile(join("scripts", file), join(cli, file));
    }
    await copyFile("LICENSE", join(cli, "LICENSE"));
    await writeFile(join(cli, "package.json"), JSON.stringify({
      name: "vietblock",
      version: ordersInstallVersion,
      private: true,
      type: "module",
      bin: { vietblock: "./vietblock.mjs" },
      engines: { node: ">=22.12" },
      license: "MIT",
    }));
    execFileSync(process.execPath, [
      npmCli, "pack", "--pack-destination", resolve("dist/downloads"),
      "--ignore-scripts", "--cache", resolve("work/npm-cache"),
    ], { cwd: cli, stdio: "inherit" });
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}
