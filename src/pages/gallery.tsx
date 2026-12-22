import { sectors } from "../sectors.mjs";
import React, { useState } from "react";

import { normalize } from "../blocks/shared";
import { Cover, palette, type Template } from "./page";
import { ProjectFooter } from "../project-info";
import { Glyph } from "./navigation";
import { Topics } from "./library";
import { pages } from "./pages.mjs";
import { blocksFor } from "./recipe.mjs";
import { en, t } from "./preferences";

const Poster = React.memo(Cover);
const groups = {
  all: ["Tất cả", "All"],
  new: ["Mới", "New"],
  ...Object.fromEntries(sectors.map(([key, vi, en]) => [key, [vi, en]])),
  shop: ["Cửa hàng", "Shops"],
  services: ["Dịch vụ", "Services"],
  culture: ["Văn hóa", "Culture"],
  learn: ["Học tập", "Learning"],
  tech: ["Công nghệ", "Technology"],
};

const topicCounts = new Map<string, number>([
  ["all", pages.length],
  ["new", pages.filter((p) => p.fresh).length],
]);
const pageIndex = new Map<string, string>();
for (const page of pages) {
  topicCounts.set(page.group, (topicCounts.get(page.group) ?? 0) + 1);
  pageIndex.set(
    page.id,
    normalize(
      [
        page.name,
        page.title,
        page.intro,
        page.theme,
        page.layout,
        "artwork" in page ? page.artwork : "",
        ...page.category,
        ...page.sections,
        page.theme === "glass" ? "kính liquid glass" : "",
      ].join(" "),
    ),
  );
}
// Start with contrasting formats. A topic filter still keeps its editorial order.
const openingRun = [
  "lab-sua-bien",
  "dia",
  "lab-buom",
  "rap",
  "lab-nha-kinh",
  "lab-lang-kinh",
  "lab-phao",
  "nhat-bao",
  "lab-mi",
  "nep",
  "lab-vi-so",
  "lab-tren-may",
  "lab-xe-dien",
  "lac",
  "sen",
  "lab-espresso",
  "lab-pixel",
  "lab-thien",
];
const frontPages = openingRun.flatMap((id) => pages.filter((p) => p.id === id));
const indexOrder = [
  ...frontPages,
  ...pages.filter((p) => !openingRun.includes(p.id)),
];
export function Gallery() {
  const query = new URLSearchParams(location.search);
  const [covers] = useState<string[]>(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("vietblock-covers") || "[]");
      return Array.isArray(ids) ? ids : [];
    } catch {
      return [];
    }
  });
  const selected = query.get("group") ?? "";
  const [filter, setFilter] = useState(
    Object.hasOwn(groups, selected) || selected === "saved" ? selected : "all",
  );
  const [term, setTerm] = useState(query.get("q") || "");
  const [large, setLarge] = useState(query.get("view") === "large");

  const search = React.useRef<HTMLInputElement>(null);
  const params = new URLSearchParams();
  params.set("lang", en ? "en" : "vi");
  if (filter !== "all") params.set("group", filter);
  if (term.trim()) params.set("q", term.trim());
  if (large) params.set("view", "large");
  const suffix = params.size ? "?" + params : "";
  const needle = normalize(term.trim());
  const result = (filter === "all" && !needle ? indexOrder : pages).filter(
    (p) =>
      (filter === "all" ||
        filter === p.group ||
        (filter === "new" && p.fresh) ||
        (filter === "saved" && covers.includes(p.id))) &&
      (!needle || pageIndex.get(p.id)?.includes(needle)),
  );
  React.useEffect(() => {
    const url = new URL(location.href);
    for (const key of ["group", "q", "view"]) {
      const value = params.get(key);
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href)
      history.replaceState(history.state, "", url);
  }, [suffix]);
  React.useLayoutEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        !document.querySelector("dialog[open]") &&
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement !== search.current
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const options: [string, string][] = Object.entries({
    ...groups,
    ...(covers.length || filter === "saved"
      ? { saved: ["Đã lưu", "Saved"] }
      : {}),
  }).map(([id, labels]) => [id, labels[Number(en)]]);
  const viewLabel = t("Kích thước bản xem trước", "Preview size");
  return (
    <>
      <main className="pages-index vb-exhibit">
        <header className="vb-directory">
          <div>
            <h1>
              {t("Trang mẫu", "Templates")}
              <sup>{result.length}</sup>
            </h1>
            <p>
              {t(
                "Xem trực tiếp, ghép block và tải mã React.",
                "Live previews, remixable blocks and React source.",
              )}
            </p>
          </div>
          <div className="directory-actions">
            <label className="template-search">
              <Glyph name="search" />
              <input
                ref={search}
                type="search"
                value={term}
                placeholder={t("Tìm trang mẫu…", "Find a template…")}
                aria-label={t("Tìm trang mẫu", "Find a template")}
                onChange={(e) => setTerm(e.target.value)}
              />
              {!term && <kbd>/</kbd>}
            </label>
            <div className="size-toggle" role="group" aria-label={viewLabel}>
              {(["blocks", "wide"] as const).map((icon, i) => {
                const label = i
                  ? t("Xem lớn", "Large previews")
                  : t("Xem lưới", "Grid view");
                return (
                  <button
                    key={icon}
                    title={label}
                    aria-label={label}
                    aria-pressed={large === !!i}
                    onClick={() => setLarge(!!i)}
                  >
                    <Glyph name={icon} />
                  </button>
                );
              })}
            </div>
            <button
              className="surprise"
              disabled={!result.length}
              title={t("Mở một mẫu ngẫu nhiên", "Open a random template")}
              aria-label={t("Mở một mẫu ngẫu nhiên", "Open a random template")}
              onClick={() =>
                location.assign(
                  "./" +
                    result[Math.floor(Math.random() * result.length)].id +
                    "/" +
                    suffix,
                )
              }
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
              >
                <rect
                  width="16"
                  height="16"
                  x="4"
                  y="4"
                  transform="rotate(-14 12 12)"
                  rx="4"
                />
                <path strokeWidth="2.6" d="M8 9.5h.01M12 12h.01M16 14.5h.01" />
              </svg>
            </button>
          </div>
        </header>
        <div className="collection-bar">
          <Topics
            label={t("Lọc theo lĩnh vực", "Filter by topic")}
            en={en}
            value={filter}
            count={result.length}
            onChange={setFilter}
            options={options}
          />
          <Directory selected={filter} options={options} pick={setFilter} />
        </div>
        <section
          className="sheets"
          data-large={large}
          aria-label={t("Trang mẫu", "Page templates")}
        >
          {result.map((p) => {
            return (
              <Sheet
                key={p.id}
                p={p}
                suffix={suffix}
                eager={p === result[0] || p === result[1] || p === result[2]}
              />
            );
          })}
        </section>
        {!result.length && (
          <div className="no-templates" role="status">
            <p>
              {t(
                "Không tìm thấy trang mẫu phù hợp.",
                "No templates match your search.",
              )}
            </p>
            <button
              onClick={() => {
                setFilter("all");
                setTerm("");
                search.current?.focus();
              }}
            >
              {t("Xóa bộ lọc", "Clear filters")}
            </button>
          </div>
        )}
      </main>
      <ProjectFooter locale={en ? "en" : "vi"} />
    </>
  );
}

