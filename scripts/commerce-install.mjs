import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { installBlock } from "./registry-install.mjs";
import { installBlocks, installVersion, previousInstallVersions } from "../src/install-data.mjs";
import { blocks } from "../src/catalog-data.mjs";
import { blockStylesheets } from "./catalog-index.mjs";
import { createRegistryStyles } from "./registry-styles.mjs";

const dedicatedCommerceStyles = new Set(["cart-drawer", "checkout-form", "order-tracker"]);

function registryFile(id, files) {
  return writeFile(`dist/registry/${id}.json`, JSON.stringify({
    schemaVersion: 1,
    id,
    files: Object.entries(files).map(([name, content]) => Buffer.isBuffer(content)
      ? { name, content: content.toString("base64"), encoding: "base64" }
      : { name, content }),
  }));
}

export async function buildCommerceInstall(npmCli, { demos = true } = {}) {
  const registry = resolve("dist/registry");
  await mkdir("dist/registry", { recursive: true });
  await mkdir("work", { recursive: true });

  const fontFaces = (await readFile("src/font-faces.css", "utf8")).split(/\r?\n/);
  const sansFaces = fontFaces.filter((line) => line.startsWith("@font-face{font-family:'Vietblocks Sans';"));
  const serifFaces = fontFaces.filter((line) => line.startsWith("@font-face{font-family:'Vietblocks Serif';"));
  if (!sansFaces.length || !serifFaces.length) throw new Error("Vietnamese font definitions are missing.");
  const [shared, license, fontLicense, serifLicense, commonStyles, baseStyles, extraStyles] = await Promise.all([
    "src/blocks/shared.tsx", "LICENSE", "src/assets/fonts/BeVietnamPro-OFL.txt", "src/assets/fonts/NotoSerif-OFL.txt", "src/commerce-install.css",
    "src/styles.css", "src/extra.css",
  ].map((path) => readFile(path, "utf8")));
  const styleCache = new Map();
  function scopedStyles(block, theme, rich) {
    const paths = rich
      ? [...new Set(["src/styles.css", ...(theme ? ["src/themes.css"] : []), "src/typography.css", ...blockStylesheets(block)])]
      : ["src/styles.css", "src/extra.css"];
    const key = paths.join("|");
    if (!styleCache.has(key)) {
      const pending = rich
        ? Promise.all(paths.map((path) => readFile(path, "utf8"))).then((sources) => sources.join("\n"))
        : Promise.resolve(baseStyles + "\n" + extraStyles);
      styleCache.set(key, pending.then(createRegistryStyles));
    }
    return styleCache.get(key);
  }
  await Promise.all(blocks.map(async (block) => {
    const { id } = block;
    const { root, dependencies = [], asset, rich = false } = installBlocks[id];
    const orders = id === "orders-table";
    const commerce = dedicatedCommerceStyles.has(id);
    const sourceFiles = Object.fromEntries(await Promise.all([`${id}.tsx`, ...dependencies].map(async (name) =>
      [name, await readFile(`src/blocks/${name}`, "utf8")],
    )));
    let stylesheet;
    if (orders || commerce) {
      const specific = await readFile(`src/${id}-install.css`, "utf8");
      stylesheet = commerce ? commonStyles.replaceAll(".vb-commerce-install", `.${root}`) + "\n" + specific : specific;
    } else {
      const theme = Boolean(sourceFiles["theme-frame.tsx"]);
      const generateStyles = await scopedStyles(block, theme, rich);
      stylesheet = generateStyles(id, root, sourceFiles[`${id}.tsx`], {
        helpers: dependencies.filter(file=>file!=="theme-frame.tsx").map(file=>sourceFiles[file]), theme, rich,
      });
    }
    const assets = {};
    if (asset) {
      assets[asset] = await readFile(`src/assets/${asset}`);
      stylesheet = stylesheet.replaceAll(`./assets/${asset}`, `./${asset}`);
    }
    const font = orders ? "--vb-orders-font" : commerce ? "--vb-commerce-font" : "--vb-install-font";
    const useSerif = rich && stylesheet.includes("var(--vb-font-serif");
    const fontScope = `.${root} { ${font}: "Vietblocks Sans", system-ui, sans-serif;${useSerif ? ' --vb-install-serif: "Vietblocks Serif", Georgia, serif;' : ""} }`;
    await Promise.all([
      registryFile(id, {
        [`${id}.tsx`]: sourceFiles[`${id}.tsx`],
        "shared.tsx": shared,
        ...Object.fromEntries(dependencies.map((name) => [name, sourceFiles[name]])),
        "styles.css": stylesheet,
        LICENSE: license,
        ...assets,
      }),
      registryFile(`${id}-fonts`, {
        "fonts.css": (useSerif ? [...sansFaces, ...serifFaces] : sansFaces).concat(fontScope).join("\n"),
        "FONT-LICENSE.txt": useSerif ? `${fontLicense}\n\n${serifLicense}` : fontLicense,
      }),
    ]);
  }));

  const stage = await mkdtemp(resolve("work/commerce-install-"));
  try {
    if (demos) {
      await mkdir("dist/demo/orders-install", { recursive: true });
      await mkdir("dist/demo/commerce", { recursive: true });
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
    }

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
