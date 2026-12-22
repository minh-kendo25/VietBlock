import React, { useState, useEffect, useRef } from "react";

import { blockFiles } from "./pages/download";
import { zipSync, strToU8, strFromU8 } from "fflate";
import * as UI from "./blocks/index";
import { Icon, normalize } from "./blocks/shared";
import { StudioScene } from "./studio-scene";
import { ProjectAbout, ProjectFooter } from "./project-info";
// @ts-ignore shared with the Node demo tools
import { createAiPrompt } from "./ai-prompt.mjs";
// @ts-ignore tested with the Node gallery tests
import { loadSources } from "./source-cache.mjs";
import { englishColors, englishProps } from "./catalog-language";
// @ts-ignore shared with the Node catalogue tools
import { englishBlocks, englishCategories } from "./catalog-labels.mjs";
// @ts-ignore shared with the install CLI
import { installOrigin } from "./install-data.mjs";
import type { Locale } from "./catalog-language";
// @ts-ignore build-time metadata
import {
  blocks,
  presets,
  styles,
  colors,
  exampleCode,
} from "./catalog-data.mjs";
import { Topics } from "./pages/library";
import { Glyph } from "./pages/navigation";
import {
  blockGroups,
  groupFor,
  placements,
  inPlacement,
  placementOf,
} from "./pages/kinds.mjs";
const glassIds = new Set(
  blocks.filter((b) => "slot" in b && b.slot).map((b) => b.id),
);
const glassAt = (slot: string) =>
  Array.from(glassIds).some((id) => inPlacement(id, slot));
type Block = {
  id: string;
  blockId: string;
  name: string;
  component: string;
  category: string;
  tag: string;
  description: string;
  size: string;
  fullscreen?: boolean;
  slot?: string;
  motion?: boolean;
  install?: { demo?: string; package: string; registry: string };
  props: string[][];
  theme: UI.ThemeStyle;
  color: UI.ThemeColor;
};
type Source = { name: string; content: string };
type SiteTheme = "light" | "dark";
type SourceResult = { blockId: string; files: Source[] | null };
type Feedback = { target: string; text: string };

const installBase =
  window.location.protocol === "file:"
    ? installOrigin
    : window.location.origin + "/";

function installCommand(block: Block, install: NonNullable<Block["install"]>) {
  const packageUrl = new URL(install.package, installBase);
  const registryOverride =
    packageUrl.origin === installOrigin
      ? ""
      : ` --registry ${new URL(install.registry, installBase).href}`;
  return `npx --yes --package ${packageUrl.href} vietblock add ${block.blockId}${registryOverride}`;
}

function initialTemplate() {
  const id = new URLSearchParams(window.location.search).get("demo");
  return (
    (presets as Block[]).find(
      (block) => block.id === id || block.blockId === id,
    ) ?? null
  );
}

const firstGuideTemplate = (presets as Block[]).find(
  ({ blockId }) => blockId === "orders-table",
);

function replacePageUrl(url: URL) {
  if (url.protocol !== "file:" && url.href !== window.location.href)
    window.history.replaceState(window.history.state, "", url);
}

function setTemplateUrl(id: string | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("demo", id);
  else url.searchParams.delete("demo");
  replacePageUrl(url);
}

function isBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
  const { currentTarget, target, clientX, clientY } = event;
  if (target !== currentTarget) return false;
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  return clientX < left || clientX > right || clientY < top || clientY > bottom;
}
function standaloneReadme(block: Block) {
  const [name, , description] = englishBlocks[block.blockId] ?? [
    block.name,
    block.tag,
    block.description,
  ];
  return `# ${name}\n\n${description}\n\n## Run locally\n\nUse Node.js 22.12 or later. Unzip the template, run \`npm install\`, and then run \`npm run dev\`. Open http://127.0.0.1:5187. If that port is in use, set the \`PORT\` environment variable before starting the server.\n\n## Use in another React project\n\nCopy the component and its imports from \`src\` into your project. See \`src/App.tsx\` for the ThemeFrame settings and CSS import. Keep the notices in \`FONT-LICENSES\` when distributing the fonts. The demo may include Vietnamese sample content.\n\n## License\n\nThe code is MIT licensed. The bundled fonts use the SIL Open Font License.\n`;
}
const vietnameseStyle = (id: string) =>
  styles.find((s: { id: string }) => s.id === id)?.name || id;
const vietnameseColor = (id: string) =>
  colors.find((s: { id: string }) => s.id === id)?.name || id;
const motionBlocks = new Set([
  "hero-split",
  "hero-centered",
  "analytics-overview",
  "event-card",
  "profile-card",
  "product-card",
  "pricing-table",
  "feature-grid",
  "meme-caption",
  "isometric-desk",
  "vinyl-deck",
  "prism-pass",
  "terrain-postcards",
  "material-lab",
  "star-atlas",
  "galactic-current",
]);
const hasMotion = (block: Block) =>
  block.motion || motionBlocks.has(block.blockId);