// Hovering a poster must not re-render the entire gallery.
const Sheet = React.memo(function Sheet({
  p,
  suffix,
  eager,
}: {
  p: (typeof pages)[number];
  suffix: string;
  eager: boolean;
}) {
  const [activeArt, setArt] = useState("");
  const href = "./" + p.id + "/" + suffix;
  const edit = t("Ghép block từ ", "Remix ") + p.name;
  return (
    <article className="sheet" key={p.id}>
      <a
        className="sheet-link"
        href={href}
        onPointerEnter={(e) => {
          if (
            e.pointerType === "mouse" &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            setArt(p.id);
        }}
        onPointerLeave={() => setArt("")}
        onFocus={(e) => {
          if (
            e.currentTarget.matches(":focus-visible") &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            setArt(p.id);
        }}
        onBlur={() => setArt("")}
      >
        <div
          aria-hidden="true"
          className="sample mini-sheet"
          data-design={p.id}
          style={palette(p as Template)}
        >
          <Poster
            thumbnail
            eager={eager}
            page={p as Template}
            art={
              "./" + p.id + (activeArt === p.id ? "/cover.svg" : "/still.svg")
            }
          />
          <span className="open-sample">
            <Glyph name="expand" />
          </span>
        </div>
        <div className="sheet-meta">
          <strong>{p.name}</strong>
          <span>
            {p.category[Number(en)]}
            <i />
            {blocksFor(p.sections).length} block{en ? "s" : ""}
          </span>
        </div>
      </a>
      <a
        className="remix"
        href={href + "&edit=1"}
        aria-label={edit}
        title={edit}
      >
        <Glyph name="build" />
      </a>
    </article>
  );
});

function Directory({
  selected,
  options,
  pick,
}: {
  selected: string;
  options: string[][];
  pick: (id: string) => void;
}) {
  const modal = React.useRef<HTMLDialogElement>(null);
  const label = t("Tất cả lĩnh vực", "All topics");
  return (
    <>
      <button
        className="open-directory"
        title={label}
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="currentColor"
          aria-hidden="true"
        >
          {[4, 11, 18].flatMap((y) =>
            [4, 11, 18].map((x) => (
              <rect
                key={x + "-" + y}
                x={x - 1}
                y={y - 1}
                width="4"
                height="4"
                rx="1"
              />
            )),
          )}
        </svg>
      </button>
      <dialog
        className="topic-directory"
        ref={modal}
        aria-label={label}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <header>
            <h2>{label}</h2>
            <button
              type="button"
              aria-label={t("Đóng", "Close")}
              onClick={() => modal.current?.close()}
            >
              ×
            </button>
          </header>
          <div className="directory-list">
            {options.map(([id, name]) => (
              <button
                type="button"
                key={id}
                aria-pressed={selected === id}
                onClick={() => {
                  modal.current?.close();
                  pick(id);
                }}
              >
                {name}
                <span>{topicCounts.get(id)}</span>
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
