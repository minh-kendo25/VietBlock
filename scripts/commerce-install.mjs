import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { installBlock } from "./registry-install.mjs";
import { installBlocks, installVersion, previousInstallVersions } from "../src/install-data.mjs";
import { createRegistryStyles } from "./registry-styles.mjs";

const dedicatedCommerceStyles = new Set(["cart-drawer", "checkout-form", "order-tracker"]);

function registryFile(id, files) {
  return writeFile(`dist/registry/${id}.json`, JSON.stringify({
    schemaVersion: 1,
    id,
    files: Object.entries(files).map(([name, content]) => ({ name, content })),
  }));
}

export async function buildCommerceInstall(npmCli) {
  const registry = resolve("dist/registry");
  await mkdir("dist/registry", { recursive: true });
  await mkdir("dist/demo/orders-install", { recursive: true });
  await mkdir("dist/demo/commerce", { recursive: true });
  await mkdir("work", { recursive: true });

  const fontFaces = (await readFile("src/font-faces.css", "utf8"))
    .split(/\r?\n/).filter((line) => line.startsWith("@font-face{font-family:'Vietblocks Sans';"));
  if (!fontFaces.length) throw new Error("Vietnamese sans font definitions are missing.");
  const [shared, license, fontLicense, commonStyles, baseStyles, extraStyles] = await Promise.all([
    "src/blocks/shared.tsx", "LICENSE", "src/assets/fonts/BeVietnamPro-OFL.txt", "src/commerce-install.css",
    "src/styles.css", "src/extra.css",
  ].map((path) => readFile(path, "utf8")));
  const registryStyles = createRegistryStyles(baseStyles + "\n" + extraStyles);
  await Promise.all(Object.entries(installBlocks).map(async ([id, { root }]) => {
    const orders = id === "orders-table";
    const commerce = dedicatedCommerceStyles.has(id);
    const component = await readFile(`src/blocks/${id}.tsx`, "utf8");
    let stylesheet;
    if (orders || commerce) {
      const specific = await readFile(`src/${id}-install.css`, "utf8");
      stylesheet = commerce ? commonStyles.replaceAll(".vb-commerce-install", `.${root}`) + "\n" + specific : specific;
    } else {
      stylesheet = registryStyles(id, root, component);
    }
    const font = orders ? "--vb-orders-font" : commerce ? "--vb-commerce-font" : "--vb-install-font";
    await Promise.all([
      registryFile(id, {
        [`${id}.tsx`]: component,
        "shared.tsx": shared,
        "styles.css": stylesheet,
        LICENSE: license,
      }),
      registryFile(`${id}-fonts`, {
        "fonts.css": fontFaces.concat(`.${root} { ${font}: "Vietblocks Sans", system-ui, sans-serif; }`).join("\n"),
        "FONT-LICENSE.txt": fontLicense,
      }),
    ]);
  }));

  const stage = await mkdtemp(resolve("work/commerce-install-"));
  try {
    const output = "dist/demo/orders-install";
    await buildDemo("orders-table", ["orders-table"], output);
    await buildDemo("commerce", ["cart-drawer", "checkout-form", "order-tracker"], "dist/demo/commerce");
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
    await mkdir(join(cli, "scripts"), { recursive: true });
    await mkdir(join(cli, "src"));
    for (const file of ["scripts/vietblock.mjs", "scripts/registry-install.mjs", "src/install-data.mjs", "LICENSE"]) {
      await copyFile(file, join(cli, file));
    }
    // Keep previously copied install commands usable.
    for (const version of [installVersion, ...previousInstallVersions]) {
      await writeFile(join(cli, "package.json"), JSON.stringify({
        name: "vietblock",
        version,
        private: true,
        type: "module",
        bin: { vietblock: "./scripts/vietblock.mjs" },
        engines: { node: ">=22.12" },
        license: "MIT",
      }));
      execFileSync(process.execPath, [
        npmCli, "pack", "--pack-destination", resolve("dist/downloads"),
        "--ignore-scripts", "--cache", resolve("work/npm-cache"),
      ], { cwd: cli, stdio: "inherit" });
    }
  } finally {
    await rm(stage, { recursive: true, force: true });
  }

  async function buildDemo(example, ids, output) {
    const demo = join(stage, example);
    await cp(`examples/${example}`, demo, { recursive: true });
    await Promise.all(ids.map((id) => installBlock({ id, cwd: demo, registry })));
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
  }
}