const categoryGroups = [
  {
    label: "Khoa học & thiên nhiên",
    english: "Science & nature",
    names: [
      "Đại dương",
      "Quang học",
      "Năng lượng",
      "Thực vật",
      "Địa lý",
      "Môi trường",
      "Sinh học",
      "Toán học",
    ],
  },
  {
    label: "Nghệ thuật & đời sống",
    english: "Arts & lifestyle",
    names: [
      "Âm nhạc",
      "Mỹ thuật",
      "Nhiếp ảnh",
      "Thời trang",
      "Thư giãn",
      "Thể thao",
      "Đồ uống",
      "Mỹ phẩm",
      "Thú cưng",
      "Thủ công",
      "Lễ hội",
      "Phụ kiện",
      "Bếp thử nghiệm",
      "Nhà thông minh",
      "Trò chơi nhỏ",
    ],
  },
  {
    label: "Lĩnh vực",
    english: "Industries",
    names: [
      "Kiến trúc",
      "Robot",
      "Năng suất",
      "Tài chính cá nhân",
      "Di chuyển",
      "Ngoại ngữ",
      "Hàng không",
      "Điện ảnh",
      "Báo chí",
      "Phần mềm",
      "Quảng cáo",
      "Sản phẩm",
      "Nghiên cứu",
      "Mua sắm",
      "Thống kê",
      "Thời tiết",
      "Thiên văn",
      "Du lịch",
      "Ẩm thực",
    ],
  },
  {
    label: "Bộ sưu tập chủ đề",
    english: "Themed collections",
    names: ["Giáng sinh", "Bản sắc Việt", "EDM", "Công nghệ", "Học thuật"],
  },
  {
    label: "Hiệu ứng",
    english: "Motion",
    names: ["Vũ trụ", "Thử nghiệm"],
  },
  {
    label: "Trang web",
    english: "Websites",
    names: ["Landing", "SaaS", "Marketing"],
  },
  {
    label: "Kinh doanh",
    english: "Business",
    names: ["Bán hàng", "Dịch vụ", "Sự kiện"],
  },
  {
    label: "Ứng dụng",
    english: "Apps",
    names: ["Dashboard", "Biểu mẫu", "Tài khoản", "Cộng đồng"],
  },
];
function Demo({
  id,
  locale = "vi",
  theme = "clean",
  color = "emerald",
  motion = true,
  preview = false,
}: {
  id: string;
  locale?: Locale;
  theme?: UI.ThemeStyle;
  color?: UI.ThemeColor;
  motion?: boolean;
  preview?: boolean;
}) {
  const [status, setStatus] = useState<UI.OrderStatus>("shipping");
  const metadata = blocks.find((b: { id: string }) => b.id === id);
  const Component =
    metadata &&
    (
      UI as unknown as Record<
        string,
        React.ComponentType<{
          locale?: Locale;
          preview?: boolean;
          motion?: boolean;
        }>
      >
    )[metadata.component];
  return (
    <UI.ThemeFrame theme={theme} color={color} motion={motion}>
      {id === "order-tracker" ? (
        <UI.OrderTracker status={status} onStatusChange={setStatus} />
      ) : Component ? (
        <Component
          locale={locale}
          preview={preview}
          {...(metadata && "kind" in metadata && metadata.kind === "scene"
            ? { motion }
            : {})}
        />
      ) : null}
    </UI.ThemeFrame>
  );
}
export function Catalog({
  locale,
  siteTheme,
}: {
  locale: Locale;
  siteTheme: SiteTheme;
}) {
  const english = locale === "en";
  const t = (vi: string, en: string) => (english ? en : vi);
  const styleName = (id: string) =>
    english && id === "clean" ? "Minimal" : vietnameseStyle(id);
  const colorName = (id: string) =>
    english ? (englishColors[id] ?? vietnameseColor(id)) : vietnameseColor(id);
  const categoryName = (name: string) =>
    english ? (englishCategories[name] ?? name) : name;
  const blockName = (block: Block) =>
    english ? (englishBlocks[block.blockId]?.[0] ?? block.name) : block.name;
  const blockTag = (block: Block) =>
    english ? (englishBlocks[block.blockId]?.[1] ?? block.tag) : block.tag;
  const blockDescription = (block: Block) =>
    english
      ? (englishBlocks[block.blockId]?.[2] ?? block.description)
      : block.description;
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === "en"
        ? "VietBlock · React component gallery"
        : "VietBlock · Thư viện giao diện React";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        locale === "en"
          ? "VietBlock (Viet Block) is an open-source React and TypeScript UI library. Preview, customize, and install templates with one command."
          : "VietBlock (Viet Block) là thư viện giao diện React và TypeScript mã nguồn mở. Xem demo, tùy chỉnh và cài các mẫu giao diện vào dự án bằng một lệnh.",
      );
    try {
      localStorage.setItem("vietblocks-language", locale);
    } catch {}
    const url = new URL(window.location.href);
    if (locale === "en" || url.searchParams.has("lang")) {
      url.searchParams.set("lang", locale);
      replacePageUrl(url);
    }
  }, [locale]);
  useEffect(() => {
    if (["#blocks", "#about", "#author"].includes(location.hash))
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  const [purpose, setPurpose] = useState("all");
  const [family, setFamily] = useState(() => {
    const slot = new URLSearchParams(location.search).get("section");
    if (
      new URLSearchParams(location.search).get("material") === "glass" &&
      slot &&
      !glassAt(slot)
    )
      return "all";
    return slot && placements.some(([id]) => id === slot) ? slot : "all";
  });
  const [liquid, setLiquid] = useState(
    () => new URLSearchParams(location.search).get("material") === "glass",
  );
  useEffect(() => {
    const url = new URL(location.href);
    if (family !== "all") url.searchParams.set("section", family);
    else url.searchParams.delete("section");
    if (liquid) url.searchParams.set("material", "glass");
    else url.searchParams.delete("material");
    replacePageUrl(url);
  }, [family, liquid]);
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [styleFilter, setStyleFilter] = useState("all");
  const [colorFilter, setColorFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const [onlySaved, setOnlySaved] = useState(false);
  const [onlyMotion, setOnlyMotion] = useState(false);
  const sceneDialog = useRef<HTMLDialogElement>(null);
  const [sceneOpen, setSceneOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [motionPaused, setMotionPaused] = useState(false);
  const motion = !motionPaused && !reduced;
  const motionLabel = motionPaused
    ? t("Tiếp tục chuyển động", "Resume motion")
    : t("Tạm dừng chuyển động", "Pause motion");
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  const [limit, setLimit] = useState(12);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem("vietblocks-saved-v3") || "[]",
      );
      return Array.isArray(data)
        ? data.filter((x) => typeof x === "string")
        : [];
    } catch {
      return [];
    }
  });
  const [active, setActive] = useState<Block | null>(initialTemplate);
  const [mode, setMode] = useState("preview");
  const [showInfo, setShowInfo] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [theme, setTheme] = useState<UI.ThemeStyle>(active?.theme ?? "clean");
  const [color, setColor] = useState<UI.ThemeColor>(active?.color ?? "emerald");
  const [sourceResult, setSourceResult] = useState<SourceResult | null>(null);
  const [file, setFile] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const docs = useRef<HTMLDialogElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const sourceId = mode === "code" ? active?.blockId : undefined;
  const requestedSource =
    sourceResult?.blockId === sourceId ? sourceResult : null;
  const sources = requestedSource?.files ?? [];
  const activeTarget = active ? `template:${active.id}` : "";
  const message = feedback?.target === activeTarget ? feedback.text : "";
  const cliCommand = active?.install
    ? installCommand(active, active.install)
    : "";

  useEffect(() => {
    const modal = dialog.current;
    if (active && modal && !modal.open) modal.showModal();
  }, [active]);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.key !== "/" ||
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        dialog.current?.open ||
        docs.current?.open ||
        sceneDialog.current?.open ||
        (target instanceof HTMLElement &&
          (target.isContentEditable ||
            target.matches("input, textarea, select")))
      )
        return;
      event.preventDefault();
      searchField.current?.focus();
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);
  const backdropPress = useRef<HTMLDialogElement | null>(null);
  const backdropHandlers = {
    onPointerDown(event: React.PointerEvent<HTMLDialogElement>) {
      backdropPress.current =
        event.isPrimary && event.button === 0 && isBackdrop(event)
          ? event.currentTarget
          : null;
    },
    onPointerCancel() {
      backdropPress.current = null;
    },
    onClick(event: React.MouseEvent<HTMLDialogElement>) {
      const beganOutside = backdropPress.current === event.currentTarget;
      backdropPress.current = null;
      if (beganOutside && isBackdrop(event)) event.currentTarget.close();
    },
  };
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const matchesFamily = (b: Block) =>
    inPlacement(b.blockId, family) &&
    (!liquid || b.slot) &&
    (purpose === "all" || groupFor(b.blockId)?.id === purpose);
  const familyPresets = (presets as Block[]).filter(matchesFamily);
  const familyBlocks = Array.from(
    new Map(familyPresets.map((b) => [b.blockId, b] as const)).values(),
  );
  const counts = new Map([["Tất cả", familyBlocks.length]]);
  const countCategory = (name: string) => counts.get(name) ?? 0;
  for (const { category } of familyBlocks) {
    counts.set(category, countCategory(category) + 1);
  }
  const categories = [...counts.keys()];
  const groups = categoryGroups
    .map((group) => ({
      ...group,
      names: group.names.filter((name) => counts.has(name)),
    }))
    .filter((group) => group.names.length > 0);
  const knownCategories = new Set(
    categoryGroups.flatMap((group) => group.names),
  );
  const otherCategories = categories.filter(
    (name) => name !== "Tất cả" && !knownCategories.has(name),
  );
  const filterCount =
    Number(category !== "Tất cả") +
    Number(sort !== "featured") +
    Number(styleFilter !== "all") +
    Number(colorFilter !== "all") +
    Number(onlyMotion);
  const hasFilters =
    family !== "all" ||
    liquid ||
    filterCount > 0 ||
    onlySaved ||
    query.trim() !== "";
  const matches = familyPresets
    .filter((b) => {
      const index = normalize(
        [
          b.name,
          b.tag,
          b.category,
          b.component,
          ...placements.filter(([key]) => inPlacement(b.blockId, key)).flat(),
          groupFor(b.blockId)?.vi,
          groupFor(b.blockId)?.en,
          vietnameseStyle(b.theme),
          vietnameseColor(b.color),
          ...(englishBlocks[b.blockId]?.slice(0, 2) ?? []),
          englishCategories[b.category] ?? "",
          englishColors[b.color] ?? "",
          b.theme === "clean" ? "Minimal" : "",
        ].join(" "),
      );
      return (
        (category === "Tất cả" || b.category === category) &&
        (styleFilter === "all" || b.theme === styleFilter) &&
        (colorFilter === "all" || b.color === colorFilter) &&
        (!onlySaved || saved.includes(b.id)) &&
        (!onlyMotion || hasMotion(b)) &&
        terms.every((term) => index.includes(term))
      );
    })
    .sort((a, b) =>
      sort === "az" ? blockName(a).localeCompare(blockName(b), locale) : 0,
    );
  // Filter first so a matching alternate preset can represent the block.
  const shownIds = new Set<string>();
  const visible = matches.filter((b) => {
    if (onlySaved) return true;
    if (shownIds.has(b.blockId)) return false;
    shownIds.add(b.blockId);
    return true;
  });
  useEffect(() => {
    setLimit(12);
  }, [
    family,
    liquid,
    purpose,
    query,
    category,
    styleFilter,
    colorFilter,
    onlySaved,
    onlyMotion,
    sort,
  ]);
  useEffect(() => {
    try {
      localStorage.setItem("vietblocks-saved-v3", JSON.stringify(saved));
    } catch {}
  }, [saved]);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);
  useEffect(() => {
    if (!sourceId || requestedSource) return;
    let showingSource = true;
    loadSources(sourceId)
      .then((data: Source[]) => {
        if (!showingSource) return;
        setSourceResult({ blockId: sourceId, files: data });
        setFile(data[0].name);
      })
      .catch(() => {
        if (showingSource) setSourceResult({ blockId: sourceId, files: null });
      });
    return () => {
      showingSource = false;
    };
  }, [sourceId, requestedSource]);
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".catalog-card");
    // Each demo is laid out at its own design width. Fit the surrounding
    // stage to its real height, including translations and font changes.
    const fit = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const demo = target as HTMLElement;
        if (demo.classList.contains("catalog-card")) {
          // Pack shorter previews under the previous card in their column.
          demo.style.gridRowEnd =
            "span " + Math.ceil((demo.offsetHeight + 32) / 6);
          continue;
        }
        const stage = demo.parentElement;
        if (!stage || !demo.offsetHeight) continue;
        stage.style.aspectRatio = demo.offsetWidth + " / " + demo.offsetHeight;
      }
    });
    cards.forEach((card) => {
      const demo = card.querySelector(
        ".gallery-stage:not(.scene-stage) .mini-demo",
      );
      fit.observe(card);
      if (demo) fit.observe(demo);
    });
    if (!motion || !("IntersectionObserver" in window)) {
      cards.forEach((card) => (card.dataset.visible = "true"));
      return () => fit.disconnect();
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    cards.forEach((card) => {
      if (card.dataset.visible !== "true") {
        card.dataset.visible = "false";
        observer.observe(card);
      }
    });
    return () => {
      observer.disconnect();
      fit.disconnect();
    };
  }, [
    family,
    liquid,
    purpose,
    query,
    category,
    styleFilter,
    colorFilter,
    onlySaved,
    onlyMotion,
    sort,
    limit,
    saved,
    motion,
  ]);
  const demoLocale = active?.props.some(([name]) => name === "locale")
    ? locale
    : "vi";
  const fullscreen = active?.fullscreen && mode === "preview";
  const liveDemo = active && (
    <Demo
      key={active.blockId}
      id={active.blockId}
      locale={demoLocale}
      theme={theme}
      color={color}
      motion={motion}
    />
  );
  const usage = active
    ? exampleCode(
        active.component,
        active.blockId,
        theme,
        color,
        true,
        motion,
        demoLocale,
      )
    : "";
  const sourceText =
    file === "App.tsx" && active
      ? exampleCode(
          active.component,
          active.blockId,
          theme,
          color,
          false,
          motion,
          demoLocale,
        )
      : file === "README.md" && active && english
        ? standaloneReadme(active)
        : sources.find((s) => s.name === file)?.content || "";
  function open(block: Block, view = "preview") {
    setActive(block);
    setMode(view);
    setTheme(block.theme);
    setColor(block.color);
    setMobile(false);
    setFeedback(null);
    setTemplateUrl(block.id);
  }
  const variations = (presets as Block[]).filter(
    (p) => p.blockId === active?.blockId,
  );
  const variantIndex = variations.findIndex(
    (p) => p.theme === theme && p.color === color,
  );
  const variantLabel =
    t("Đổi bản phối", "Switch preset") +
    (variantIndex < 0
      ? ""
      : " · " + (variantIndex + 1) + "/" + variations.length);
  function nextVariant() {
    const next = variations[(variantIndex + 1) % variations.length];
    setActive(next);
    setTheme(next.theme);
    setColor(next.color);
    setFeedback(null);
    setTemplateUrl(next.id);
  }
  function openGuide() {
    const guide = docs.current;
    if (!guide || guide.open) return;
    guide.showModal();
    guide.querySelector(".site-dialog-body")?.scrollTo({ top: 0 });
  }
  function promptFor(
    block: Block,
    selectedTheme: UI.ThemeStyle,
    selectedColor: UI.ThemeColor,
  ) {
    const preset = (presets as Block[]).find(
      ({ blockId, theme, color }) =>
        blockId === block.blockId &&
        theme === selectedTheme &&
        color === selectedColor,
    );
    return createAiPrompt({
      blockId: block.blockId,
      component: block.component,
      presetId: preset?.id,
      theme: selectedTheme,
      color: selectedColor,
      locale,
      demoLocale: block.props.some(([name]) => name === "locale")
        ? locale
        : "vi",
      motion,
    });
  }
  function toggleSave(id: string) {
    setSaved((all) =>
      all.includes(id) ? all.filter((x) => x !== id) : [...all, id],
    );
  }
  function clear() {
    setFamily("all");
    setLiquid(false);
    setPurpose("all");
    setCategory("Tất cả");
    setQuery("");
    setStyleFilter("all");
    setColorFilter("all");
    setOnlySaved(false);
    setOnlyMotion(false);
    setSort("featured");
  }
  function optionFor(name: string) {
    return (
      <option key={name} value={name}>
        {categoryName(name)} ({countCategory(name)})
      </option>
    );
  }
  async function copy(text: string, promptTarget?: string) {
    const target =
      promptTarget ??
      (docs.current?.open ? "guide" : activeTarget || "gallery");
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({
        target,
        text: promptTarget
          ? t("Đã sao chép prompt cho AI.", "AI prompt copied.")
          : t("Đã sao chép.", "Copied."),
      });
    } catch {
      setFeedback({
        target,
        text: promptTarget
          ? t(
              "Bạn có thể chọn và sao chép prompt trong ô bên dưới.",
              "Select and copy the prompt in the box below.",
            )
          : t(
              "Không thể truy cập clipboard. Bạn có thể bôi đen đoạn mã để sao chép.",
              "Clipboard unavailable. Select the code and copy it manually.",
            ),
      });
    }
  }
  async function download() {
    if (!active) return;
    setDownloading(true);
    try {
      const files = await blockFiles(
        active.component,
        active.blockId,
        theme,
        color,
        motion,
        demoLocale,
      );
      files["SELECTED-STYLE.md"] = strToU8(
        `# ${blockName(active)}\n\n${t("Phong cách", "Style")}: ${styleName(theme)} (${theme})\n${t("Màu", "Color")}: ${colorName(color)} (${color})\n\n${t("App.tsx đã dùng đúng lựa chọn này. Có thể thay theme và color trong ThemeFrame.", "App.tsx uses the selected style and color. Change them on ThemeFrame.")}\n`,
      );
      if (english) files["README.md"] = strToU8(standaloneReadme(active));
      if (demoLocale === "en") {
        const title = blockName(active)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;");
        files["index.html"] = strToU8(
          strFromU8(files["index.html"])
            .replace('lang="vi"', 'lang="en"')
            .replace(
              /<title>[^<]*<\/title>/,
              `<title>${title} · VietBlock</title>`,
            ),
        );
      }
      const blob = new Blob([zipSync(files) as unknown as BlobPart], {
        type: "application/zip",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${active.blockId}-${theme}-${color}.zip`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setFeedback({
        target: activeTarget,
        text: t(
          "Đã tải ZIP đúng phong cách và màu đang chọn.",
          "Downloaded the ZIP with your selected style and color.",
        ),
      });
    } catch {
      setFeedback({
        target: activeTarget,
        text: t(
          "Chưa tải được gói. Vui lòng thử lại.",
          "Couldn't download the ZIP. Please try again.",
        ),
      });
    } finally {
      setDownloading(false);
    }
  }
  return (
    <div
      id="top"
      className="motion-app reveal-ready studio-app shelf-app block-site"
      data-motion={motion ? "on" : "off"}
      data-site-theme={siteTheme}
    >
      <main className="library-main">
        <section
          id="blocks"
          className="block-index"
          aria-label={t("Thư viện block UI", "UI block library")}
        >
          <div className="pages-index">
            <header className="vl-directory">
              <div>
                <h1>
                  {t("Block UI", "UI blocks")}
                  <sup>{blocks.length}</sup>
                </h1>
                <p>
                  {t(
                    "Thử trực tiếp, chỉnh giao diện và lấy mã React.",
                    "Try, customise and copy React components.",
                  )}
                </p>
              </div>
              <div className="collection-bar vl-controls">
                <label className="template-search">
                  <Glyph name="search" />
                  <input
                    ref={searchField}
                    aria-label={t("Tìm mẫu giao diện", "Search templates")}
                    aria-keyshortcuts="/"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("Tìm block…", "Find a block…")}
                  />
                  {!query && <kbd aria-hidden="true">/</kbd>}
                </label>
                <button
                  className="filter-trigger"
                  aria-expanded={filtersOpen}
                  aria-controls="collection-filters"
                  onClick={() => setFiltersOpen((v) => !v)}
                  aria-label={t("Bộ lọc", "Filters")}
                >
                  <Glyph name="filters" />
                  <span>{t("Bộ lọc", "Filters")}</span>
                  {filterCount > 0 && <b>{filterCount}</b>}
                </button>
                <button
                  className="filter-trigger guide-trigger"
                  onClick={openGuide}
                  title={t("Xem cách dùng", "How to use VietBlock")}
                  aria-label={t("Xem cách dùng", "How to use VietBlock")}
                >
                  <Glyph name="help" />
                </button>
              </div>
            </header>
            <div className="vl-browser">
              <Topics
                en={english}
                label={t("Vị trí và chức năng", "Placement and function")}
                value={onlySaved ? "saved" : family}
                count={visible.length}
                options={[
                  ["all", t("Tất cả", "All")],
                  ...placements
                    .filter(([slot]) => !liquid || glassAt(slot))
                    .map(([id, vi, en]) => [id, t(vi, en)] as [string, string]),
                  ["saved", t("Đã lưu", "Saved")],
                ]}
                onChange={(id) => {
                  setPurpose("all");
                  setOnlySaved(id === "saved");
                  setFamily(id === "saved" ? "all" : id);
                  setCategory("Tất cả");
                }}
              />
              <div className="vl-filters">
                <button
                  className="vl-glass-filter"
                  aria-pressed={liquid}
                  onClick={() => {
                    if (!liquid && !glassAt(family)) setFamily("all");
                    setLiquid(!liquid);
                    setPurpose("all");
                    setCategory("Tất cả");
                    setColorFilter("all");
                    setStyleFilter("all");
                  }}
                >
                  <i aria-hidden="true" />
                  {t("Kính mờ", "Liquid glass")}
                  {liquid && <Glyph name="check" />}
                </button>
                <label>
                  <Glyph name="layers" />
                  <select
                    aria-label={t("Theo công dụng", "By purpose")}
                    value={purpose}
                    onChange={(e) => {
                      setPurpose(e.target.value);
                      setCategory("Tất cả");
                    }}
                  >
                    <option value="all">
                      {t("Mọi công dụng", "All uses")}
                    </option>
                    {blockGroups
                      .filter((g) =>
                        g.items.some(
                          (id: string) =>
                            inPlacement(id, family) &&
                            (!liquid || glassIds.has(id)),
                        ),
                      )
                      .map((g) => (
                        <option value={g.id} key={g.id}>
                          {t(g.vi, g.en)}
                        </option>
                      ))}
                  </select>
                </label>
              </div>
            </div>
          </div>
          <div
            id="collection-filters"
            hidden={!filtersOpen}
            className="block-facets"
          >
            <label>
              {t("Danh mục", "Category")}
              <select
                value={category}
                aria-label={t("Lọc danh mục", "Filter by category")}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="Tất cả">
                  {t("Mọi danh mục", "All categories")}
                </option>
                {groups.map((group) => (
                  <optgroup
                    key={group.label}
                    label={t(group.label, group.english)}
                  >
                    {group.names.map(optionFor)}
                  </optgroup>
                ))}
                {otherCategories.map(optionFor)}
              </select>
            </label>
            <label>
              {t("Phong cách", "Style")}
              <select
                aria-label={t("Lọc phong cách", "Filter by style")}
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
              >
                <option value="all">
                  {t("Tất cả phong cách", "All styles")}
                </option>
                {styles.map((s: { id: string; name: string }) => (
                  <option key={s.id} value={s.id}>
                    {styleName(s.id)}
                  </option>
                ))}
              </select>
            </label>
            <div className="gallery-color-filter">
              <span>{t("Màu sắc", "Color")}</span>
              <div>
                <button
                  className={`all-colors ${colorFilter === "all" ? "selected" : ""}`}
                  aria-label={t("Tất cả màu", "All colors")}
                  aria-pressed={colorFilter === "all"}
                  onClick={() => setColorFilter("all")}
                />
                {colors.map((c: { id: string; name: string; hex: string }) => (
                  <button
                    key={c.id}
                    title={colorName(c.id)}
                    style={{ "--swatch": c.hex } as React.CSSProperties}
                    className={colorFilter === c.id ? "selected" : ""}
                    aria-label={`${t("Lọc màu", "Filter by")} ${colorName(c.id)}`}
                    aria-pressed={colorFilter === c.id}
                    onClick={() =>
                      setColorFilter(colorFilter === c.id ? "all" : c.id)
                    }
                  />
                ))}
              </div>
            </div>
            <button
              className="gallery-motion-filter"
              aria-pressed={onlyMotion}
              onClick={() => setOnlyMotion(!onlyMotion)}
            >
              {t("Có chuyển động", "Animated")}{" "}
              <span>{familyBlocks.filter(hasMotion).length}</span>
            </button>

            <label className="gallery-sort">
              <span>{t("Sắp xếp mẫu", "Sort templates")}</span>
              <select
                aria-label={t("Sắp xếp mẫu", "Sort templates")}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">{t("Đề xuất", "Featured")}</option>
                <option value="az">{t("Tên A–Z", "Name A–Z")}</option>
              </select>
            </label>
          </div>
          {(family === "assets" || hasFilters) && (
            <div className="block-extras">
              {family === "assets" && (
                <button
                  onClick={() => {
                    setSceneOpen(true);
                    sceneDialog.current?.showModal();
                  }}
                >
                  <Glyph name="cube" />
                  {t("Khám phá 3D", "3D playground")}
                </button>
              )}
              {hasFilters && (
                <button onClick={clear}>
                  {t("Xóa bộ lọc", "Clear filters")} <Glyph name="close" />
                </button>
              )}
            </div>
          )}
          <div className="shelf-results">
            <div className="catalog-grid gallery-grid">
              {visible.slice(0, limit).map((b, index) => (
                <article
                  className="catalog-card"
                  key={b.id}
                  style={
                    {
                      "--enter-delay": `${(index % 3) * 55}ms`,
                    } as React.CSSProperties
                  }
                  onPointerMove={(e) => {
                    if (!motion || e.pointerType !== "mouse") return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width;
                    const y = (e.clientY - rect.top) / rect.height;
                    e.currentTarget.style.setProperty(
                      "--tilt-x",
                      `${(x - 0.5) * 9}deg`,
                    );
                    e.currentTarget.style.setProperty(
                      "--tilt-y",
                      `${(0.5 - y) * 7}deg`,
                    );
                    e.currentTarget.style.setProperty(
                      "--pointer-x",
                      `${x * 100}%`,
                    );
                    e.currentTarget.style.setProperty(
                      "--pointer-y",
                      `${y * 100}%`,
                    );
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.setProperty("--tilt-x", "0deg");
                    e.currentTarget.style.setProperty("--tilt-y", "0deg");
                  }}
                >
                  <div
                    className={`card-stage gallery-stage theme-stage-${b.theme}${b.fullscreen ? " scene-stage" : ""}`}
                    data-material={b.slot ? "liquid" : undefined}
                    data-block={b.blockId}
                  >
                    <div className="mini-demo" inert aria-hidden="true">
                      <Demo
                        id={b.blockId}
                        locale={locale}
                        theme={b.theme}
                        color={b.color}
                        motion={motion}
                        preview
                      />
                    </div>
                    <button
                      className="stage-open"
                      aria-label={`${t("Xem", "Preview")} ${blockName(b)} ${styleName(b.theme)} ${colorName(b.color)}`}
                      onClick={() => open(b)}
                    >
                      <span className="preview-hover">
                        {t("Xem & tùy chỉnh", "Preview & customize")}
                      </span>
                    </button>
                    <button
                      className={`save-card ${saved.includes(b.id) ? "is-saved" : ""}`}
                      aria-label={`${saved.includes(b.id) ? t("Bỏ lưu", "Unsave") : t("Lưu", "Save")} ${blockName(b)} ${styleName(b.theme)}`}
                      aria-pressed={saved.includes(b.id)}
                      onClick={() => toggleSave(b.id)}
                    >
                      <Glyph name="heart" />
                    </button>
                  </div>
                  <div className="block-caption">
                    <div>
                      <h3>
                        <button title={blockTag(b)} onClick={() => open(b)}>
                          {blockName(b)}
                        </button>
                      </h3>
                      <p>
                        {placements.find(
                          ([key]) => key === placementOf(b.blockId),
                        )?.[english ? 2 : 1] ?? categoryName(b.category)}{" "}
                        <span>·</span> {styleName(b.theme)}
                        <i
                          title={colorName(b.color)}
                          aria-label={colorName(b.color)}
                          style={{
                            background: colors.find(
                              (c: { id: string }) => c.id === b.color,
                            )?.hex,
                          }}
                        />
                      </p>
                    </div>
                    <div className="block-quick">
                      <button
                        title={t("Lấy code", "Get code")}
                        aria-label={
                          t("Lấy code", "Get code for") +
                          " " +
                          blockName(b) +
                          " " +
                          styleName(b.theme)
                        }
                        onClick={() => open(b, "code")}
                      >
                        <Glyph name="code" />
                      </button>
                      <button
                        className="card-ai-action"
                        title={t("Dùng với AI", "Use with AI")}
                        aria-label={
                          t("Dùng với AI", "Use with AI") +
                          " · " +
                          blockName(b) +
                          " · " +
                          styleName(b.theme)
                        }
                        onClick={() => {
                          open(b, "ai");
                          void copy(
                            promptFor(b, b.theme, b.color),
                            "template:" + b.id,
                          );
                        }}
                      >
                        AI
                      </button>
                      {b.install && (
                        <button
                          title={t("Cài vào dự án", "Install in project")}
                          aria-label={
                            t("Cài vào dự án", "Install in project") +
                            " · " +
                            blockName(b) +
                            " · " +
                            styleName(b.theme)
                          }
                          onClick={() => open(b, "install")}
                        >
                          <Glyph name="down" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {visible.length > limit && (
              <div className="load-more">
                <button
                  className="site-button"
                  onClick={() => setLimit((n) => n + 12)}
                >
                  {t(
                    `Xem thêm ${Math.min(12, visible.length - limit)} mẫu`,
                    `Show ${Math.min(12, visible.length - limit)} more`,
                  )}
                </button>
                <span>
                  {t("Đang xem", "Showing")} {Math.min(limit, visible.length)} /{" "}
                  {visible.length}
                </span>
              </div>
            )}
            {!visible.length && (
              <div className="catalog-empty">
                <Icon name="search" size={28} />
                <h3>
                  {onlySaved
                    ? t(
                        "Chưa có mẫu đã lưu phù hợp",
                        "No saved templates match",
                      )
                    : t("Chưa tìm thấy mẫu phù hợp", "No matching templates")}
                </h3>
                <p>
                  {t(
                    "Thử màu hoặc phong cách khác, hoặc lưu mẫu bằng nút trái tim.",
                    "Try a different color or style, or use the heart button to save templates.",
                  )}
                </p>
                <button className="site-button" onClick={clear}>
                  {t("Xem tất cả mẫu", "Show all templates")}
                </button>
              </div>
            )}
          </div>
        </section>
        <section className="shelf-install" aria-labelledby="install-title">
          <div>
            <h2 id="install-title">
              {t("Dùng trong dự án", "Use in your project")}
            </h2>
            <p>
              {t(
                "Cài một mẫu bằng một lệnh, tải ZIP chạy riêng hoặc lấy cả thư viện React.",
                "Install one template with a command, download a standalone ZIP, or get the full React library.",
              )}
            </p>
            <button className="site-button small" onClick={openGuide}>
              {t("Xem hướng dẫn", "Read the guide")}
            </button>
          </div>
          <div>
            <a href="./downloads/viet-ui-blocks-0.4.0.tgz" download>
              <Icon name="download" />{" "}
              {t("Tải gói thư viện", "Download the package")}
            </a>
            <CopyCode
              text="npm install ./viet-ui-blocks-0.4.0.tgz"
              copy={copy}
              locale={locale}
            />
          </div>
        </section>
        <ProjectAbout
          locale={locale}
          blockCount={blocks.length}
          presetCount={presets.length}
        />
      </main>
      <dialog
        ref={sceneDialog}
        className="art-dialog"
        {...backdropHandlers}
        onClose={() => setSceneOpen(false)}
        aria-label={t("Khám phá 3D", "3D playground")}
      >
        <button
          aria-label={t("Đóng", "Close")}
          className="art-close"
          onClick={() => sceneDialog.current?.close()}
        >
          <Glyph name="close" />
        </button>
        {sceneOpen && (
          <StudioScene
            locale={locale}
            motion={motion}
            onToggleMotion={
              reduced ? undefined : () => setMotionPaused((paused) => !paused)
            }
          />
        )}
      </dialog>
      <ProjectFooter locale={locale} openGuide={openGuide} />
      <dialog
        className={`block-dialog${fullscreen ? " block-dialog-fullscreen" : ""}`}
        ref={dialog}
        aria-label={
          active ? blockName(active) : t("Chi tiết mẫu", "Template details")
        }
        onClose={(event) => {
          if (event.target !== event.currentTarget || event.currentTarget.open)
            return;
          setShowInfo(false);
          setActive(null);
          setTemplateUrl(null);
        }}
        {...backdropHandlers}
      >
        {fullscreen ? (
          <>
            <div className="fullscreen-scene" lang={demoLocale}>
              {liveDemo}
            </div>
            <div
              className="fullscreen-controls"
              role="group"
              aria-label={t("Tùy chọn xem cảnh", "Scene preview options")}
            >
              {!reduced && (
                <button
                  type="button"
                  aria-label={motionLabel}
                  title={motionLabel}
                  onClick={() => setMotionPaused((paused) => !paused)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {motionPaused ? (
                      <path d="m9 5 11 7-11 7z" />
                    ) : (
                      <path d="M9 5v14m6-14v14" />
                    )}
                  </svg>
                </button>
              )}
              <button
                type="button"
                aria-label={t("Mã nguồn", "Source code")}
                title={t("Mã nguồn", "Source code")}
                onClick={() => setMode("code")}
              >
                <Icon name="code" />
              </button>
              <button
                type="button"
                aria-label={t("Tải mẫu ZIP", "Download ZIP")}
                title={t("Tải mẫu ZIP", "Download ZIP")}
                onClick={download}
                disabled={downloading}
              >
                <Icon name="download" />
              </button>
              <button
                type="button"
                aria-label={t("Dùng với AI", "Use with AI")}
                title={t("Dùng với AI", "Use with AI")}
                onClick={() => setMode("ai")}
              >
                AI
              </button>
              <button
                type="button"
                aria-label={t("Đóng mẫu", "Close template")}
                title={t("Đóng mẫu", "Close template")}
                onClick={() => dialog.current?.close()}
                autoFocus
              >
                <Icon name="close" />
              </button>
            </div>
            {message && (
              <p className="fullscreen-feedback" role="status">
                {message}
              </p>
            )}
          </>
        ) : (
          active && (
            <>
              <header className="demo-tools">
                <div className="demo-title">
                  <h2>{blockName(active)}</h2>
                  <button
                    className="demo-icon"
                    aria-label={t("Thông tin mẫu", "About this block")}
                    title={t("Thông tin mẫu", "About this block")}
                    aria-expanded={showInfo}
                    aria-controls="demo-description"
                    onClick={() => {
                      setShowInfo(!showInfo);
                      if (!showInfo)
                        dialog.current
                          ?.querySelector(".site-dialog-body")
                          ?.scrollTo(0, 0);
                    }}
                  >
                    <Glyph name="info" />
                  </button>
                </div>
                <div
                  className="demo-modes"
                  role="group"
                  aria-label={t("Chế độ xem", "View mode")}
                >
                  {(
                    [
                      ["preview", "eye", t("Xem thử", "Preview")],
                      ["code", "code", t("Mã nguồn", "Source code")],
                      ["install", "book", t("Cách sử dụng", "Usage")],
                      ["ai", "sparkles", t("Dùng với AI", "Use with AI")],
                    ] as const
                  ).map(([key, icon, label]) => (
                    <button
                      key={key}
                      className="demo-icon"
                      aria-label={label}
                      title={label}
                      aria-pressed={mode === key}
                      autoFocus={active.fullscreen && mode === key}
                      onClick={() => setMode(key)}
                    >
                      <Glyph name={icon} />
                    </button>
                  ))}
                </div>
                <div className="demo-actions">
                  {variations.length > 1 && (
                    <button
                      className="demo-icon demo-variant"
                      type="button"
                      onClick={nextVariant}
                      aria-label={variantLabel}
                      title={variantLabel}
                    >
                      <Glyph name="layers" />
                      <span>
                        {variantIndex < 0 ? "–" : variantIndex + 1}/
                        {variations.length}
                      </span>
                    </button>
                  )}
                  <button
                    className="demo-icon demo-zip"
                    aria-label={
                      downloading
                        ? t("Đang đóng gói…", "Preparing ZIP…")
                        : t("Tải mẫu ZIP", "Download ZIP")
                    }
                    title={t("Tải mẫu ZIP", "Download ZIP")}
                    onClick={download}
                    disabled={downloading}
                  >
                    <Glyph name="down" />
                    {downloading ? "…" : "ZIP"}
                  </button>
                  <button
                    className="demo-icon"
                    aria-label={t("Đóng mẫu", "Close template")}
                    title={t("Đóng mẫu", "Close template")}
                    onClick={() => dialog.current?.close()}
                  >
                    <Glyph name="close" />
                  </button>
                </div>
                <div className="demo-appearance">
                  <label title={t("Phong cách mẫu đang xem", "Preview style")}>
                    <Glyph name="palette" />
                    <select
                      aria-label={t("Phong cách mẫu đang xem", "Preview style")}
                      value={theme}
                      onChange={(e) => {
                        setTheme(e.target.value as UI.ThemeStyle);
                        setFeedback(null);
                      }}
                    >
                      {styles.map((s: { id: string; name: string }) => (
                        <option key={s.id} value={s.id}>
                          {styleName(s.id)}
                        </option>
                      ))}
                    </select>
                    <Glyph name="chevron" />
                  </label>
                  <div
                    className="demo-swatches"
                    role="group"
                    aria-label={t("Màu", "Color")}
                  >
                    {colors.map(
                      (c: { id: string; name: string; hex: string }) => (
                        <button
                          key={c.id}
                          title={colorName(c.id)}
                          style={{ "--swatch": c.hex } as React.CSSProperties}
                          aria-label={`${t("Dùng màu", "Use")} ${colorName(c.id)}`}
                          aria-pressed={color === c.id}
                          onClick={() => {
                            setColor(c.id as UI.ThemeColor);
                            setFeedback(null);
                          }}
                        >
                          {color === c.id && <Glyph name="check" />}
                        </button>
                      ),
                    )}
                  </div>
                </div>
                {mode === "preview" && (
                  <div
                    className="demo-devices"
                    role="group"
                    aria-label={t("Thiết bị", "Device")}
                  >
                    {(["monitor", "phone"] as const).map((icon) => {
                      const phone = icon === "phone";
                      const label = phone
                        ? t("Điện thoại", "Mobile")
                        : t("Máy tính", "Desktop");
                      return (
                        <button
                          key={icon}
                          className="demo-icon"
                          aria-label={label}
                          title={label}
                          aria-pressed={mobile === phone}
                          onClick={() => setMobile(phone)}
                        >
                          <Glyph name={icon} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </header>
              <div
                className="site-dialog-body"
                tabIndex={0}
                role="region"
                aria-label={t("Nội dung mẫu", "Template content")}
              >
                <div id="demo-description" hidden={!showInfo}>
                  <strong>
                    {categoryName(active.category)} / {active.component}
                  </strong>
                  <p>{blockDescription(active)}</p>
                  <small>
                    {t(
                      "Demo tương tác · Dữ liệu mẫu",
                      demoLocale === "en"
                        ? "Interactive preview · Sample content"
                        : "Interactive preview · Vietnamese sample content",
                    )}
                  </small>
                </div>
                {mode === "preview" && (
                  <>
                    <div className={`block-live-stage live-stage-${theme}`}>
                      <div
                        className={`live-frame ${mobile ? "mobile" : ""}`}
                        lang={demoLocale}
                      >
                        {liveDemo}
                      </div>
                    </div>
                  </>
                )}
                {mode === "code" && (
                  <div className="code-section">
                    {!requestedSource ? (
                      <p role="status">
                        {t("Đang tải mã nguồn…", "Loading source code…")}
                      </p>
                    ) : !requestedSource.files ? (
                      <div>
                        <p role="alert">
                          {t(
                            "Chưa tải được mã nguồn.",
                            "Couldn't load the source code.",
                          )}
                        </p>
                        <button
                          className="site-button small"
                          type="button"
                          onClick={() => setSourceResult(null)}
                        >
                          {t("Thử lại", "Retry")}
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="file-tabs">
                          {sources.map((s) => (
                            <button
                              key={s.name}
                              className={file === s.name ? "active" : ""}
                              aria-pressed={file === s.name}
                              onClick={() => setFile(s.name)}
                            >
                              {s.name}
                            </button>
                          ))}
                        </div>
                        <div className="code-actions">
                          <span>
                            {t(
                              "App.tsx cập nhật theo lựa chọn thiết kế và màu.",
                              "App.tsx reflects the selected style and color.",
                            )}
                          </span>
                          <button onClick={() => copy(sourceText)}>
                            <Icon name="copy" size={15} />
                            {t("Sao chép file", "Copy file")}
                          </button>
                        </div>
                        <pre className="source-code">
                          <code>{sourceText}</code>
                        </pre>
                      </>
                    )}
                  </div>
                )}
                {mode === "install" && (
                  <div className="install-section">
                    {cliCommand && (
                      <div className="block-cli-install">
                        {active.install?.demo && (
                          <a
                            className="site-button small"
                            href={
                              new URL(active.install.demo, installBase).href
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {t("Demo Tiệm Mộc", "Tiệm Mộc demo")} ↗
                          </a>
                        )}
                        <h3>
                          {t("Cài riêng mẫu này", "Install this template")}
                        </h3>
                        <p>
                          {t(
                            "Chạy lệnh trong thư mục dự án React với Node.js 22.12 trở lên.",
                            "Run this command from your React project folder with Node.js 22.12 or newer.",
                          )}
                        </p>
                        <pre>
                          <code>{cliCommand}</code>
                        </pre>
                        <button
                          type="button"
                          className="site-button small solid"
                          onClick={() => void copy(cliCommand)}
                        >
                          <Icon name="copy" size={15} />
                          {t("Sao chép lệnh cài", "Copy install command")}
                        </button>
                        {message && (
                          <p className="dialog-feedback" role="status">
                            {message}
                          </p>
                        )}
                        <p>
                          {t("Import", "Import")}{" "}
                          <code>{active.component}</code> {t("và", "and")}{" "}
                          <code>styles.css</code> {t("từ thư mục", "from")}{" "}
                          <code>src/vietblock/{active.blockId}</code>{" "}
                          {t("hoặc", "or")}{" "}
                          <code>vietblock/{active.blockId}</code>{" "}
                          {t(
                            "nếu dự án không có thư mục src.",
                            "if your project has no src folder.",
                          )}
                        </p>
                        <p>
                          {t(
                            "Lệnh cài dùng CSS mặc định. Chọn Tải mẫu ZIP để lấy phong cách và màu đang xem.",
                            "The command uses the default CSS. Download the ZIP to keep the selected style and color.",
                          )}
                        </p>
                      </div>
                    )}
                    <h3>
                      {cliCommand
                        ? t(
                            "Dùng gói thư viện đầy đủ",
                            "Use the complete library",
                          )
                        : t("Dùng trong dự án React", "Use in a React project")}
                    </h3>
                    <p>
                      {t(
                        "Tải gói thư viện, đặt vào thư mục dự án rồi cài đặt.",
                        "Download the package, place it in your project folder, and install it.",
                      )}
                    </p>
                    <CopyCode
                      text="npm install ./viet-ui-blocks-0.4.0.tgz"
                      copy={copy}
                      locale={locale}
                    />
                    <CopyCode text={usage} copy={copy} locale={locale} />
                    <h3>
                      {t(
                        "Tải riêng mẫu đang xem",
                        "Run the standalone template",
                      )}
                    </h3>
                    <p>
                      {t(
                        "Tải ZIP và giải nén. File",
                        "Download and unzip the template.",
                      )}{" "}
                      <code>App.tsx</code> {t("dùng phong cách", "uses")}{" "}
                      <strong>{styleName(theme)}</strong> {t("và màu", "and")}{" "}
                      <strong>{colorName(color)}</strong>. {t("Chạy", "Run")}{" "}
                      <code>npm install</code> {t("rồi", "and then")}{" "}
                      <code>npm run dev</code>.
                    </p>
                    <h3>{t("Dữ liệu và callback", "Data and callbacks")}</h3>
                    <div className="props-scroll">
                      <table className="props-table">
                        <thead>
                          <tr>
                            <th>Prop</th>
                            <th>{t("Kiểu", "Type")}</th>
                            <th>{t("Công dụng", "Description")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {active.props.map(([name, type, description]) => (
                            <tr key={name}>
                              <td>
                                <code>{name}</code>
                              </td>
                              <td>
                                <code>{type}</code>
                              </td>
                              <td>
                                {english
                                  ? (englishProps[active.blockId]?.[name] ??
                                    "Data or callback supplied by your app. See the TypeScript interface for the full list of props.")
                                  : description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="install-note">
                      {t(
                        "Cài thư viện từ file .tgz. Giao dịch, tài khoản và số liệu trong demo đều mô phỏng.",
                        "Install the library from the downloaded .tgz file. Demo transactions, accounts, and metrics are simulated.",
                      )}
                    </p>
                  </div>
                )}
                {mode === "ai" && (
                  <section
                    className="install-section ai-prompt-panel"
                    aria-labelledby="template-ai-title"
                  >
                    <h3 id="template-ai-title">
                      {t("Prompt cho dự án của bạn", "Prompt for your project")}
                    </h3>
                    <p>
                      {t(
                        "Dán prompt vào Codex, Claude Code hoặc Antigravity khi đang mở dự án React.",
                        "Paste this prompt into Codex, Claude Code, or Antigravity with your React project open.",
                      )}
                    </p>
                    {message && (
                      <p role="status" className="dialog-feedback">
                        {message}
                      </p>
                    )}
                    <textarea
                      className="ai-prompt-text"
                      aria-label={t("Prompt để sao chép", "Prompt to copy")}
                      value={promptFor(active, theme, color)}
                      readOnly
                      rows={8}
                    />
                    <div className="ai-guide-links">
                      <button
                        type="button"
                        className="site-button solid"
                        onClick={() =>
                          copy(promptFor(active, theme, color), activeTarget)
                        }
                      >
                        <Icon name="copy" size={16} />
                        {t("Sao chép prompt", "Copy prompt")}
                      </button>
                      <a
                        className="site-button"
                        href="https://github.com/minh-kendo25/VietBlock/blob/main/docs/ai.md"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("Hướng dẫn MCP", "MCP setup")}
                      </a>
                    </div>
                  </section>
                )}
                {message &&
                  mode !== "ai" &&
                  !(mode === "install" && active.install) && (
                    <p className="dialog-feedback" role="status">
                      {message}
                    </p>
                  )}
              </div>
            </>
          )
        )}
      </dialog>
      <dialog
        className="docs-dialog"
        ref={docs}
        aria-labelledby="docs-title"
        onClose={() =>
          setFeedback((current) =>
            current?.target === "guide" ? null : current,
          )
        }
        {...backdropHandlers}
      >
        <header className="block-dialog-head">
          <div>
            <h2 id="docs-title">{t("Hướng dẫn sử dụng", "Getting started")}</h2>
          </div>
          <button
            className="close-button"
            aria-label={t("Đóng hướng dẫn", "Close guide")}
            onClick={() => docs.current?.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div
          className="site-dialog-body"
          tabIndex={0}
          role="region"
          aria-label={t("Nội dung hướng dẫn", "Guide content")}
        >
          {feedback?.target === "guide" && (
            <p className="dialog-feedback" role="status">
              {feedback.text}
            </p>
          )}
          <div className="install-section guide-quickstart">
            <p className="guide-intro">
              {t(
                "Mở Trang mẫu để thử cả website. Chọn Ghép block để kéo thả các phần và tải trang dưới dạng ZIP. Nếu chỉ cần một phần, hãy tìm trong Block UI.",
                "Open Pages to try a full website. Use Builder to rearrange sections and download a ZIP. For a single component, browse UI blocks.",
              )}
            </p>
            <ol className="guide-steps">
              <li>
                <strong>{t("Tìm mẫu", "Find a template")}</strong>
                <p>
                  {t(
                    "Trong Block UI, tìm theo tên hoặc mở Bộ lọc để chọn danh mục, kiểu và màu. Bấm trái tim để xem lại mẫu trong mục Đã lưu.",
                    "In UI blocks, search by name or open Filters to select a category, style and color. Use the heart to keep a template in Saved.",
                  )}
                </p>
              </li>
              <li>
                <strong>
                  {t("Thử và đổi giao diện", "Try it and change the design")}
                </strong>
                <p>
                  {t(
                    "Bấm ảnh hoặc tên block để mở bản demo. Đổi Thiết kế, Màu hoặc chọn Mobile để xem trên khung điện thoại.",
                    "Select the preview image or block name to open the demo. Change the style or color, or select Mobile to see it in a phone-sized frame.",
                  )}
                </p>
              </li>
              <li>
                <strong>
                  {t("Lấy mẫu về dùng", "Use it in your project")}
                </strong>
                <ul className="guide-options">
                  <li>
                    <strong>{t("Cài vào dự án", "Install in project")}</strong>
                    {t(
                      " — Bấm nút mũi tên xuống bên cạnh tên block. Sao chép lệnh cài rồi chạy trong thư mục dự án React. Lệnh chép component và CSS riêng.",
                      " — Select the down arrow by the block name. Copy the install command and run it in your React project folder. It copies the component and its CSS.",
                    )}
                  </li>
                  <li>
                    <strong>{t("Tải mẫu ZIP", "Download ZIP")}</strong>
                    {t(
                      " — Giữ thiết kế và màu đang xem. Giải nén, chạy ",
                      " — Keep the selected style and color. Unzip the file, run ",
                    )}
                    <code>npm install</code>
                    {t(" rồi ", " then ")}
                    <code>npm run dev</code>.
                  </li>
                  <li>
                    <strong>{t("Dùng với AI", "Use with AI")}</strong>
                    {t(
                      " — Sao chép prompt của mẫu vào công cụ AI đang mở dự án React của bạn.",
                      " — Copy the template prompt into the AI tool where your React project is open.",
                    )}
                  </li>
                </ul>
              </li>
            </ol>
            {firstGuideTemplate && (
              <button
                className="site-button"
                type="button"
                onClick={() => {
                  docs.current?.close();
                  open(firstGuideTemplate);
                }}
              >
                {t("Thử mẫu Quản lý đơn hàng", "Try the orders table")}
              </button>
            )}
          </div>
          <details className="guide-details">
            <summary>{t("Thiết lập nâng cao", "Advanced setup")}</summary>
            <div className="install-section">
              <h3>
                {t(
                  "Cài cả thư viện trong dự án React",
                  "Install the full React library",
                )}
              </h3>
              <a
                className="site-button solid"
                href="./downloads/viet-ui-blocks-0.4.0.tgz"
                download
              >
                <Icon name="download" />
                {t("Tải thư viện .tgz", "Download library (.tgz)")}
              </a>
              <CopyCode
                text="npm install ./viet-ui-blocks-0.4.0.tgz"
                copy={copy}
                locale={locale}
              />
              <CopyCode
                text={exampleCode(
                  "HeroSplit",
                  "hero-split",
                  "brutal",
                  "amber",
                  true,
                )}
                copy={copy}
                locale={locale}
              />
              <h3>
                {t(
                  "Typography tiếng Việt và chuyển động",
                  "Vietnamese typography and motion",
                )}
              </h3>
              <p>
                {t(
                  "Font tiếng Việt được nhúng trong CSS. Mẫu Editorial dùng font serif riêng. Truyền",
                  "Vietnamese fonts are embedded in the CSS. Editorial uses a separate serif font. Set",
                )}{" "}
                <code>motion={false}</code>{" "}
                {t(
                  "vào ThemeFrame để tắt hiệu ứng. Các mẫu tôn trọng cài đặt giảm chuyển động của thiết bị.",
                  "on ThemeFrame to disable animation. Samples also respect the device's reduced motion setting.",
                )}
              </p>
              <div className="font-proof" lang="vi">
                <strong>
                  Tiếng Việt trọn vẹn dấu.
                  <br />
                  Đặng Thị Thảo · Nguyễn Minh Anh
                </strong>
                <strong className="serif-proof">
                  Ý tưởng tốt xứng đáng
                  <br />
                  một khởi đầu đẹp.
                </strong>
                <p>
                  Ắ Ằ Ẳ Ẵ Ặ · Ấ Ầ Ẩ Ẫ Ậ · Ế Ề Ể Ễ Ệ · Ố Ồ Ổ Ỗ Ộ · Ớ Ờ Ở Ỡ Ợ · Ứ
                  Ừ Ử Ữ Ự · Đ đ ₫
                </p>
              </div>
              <h3>{t("Tùy chỉnh thiết kế", "Customize the design")}</h3>
              <p>
                <code>ThemeFrame</code>{" "}
                {t(
                  "có 6 phong cách và 8 bảng màu. Truyền dữ liệu và callback qua props của component.",
                  "offers six styles and eight palettes. Pass your data and callbacks through the component props.",
                )}
              </p>
              <h3 id="ai-guide-title">
                {t("Dùng VietBlock với AI", "Use VietBlock with AI")}
              </h3>
              <p>
                {t(
                  "Kết nối MCP trong Codex, Claude Code hoặc Antigravity để AI tìm mẫu theo mô tả, xem cách dùng và đọc mã nguồn từ bản clone.",
                  "Connect MCP in Codex, Claude Code, or Antigravity to search templates, get usage, and read source files from your checkout.",
                )}
              </p>
              <div className="ai-guide-links">
                <a
                  className="site-button"
                  href="https://github.com/minh-kendo25/VietBlock/blob/main/docs/ai.md"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Cài đặt MCP", "Set up MCP")}
                </a>
                <a className="site-button" href="./catalog.json" download>
                  {t("Tải danh mục JSON", "Download JSON catalogue")}
                </a>
                <a className="site-button" href="./llms.txt" download>
                  llms.txt
                </a>
              </div>
              <p className="install-note">
                {t(
                  "Cần React 18+. Mẫu ZIP dùng Node.js 22.12+. Ứng dụng của bạn phụ trách xác thực, thanh toán và lưu dữ liệu.",
                  "Requires React 18+. Standalone ZIPs use Node.js 22.12+. Your app handles authentication, payments, and data storage.",
                )}
              </p>
              <a
                className="site-button"
                href="./downloads/viet-ui-blocks-source.zip"
                download
              >
                <Icon name="download" />
                {t("Tải toàn bộ mã nguồn", "Download full source")}
              </a>
              <a
                className="license-link"
                href="./LICENSE"
                target="_blank"
                rel="noreferrer"
              >
                {t("Giấy phép MIT", "MIT license")}
              </a>
            </div>
          </details>
        </div>
      </dialog>
      {feedback?.target === "gallery" && !active && (
        <div className="site-toast" role="status">
          {feedback.text}
        </div>
      )}
    </div>
  );
}
function CopyCode({
  text,
  copy,
  locale,
}: {
  text: string;
  copy: (text: string) => void;
  locale: Locale;
}) {
  return (
    <div className="copy-code">
      <button
        aria-label={locale === "en" ? "Copy snippet" : "Sao chép đoạn mã"}
        onClick={() => copy(text)}
      >
        <Icon name="copy" size={16} />
      </button>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
