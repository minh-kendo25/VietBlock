import { strToU8, unzipSync, zipSync } from "fflate";
import { exampleCode } from "../catalog-data.mjs";
import { blocksFor, components } from "./recipe.mjs";
import type { Template } from "./page";
import type { Meta } from "./preferences";

async function load(path: string) {
  const res = await fetch(path);
  if (!res.ok) throw Error(path);
  return new Uint8Array(await res.arrayBuffer());
}

// The block catalogue and the page inspector must export the same style.
export async function blockFiles(
  component: string,
  id: string,
  theme: string,
  color: string,
  motion = true,
  locale = "vi",
) {
  const files = unzipSync(await load("/downloads/" + id + ".zip"));
  files["src/App.tsx"] = strToU8(
    exampleCode(component, id, theme, color, false, motion, locale),
  );
  return files;
}

export async function downloadPage(
  page: Template,
  labels: Record<string, string>,
  meta: Meta,
  extras: Record<string, Uint8Array> = {},
) {
  const ids = blocksFor(page.sections);
  const needed = new Set<string>(ids.flatMap((id: string) => meta[id].files));
  const [kit, art] = await Promise.all([
    load("/pages/kit.zip"),
    load("/pages/" + page.id + "/cover.svg"),
  ]);
  const files = unzipSync(kit, {
    filter: ({ name }) => {
      if (name === "src/pages/shop.tsx") return page.sections.includes("shop");
      if (name.startsWith("src/blocks/") || name.startsWith("src/optional/"))
        return needed.has(name) || name === "src/blocks/theme-frame.tsx";
      return true;
    },
  });
  Object.assign(files, extras);
  files["cover.svg"] = art;
  files["src/styles.d.ts"] = strToU8('declare module "*.css";\n');
  if (page.sections.includes("shop")) {
    await Promise.all(
      (page.products ?? []).map(async (_, i) => {
        const name = "item-" + i + ".svg";
        files[name] = await load("/pages/" + page.id + "/" + name);
      }),
    );
  }
  files["src/pages/sections.tsx"] = strToU8(components(page.sections, meta));
  const css = Object.keys(files)
    .filter((name) => name.startsWith("src/optional/"))
    .map((name) => 'import "./' + name.slice(4) + '";')
    .join("\n");
  files["src/main.tsx"] = strToU8(`/// <reference path="./styles.d.ts" />
import {createRoot} from "react-dom/client";
import {Page, type Template} from "./pages/page";
import {sections} from "./pages/sections";
import "./base.css";
${css}
import "./pages/page.css";

const page: Template = ${JSON.stringify(page, null, 2)};
const labels = ${JSON.stringify(labels, null, 2)};
createRoot(document.getElementById("root")!).render(
  <Page page={page} sections={sections} art="./cover.svg" labels={labels}/>
);
`);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([new Uint8Array(zipSync(files, { level: 4 }))], {
      type: "application/zip",
    }),
  );
  link.download = page.id + (ids.length ? "" : "-cover") + ".zip";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
