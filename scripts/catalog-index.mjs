import { blocks, presets, styles, colors, exampleCode } from "../src/catalog-data.mjs";
import { englishCategories, englishBlocks } from "../src/catalog-labels.mjs";

const commonFiles = [
  "src/blocks/theme-frame.tsx",
  "src/blocks/shared.tsx",
  "src/blocks/motion-scene.tsx",
  "src/styles.css",
  "src/themes.css",
  "src/typography.css",
  "src/assets/fonts/README.md",
  "src/assets/fonts/BeVietnamPro-OFL.txt",
  "src/assets/fonts/NotoSerif-OFL.txt",
  "LICENSE",
];
const blockStyles = {
  "star-atlas": ["src/space-scenes.css", "src/star-atlas.css"],
  "galactic-current": ["src/space-scenes.css", "src/galactic-current.css"],
  "meme-caption": ["src/experiments.css", "src/meme-portrait.css"],
  "isometric-desk": ["src/experiments.css"],
  "vinyl-deck": ["src/experiments.css"],
  "prism-pass": ["src/experiments.css", "src/prism-pass.css"],
  "terrain-postcards": ["src/experiments.css"],
  "material-lab": ["src/experiments.css", "src/material-lab.css"],
};

export function blockStylesheets(block) {
  return [block.stylesheet ?? blockStyles[block.id] ?? ["src/extra.css", "src/motion.css"]].flat();
}

function variant(preset) {
  return {
    id: preset.id,
    theme: preset.theme,
    color: preset.color,
    preview: `./?demo=${preset.id}`,
    zip: `./downloads/${preset.id}.zip`,
  };
}

export const catalogueEntries = blocks.map((block) => {
  const [name = block.name, tag = block.tag, description = block.description] =
    englishBlocks[block.id] ?? [];
  const componentPath = `src/blocks/${block.id}.tsx`;
  const stylesheets = blockStylesheets(block);
  return {
    id: block.id,
    component: block.component,
    category: { vi: block.category, en: englishCategories[block.category] ?? block.category },
    name: { vi: block.name, en: name },
    tag: { vi: block.tag, en: tag },
    description: { vi: block.description, en: description },
    props: block.props.map(([name, type, description]) => ({ name, type, description })),
    componentPath,
    files: [
      componentPath,
      ...(block.sourceDependencies ?? []).map((file) => `src/blocks/${file}`),
      ...stylesheets,
      ...commonFiles,
    ],
    source: `./sources/${block.id}.json`,
    zip: `./downloads/${block.id}.zip`,
    ...(block.install && { install: block.install }),
    presets: presets.filter((preset) => preset.blockId === block.id).map(variant),
    fullscreen: Boolean(block.fullscreen),
  };
});

const normalize = (text) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("đ", "d");
const searchIndex = catalogueEntries.map((entry) => ({
  entry,
  headline: normalize([entry.id, entry.component, entry.name.vi, entry.name.en].join(" ")),
  details: normalize(
    [entry.category, entry.tag, entry.description].flatMap(({ vi, en }) => [vi, en]).join(" "),
  ),
}));

export function searchBlocks({ query = "", category, theme, limit = 8 } = {}) {
  const words = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  const wantedCategory = normalize(category?.trim() ?? "");
  return searchIndex
    .filter(({ entry, headline, details }) =>
      (!wantedCategory || Object.values(entry.category).some((value) => normalize(value) === wantedCategory)) &&
      (!theme || entry.presets.some((preset) => preset.theme === theme)) &&
      words.every((word) => headline.includes(word) || details.includes(word)),
    )
    .map(({ entry, headline }) => ({
      entry,
      score: words.filter((word) => headline.includes(word)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry: { id, component, category, name, tag, presets } }) => ({
      id, component, category, name, tag,
      presets: theme ? presets.filter((preset) => preset.theme === theme) : presets,
    }));
}

export function getBlock(id, locale = "vi") {
  const entry = catalogueEntries.find((block) =>
    block.id === id || block.presets.some((preset) => preset.id === id),
  );
  if (!entry) return null;
  const selected = entry.presets.find((preset) => preset.id === id) ?? entry.presets[0];
  const language = entry.props.some((prop) => prop.name === "locale") ? locale : "vi";
  return {
    ...entry,
    selected,
    example: exampleCode(entry.component, entry.id, selected.theme, selected.color, true, true, language),
  };
}

export function siteCatalogue(packageVersion) {
  return {
    schemaVersion: 1,
    packageVersion,
    package: `./downloads/viet-ui-blocks-${packageVersion}.tgz`,
    repository: "https://github.com/minh-kendo25/VietBlock",
    license: "MIT",
    guide: "./llms.txt",
    styles,
    colors,
    entries: catalogueEntries,
    // These lists retain the existing shape used to prune generated files.
    blocks,
    presets,
  };
}
