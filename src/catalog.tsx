import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { zipSync, unzipSync, strToU8 } from "fflate";
import * as UI from "./blocks/index";
import { Icon, normalize } from "./blocks/shared";
import { StudioScene } from "./studio-scene";
// @ts-ignore build-time metadata
import {
  blocks,
  presets,
  styles,
  colors,
  exampleCode,
} from "./catalog-data.mjs";
import "./font-faces.css";
import "./styles.css";
import "./extra.css";
import "./themes.css";
import "./catalog.css";
import "./gallery.css";
import "./typography.css";
import "./motion.css";
import "./studio.css";
import "./shelf.css";
type Block = {
  id: string;
  blockId: string;
  name: string;
  component: string;
  category: string;
  tag: string;
  description: string;
  size: string;
  props: string[][];
  theme: UI.ThemeStyle;
  color: UI.ThemeColor;
};
type Source = { name: string; content: string };
type SiteTheme = "light" | "dark";
function isBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
  const { currentTarget, target, clientX, clientY } = event;
  if (target !== currentTarget) return false;
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  return clientX < left || clientX > right || clientY < top || clientY > bottom;
}
const styleName = (id: string) =>
  styles.find((s: { id: string }) => s.id === id)?.name || id;
const colorName = (id: string) =>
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
]);
const categoryGroups = [
  { label: "Trang web", names: ["Landing", "SaaS", "Marketing"] },
  { label: "Kinh doanh", names: ["Bán hàng", "Dịch vụ", "Sự kiện"] },
  {
    label: "Ứng dụng",
    names: ["Dashboard", "Biểu mẫu", "Tài khoản", "Cộng đồng"],
  },
];
function Demo({
  id,
  theme = "clean",
  color = "emerald",
  motion = true,
}: {
  id: string;
  theme?: UI.ThemeStyle;
  color?: UI.ThemeColor;
  motion?: boolean;
}) {
  const [status, setStatus] = useState<UI.OrderStatus>("shipping");
  const metadata = blocks.find((b: { id: string }) => b.id === id);
  const Component = (UI as unknown as Record<string, React.ComponentType>)[
    metadata?.component
  ];
  return (
    <UI.ThemeFrame theme={theme} color={color} motion={motion}>
      {id === "order-tracker" ? (
        <UI.OrderTracker status={status} onStatusChange={setStatus} />
      ) : Component ? (
        <Component />
      ) : null}
    </UI.ThemeFrame>
  );
}
function App() {
  const [sitePreference, setSitePreference] = useState<SiteTheme | null>(() => {
    try {
      const saved = localStorage.getItem("vietblocks-site-theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  });
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const siteTheme = sitePreference ?? (systemDark ? "dark" : "light");
  useEffect(() => {
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(scheme.matches);
    sync();
    scheme.addEventListener("change", sync);
    return () => scheme.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.siteTheme = siteTheme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", siteTheme === "dark" ? "#110e19" : "#faf8ff");
    if (sitePreference) {
      try {
        localStorage.setItem("vietblocks-site-theme", sitePreference);
      } catch {}
    }
  }, [siteTheme, sitePreference]);
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [styleFilter, setStyleFilter] = useState("all");
  const [colorFilter, setColorFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const [onlySaved, setOnlySaved] = useState(false);
  const [onlyMotion, setOnlyMotion] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [motionPaused, setMotionPaused] = useState(false);
  const motion = !motionPaused && !reduced;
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
  const [active, setActive] = useState<Block | null>(null);
  const [mode, setMode] = useState("preview");
  const [mobile, setMobile] = useState(false);
  const [theme, setTheme] = useState<UI.ThemeStyle>("clean");
  const [color, setColor] = useState<UI.ThemeColor>("emerald");
  const [sources, setSources] = useState<Source[]>([]);
  const [file, setFile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const docs = useRef<HTMLDialogElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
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
  const categories = [
    "Tất cả",
    ...new Set(blocks.map((b: { category: string }) => b.category)),
  ] as string[];
  const countCategory = (name: string) =>
    name === "Tất cả"
      ? presets.length
      : presets.filter((preset: Block) => preset.category === name).length;
  const knownCategories = new Set(
    categoryGroups.flatMap((group) => group.names),
  );
  const otherCategories = categories.filter(
    (name) => name !== "Tất cả" && !knownCategories.has(name),
  );
  const filterCount =
    Number(styleFilter !== "all") +
    Number(colorFilter !== "all") +
    Number(onlyMotion);
  const hasFilters =
    filterCount > 0 ||
    onlySaved ||
    category !== "Tất cả" ||
    query.trim() !== "" ||
    sort !== "featured";
  const visible = (presets as Block[])
    .filter((b) => {
      const index = normalize(
        `${b.name} ${b.tag} ${b.category} ${styleName(b.theme)} ${colorName(b.color)}`,
      );
      return (
        (category === "Tất cả" || b.category === category) &&
        (styleFilter === "all" || b.theme === styleFilter) &&
        (colorFilter === "all" || b.color === colorFilter) &&
        (!onlySaved || saved.includes(b.id)) &&
        (!onlyMotion || motionBlocks.has(b.blockId)) &&
        terms.every((term) => index.includes(term))
      );
    })
    .sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name, "vi") : 0));
  useEffect(() => {
    setLimit(12);
  }, [query, category, styleFilter, colorFilter, onlySaved, onlyMotion, sort]);
  useEffect(() => {
    try {
      localStorage.setItem("vietblocks-saved-v3", JSON.stringify(saved));
    } catch {}
  }, [saved]);
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(t);
  }, [message]);
  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setSources([]);
    fetch(`./sources/${active.blockId}.json`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        setSources(data);
        setFile(data[0]?.name || "");
      })
      .catch((e) => {
        if (e.name !== "AbortError")
          setError("Chưa tải được mã nguồn. Hãy thử lại hoặc tải lại trang.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [active?.blockId]);
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".catalog-card");
    if (!motion) {
      cards.forEach((card) => (card.dataset.visible = "true"));
      return;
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
    return () => observer.disconnect();
  }, [
    query,
    category,
    styleFilter,
    colorFilter,
    onlySaved,
    onlyMotion,
    sort,
    limit,
    motion,
  ]);
  const usage = active
    ? exampleCode(active.component, active.blockId, theme, color, true, motion)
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
        )
      : sources.find((s) => s.name === file)?.content || "";
  function open(block: Block, view = "preview") {
    setActive(block);
    setMode(view);
    setTheme(block.theme);
    setColor(block.color);
    setMobile(false);
    setMessage("");
    dialog.current?.showModal();
  }
  function toggleSave(id: string) {
    setSaved((all) =>
      all.includes(id) ? all.filter((x) => x !== id) : [...all, id],
    );
  }
  function clear() {
    setCategory("Tất cả");
    setQuery("");
    setStyleFilter("all");
    setColorFilter("all");
    setOnlySaved(false);
    setOnlyMotion(false);
    setSort("featured");
  }
  function categoryButton(name: string) {
    return (
      <button
        key={name}
        type="button"
        aria-pressed={category === name}
        onClick={() => setCategory(name)}
      >
        <span>{name}</span>
        <span>{countCategory(name)}</span>
      </button>
    );
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Đã sao chép.");
    } catch {
      setMessage(
        "Không thể truy cập clipboard. Bạn có thể chọn code hoặc tải ZIP.",
      );
    }
  }
  async function download() {
    if (!active) return;
    setDownloading(true);
    try {
      const response = await fetch(`./downloads/${active.blockId}.zip`);
      if (!response.ok) throw Error();
      const files = unzipSync(new Uint8Array(await response.arrayBuffer()));
      files["src/App.tsx"] = strToU8(
        exampleCode(
          active.component,
          active.blockId,
          theme,
          color,
          false,
          motion,
        ),
      );
      files["SELECTED-STYLE.md"] = strToU8(
        `# ${active.name}\n\nPhong cách: ${styleName(theme)} (${theme})\nMàu: ${colorName(color)} (${color})\n\nApp.tsx đã dùng đúng lựa chọn này. Có thể thay theme và color trong ThemeFrame.\n`,
      );
      const blob = new Blob([zipSync(files) as unknown as BlobPart], {
        type: "application/zip",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${active.blockId}-${theme}-${color}.zip`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Đã tải ZIP đúng phong cách và màu đang chọn.");
    } catch {
      setMessage("Chưa tải được gói. Vui lòng thử lại.");
    } finally {
      setDownloading(false);
    }
  }
  return (
    <div
      className="motion-app reveal-ready studio-app shelf-app"
      data-motion={motion ? "on" : "off"}
      data-site-theme={siteTheme}
    >
      <header className="site-header">
        <a className="site-brand" href="./">
          <span className="site-brand-icon">
            <i />
            <i />
            <i />
            <i />
          </span>
          viet<span>blocks</span>
        </a>
        <nav aria-label="Điều hướng chính">
          <a href="#blocks">Bộ sưu tập</a>
          <button
            aria-pressed={onlySaved}
            onClick={() => {
              clear();
              setOnlySaved(!onlySaved);
              document
                .getElementById("blocks")
                ?.scrollIntoView({ behavior: motion ? "smooth" : "instant" });
            }}
          >
            Đã lưu <span className="saved-count">{saved.length}</span>
          </button>
          <button onClick={() => docs.current?.showModal()}>Hướng dẫn</button>
          <div
            className="site-theme-picker"
            role="group"
            aria-label="Giao diện trang"
          >
            <button
              type="button"
              aria-pressed={siteTheme === "light"}
              onClick={() => setSitePreference("light")}
            >
              Sáng
            </button>
            <button
              type="button"
              aria-pressed={siteTheme === "dark"}
              onClick={() => setSitePreference("dark")}
            >
              Tối
            </button>
          </div>
        </nav>
      </header>
      <main className="library-main">
        <section className="library-hero studio-hero">
          <div className="hero-copy">
            <h1>
              Thư viện <em>giao diện React.</em>
            </h1>
            <p>
              {presets.length} mẫu giao diện từ landing page đến dashboard. Thử
              tương tác, đổi phong cách và lấy code cho dự án của bạn.
            </p>
            <div className="hero-actions">
              <a className="site-button solid" href="#blocks">
                Duyệt bộ sưu tập
              </a>
              <a
                className="site-button"
                href="./downloads/viet-ui-blocks-0.4.0.tgz"
                download
              >
                <Icon name="download" />
                Tải thư viện
              </a>
            </div>
          </div>
          <StudioScene
            motion={motion}
            onToggleMotion={
              reduced ? undefined : () => setMotionPaused((paused) => !paused)
            }
          />
        </section>
        <section
          id="blocks"
          className="block-library"
          aria-labelledby="collection-title"
        >
          <div className="library-heading">
            <h2 id="collection-title">Bộ sưu tập</h2>
            <label className="catalog-search">
              <Icon name="search" />
              <input
                ref={searchField}
                aria-label="Tìm mẫu giao diện"
                aria-keyshortcuts="/"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm mẫu, ví dụ: dashboard"
              />
              <kbd aria-hidden="true">/</kbd>
            </label>
          </div>
          <div className="shelf-mobile-filters">
            <select
              aria-label="Lọc danh mục"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((name) => (
                <option key={name} value={name}>
                  {name === "Tất cả" ? "Mọi danh mục" : name}
                </option>
              ))}
            </select>
            <button
              className="site-button"
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="collection-filters"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              Bộ lọc{filterCount > 0 && ` (${filterCount})`}
            </button>
          </div>
          <div className="shelf-layout">
            <aside className="shelf-rail" aria-label="Danh mục và bộ lọc">
              <div className="shelf-categories">
                <h3>Danh mục</h3>
                {categoryButton("Tất cả")}
                {categoryGroups.map((group) => (
                  <div
                    className="shelf-category-group"
                    role="group"
                    aria-label={group.label}
                    key={group.label}
                  >
                    <p>{group.label}</p>
                    {group.names
                      .filter((name) => categories.includes(name))
                      .map(categoryButton)}
                  </div>
                ))}
                {otherCategories.length > 0 && (
                  <div className="shelf-category-group">
                    {otherCategories.map(categoryButton)}
                  </div>
                )}
              </div>
              <div
                className="gallery-filterbar shelf-filters"
                id="collection-filters"
                data-open={filtersOpen}
              >
                <label>
                  Phong cách
                  <select
                    aria-label="Lọc phong cách"
                    value={styleFilter}
                    onChange={(e) => setStyleFilter(e.target.value)}
                  >
                    <option value="all">Tất cả phong cách</option>
                    {styles.map((s: { id: string; name: string }) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="gallery-color-filter">
                  <span>Màu sắc</span>
                  <div>
                    <button
                      className={`all-colors ${colorFilter === "all" ? "selected" : ""}`}
                      aria-label="Tất cả màu"
                      aria-pressed={colorFilter === "all"}
                      onClick={() => setColorFilter("all")}
                    />
                    {colors.map(
                      (c: { id: string; name: string; hex: string }) => (
                        <button
                          key={c.id}
                          title={c.name}
                          style={{ "--swatch": c.hex } as React.CSSProperties}
                          className={colorFilter === c.id ? "selected" : ""}
                          aria-label={`Lọc màu ${c.name}`}
                          aria-pressed={colorFilter === c.id}
                          onClick={() =>
                            setColorFilter(colorFilter === c.id ? "all" : c.id)
                          }
                        />
                      ),
                    )}
                  </div>
                </div>
                <button
                  className="gallery-motion-filter"
                  aria-pressed={onlyMotion}
                  onClick={() => setOnlyMotion(!onlyMotion)}
                >
                  Có chuyển động{" "}
                  <span>
                    {
                      presets.filter((p: Block) => motionBlocks.has(p.blockId))
                        .length
                    }
                  </span>
                </button>
              </div>
            </aside>
            <div className="shelf-results">
              <div className="gallery-results shelf-results-bar">
                <p role="status">
                  <strong>{visible.length}</strong> mẫu
                  {onlySaved
                    ? " đã lưu"
                    : category !== "Tất cả"
                      ? ` · ${category}`
                      : ""}
                </p>
                {hasFilters && (
                  <button type="button" onClick={clear}>
                    Xóa bộ lọc
                  </button>
                )}
                <label className="gallery-sort">
                  <span className="vb-sr-only">Sắp xếp mẫu</span>
                  <select
                    aria-label="Sắp xếp mẫu"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="featured">Đề xuất</option>
                    <option value="az">Tên A–Z</option>
                  </select>
                </label>
              </div>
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
                      className={`card-stage gallery-stage theme-stage-${b.theme}`}
                    >
                      <div className="mini-demo" inert aria-hidden="true">
                        <Demo
                          id={b.blockId}
                          theme={b.theme}
                          color={b.color}
                          motion={motion}
                        />
                      </div>
                      <button
                        className="stage-open"
                        aria-label={`Xem ${b.name} ${styleName(b.theme)} ${colorName(b.color)}`}
                        onClick={() => open(b)}
                      >
                        <span className="preview-hover">Xem & tùy chỉnh</span>
                      </button>
                      <button
                        className={`save-card ${saved.includes(b.id) ? "is-saved" : ""}`}
                        aria-label={`${saved.includes(b.id) ? "Bỏ lưu" : "Lưu"} ${b.name} ${styleName(b.theme)}`}
                        aria-pressed={saved.includes(b.id)}
                        onClick={() => toggleSave(b.id)}
                      >
                        {saved.includes(b.id) ? "♥" : "♡"}
                      </button>
                    </div>
                    <div className="catalog-card-body">
                      <div>
                        <span className="card-category">
                          {b.category} · {styleName(b.theme)}
                        </span>
                        <span className="color-label">
                          <i
                            style={{
                              background: colors.find(
                                (c: { id: string }) => c.id === b.color,
                              )?.hex,
                            }}
                          />
                          {colorName(b.color)}
                        </span>
                      </div>
                      <h3>
                        <button onClick={() => open(b)}>{b.name}</button>
                      </h3>
                      <p>{b.tag}</p>
                      <div className="card-footer">
                        <button
                          type="button"
                          aria-label={`Xem mẫu ${b.name} ${styleName(b.theme)}`}
                          onClick={() => open(b)}
                        >
                          Xem mẫu
                        </button>
                        <button
                          aria-label={`Lấy code ${b.name} ${styleName(b.theme)}`}
                          onClick={() => open(b, "code")}
                        >
                          <Icon name="code" size={15} />
                          Lấy code
                        </button>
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
                    Xem thêm {Math.min(12, visible.length - limit)} mẫu
                  </button>
                  <span>
                    Đang xem {Math.min(limit, visible.length)} /{" "}
                    {visible.length} mẫu
                  </span>
                </div>
              )}
              {!visible.length && (
                <div className="catalog-empty">
                  <Icon name="search" size={28} />
                  <h3>
                    {onlySaved
                      ? "Chưa có mẫu đã lưu phù hợp"
                      : "Chưa tìm thấy mẫu phù hợp"}
                  </h3>
                  <p>
                    Thử màu hoặc phong cách khác, hoặc lưu mẫu bằng nút trái
                    tim.
                  </p>
                  <button className="site-button" onClick={clear}>
                    Xem tất cả mẫu
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="shelf-install" aria-labelledby="install-title">
          <div>
            <h2 id="install-title">Dùng trong dự án</h2>
            <p>Lấy ZIP của từng mẫu hoặc tải cả thư viện React.</p>
            <button
              className="site-button small"
              onClick={() => docs.current?.showModal()}
            >
              Xem hướng dẫn
            </button>
          </div>
          <div>
            <a href="./downloads/viet-ui-blocks-0.4.0.tgz" download>
              <Icon name="download" /> Tải gói thư viện
            </a>
            <CopyCode
              text="npm install ./viet-ui-blocks-0.4.0.tgz"
              copy={copy}
            />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="site-brand" href="./">
          viet<span>blocks</span>
        </a>
        <span>React · TypeScript · MIT</span>
      </footer>
      <dialog
        className="block-dialog"
        ref={dialog}
        aria-label={active?.name || "Chi tiết mẫu"}
        onClose={() => setActive(null)}
        {...backdropHandlers}
      >
        {active && (
          <>
            <header className="block-dialog-head">
              <div>
                <span className="section-kicker">
                  {active.category} / {active.component}
                </span>
                <h2>{active.name}</h2>
              </div>
              <button
                className="close-button"
                aria-label="Đóng mẫu"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
            </header>
            <div
              className="site-dialog-body"
              tabIndex={0}
              role="region"
              aria-label="Nội dung mẫu"
            >
              <p className="block-description">{active.description}</p>
              <div className="block-dialog-toolbar">
                <div className="view-tabs">
                  {[
                    ["preview", "Xem thử"],
                    ["code", "Mã nguồn"],
                    ["install", "Cách sử dụng"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      className={mode === key ? "active" : ""}
                      aria-pressed={mode === key}
                      onClick={() => setMode(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  className="site-button small"
                  onClick={download}
                  disabled={downloading}
                >
                  <Icon name="download" size={16} />
                  {downloading ? "Đang đóng gói…" : "Tải mẫu ZIP"}
                </button>
              </div>
              <div className="customize-bar">
                <label>
                  Thiết kế
                  <select
                    aria-label="Phong cách mẫu đang xem"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value as UI.ThemeStyle)}
                  >
                    {styles.map((s: { id: string; name: string }) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="customize-colors">
                  <span>Màu</span>
                  {colors.map(
                    (c: { id: string; name: string; hex: string }) => (
                      <button
                        key={c.id}
                        title={c.name}
                        style={{ "--swatch": c.hex } as React.CSSProperties}
                        aria-label={`Dùng màu ${c.name}`}
                        aria-pressed={color === c.id}
                        className={color === c.id ? "selected" : ""}
                        onClick={() => setColor(c.id as UI.ThemeColor)}
                      />
                    ),
                  )}
                </div>
                <span className="customize-label">
                  {styleName(theme)} · {colorName(color)}
                </span>
              </div>
              {mode === "preview" && (
                <>
                  <div className="preview-options">
                    <span>Demo tương tác · Dữ liệu mẫu</span>
                    <div>
                      <button
                        aria-pressed={!mobile}
                        onClick={() => setMobile(false)}
                      >
                        Desktop
                      </button>
                      <button
                        aria-pressed={mobile}
                        onClick={() => setMobile(true)}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>
                  <div className={`block-live-stage live-stage-${theme}`}>
                    <div className={`live-frame ${mobile ? "mobile" : ""}`}>
                      <Demo
                        key={active.blockId}
                        id={active.blockId}
                        theme={theme}
                        color={color}
                        motion={motion}
                      />
                    </div>
                  </div>
                </>
              )}
              {mode === "code" && (
                <div className="code-section">
                  {loading ? (
                    <p>Đang tải mã nguồn…</p>
                  ) : error ? (
                    <p role="alert">{error}</p>
                  ) : (
                    <>
                      <div className="file-tabs">
                        {sources.map((s) => (
                          <button
                            key={s.name}
                            className={file === s.name ? "active" : ""}
                            onClick={() => setFile(s.name)}
                          >
                            {s.name}
                          </button>
                        ))}
                      </div>
                      <div className="code-actions">
                        <span>
                          App.tsx cập nhật theo lựa chọn thiết kế và màu.
                        </span>
                        <button onClick={() => copy(sourceText)}>
                          <Icon name="copy" size={15} />
                          Sao chép file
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
                  <h3>Dùng trong dự án React</h3>
                  <p>Tải gói thư viện từ trang chủ, đặt vào dự án và chạy:</p>
                  <CopyCode
                    text="npm install ./viet-ui-blocks-0.4.0.tgz"
                    copy={copy}
                  />
                  <CopyCode text={usage} copy={copy} />
                  <h3>Hoặc lấy riêng đúng mẫu đang xem</h3>
                  <p>
                    Nhấn “Tải mẫu ZIP”. Gói đã có <code>App.tsx</code> dùng đúng
                    phong cách <strong>{styleName(theme)}</strong> và màu{" "}
                    <strong>{colorName(color)}</strong>. Giải nén, chạy{" "}
                    <code>npm install</code>, sau đó <code>npm run dev</code>.
                  </p>
                  <h3>Dữ liệu và callback của block</h3>
                  <div className="props-scroll">
                    <table className="props-table">
                      <thead>
                        <tr>
                          <th>Prop</th>
                          <th>Kiểu</th>
                          <th>Công dụng</th>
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
                            <td>{description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="install-note">
                    Thư viện riêng tư, chưa phát hành npm registry. Dùng file
                    .tgz đã tải. Mọi giao dịch, tài khoản và số liệu trong demo
                    đều mô phỏng.
                  </p>
                </div>
              )}
              {message && (
                <p className="dialog-feedback" role="status">
                  {message}
                </p>
              )}
            </div>
          </>
        )}
      </dialog>
      <dialog
        className="docs-dialog"
        ref={docs}
        aria-labelledby="docs-title"
        {...backdropHandlers}
      >
        <header className="block-dialog-head">
          <div>
            <span className="section-kicker">LẤY VỀ DÙNG</span>
            <h2 id="docs-title">Chọn mẫu. Giữ code. Tự do chỉnh.</h2>
          </div>
          <button
            className="close-button"
            aria-label="Đóng hướng dẫn"
            onClick={() => docs.current?.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div
          className="site-dialog-body"
          tabIndex={0}
          role="region"
          aria-label="Nội dung hướng dẫn"
        >
          <div className="install-section">
            <h3>Tải một mẫu độc lập</h3>
            <p>
              Mở mẫu → chọn thiết kế và màu → Tải mẫu ZIP. Giải nén, chạy{" "}
              <code>npm install</code> rồi <code>npm run dev</code>. Component,
              CSS, ThemeFrame và hướng dẫn đều có trong gói.
            </p>
            <h3>Cài cả thư viện trong dự án React</h3>
            <a
              className="site-button solid"
              href="./downloads/viet-ui-blocks-0.4.0.tgz"
              download
            >
              <Icon name="download" />
              Tải thư viện .tgz
            </a>
            <CopyCode
              text="npm install ./viet-ui-blocks-0.4.0.tgz"
              copy={copy}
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
            />
            <h3>Typography tiếng Việt và chuyển động</h3>
            <p>
              Font được nhúng trong CSS, có đủ dấu tiếng Việt và không cần gọi
              Google Fonts. Mẫu Editorial dùng font serif riêng. ThemeFrame nhận{" "}
              <code>motion={false}</code> để tắt hiệu ứng; toàn bộ mẫu tôn trọng
              cài đặt giảm chuyển động của hệ thống.
            </p>
            <div className="font-proof">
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
                Ắ Ằ Ẳ Ẵ Ặ · Ấ Ầ Ẩ Ẫ Ậ · Ế Ề Ể Ễ Ệ · Ố Ồ Ổ Ỗ Ộ · Ớ Ờ Ở Ỡ Ợ · Ứ Ừ
                Ử Ữ Ự · Đ đ ₫
              </p>
            </div>
            <h3>Đổi thiết kế mà không đổi dữ liệu</h3>
            <p>
              <code>ThemeFrame</code> có 6 giá trị theme và 8 màu. Bạn vẫn
              truyền dữ liệu và callback vào component như bình thường.
            </p>
            <h3>Lưu mẫu yêu thích</h3>
            <p>
              Nút trái tim lưu lựa chọn trong trình duyệt này. Bộ sưu tập đã lưu
              không được gửi lên server và không đồng bộ giữa thiết bị.
            </p>
            <p className="install-note">
              Cần React 18+; project ZIP dùng Node.js 22.12+. Thư viện không bắt
              buộc Tailwind hoặc shadcn. Callback mẫu không thay thế backend xác
              thực, thanh toán và lưu dữ liệu thật.
            </p>
            <a
              className="site-button"
              href="./downloads/viet-ui-blocks-source.zip"
              download
            >
              <Icon name="download" />
              Tải toàn bộ mã nguồn
            </a>
            <a
              className="license-link"
              href="./LICENSE"
              target="_blank"
              rel="noreferrer"
            >
              Giấy phép MIT
            </a>
          </div>
        </div>
      </dialog>
      {message && !active && (
        <div className="site-toast" role="status">
          {message}
        </div>
      )}
    </div>
  );
}
function CopyCode({
  text,
  copy,
}: {
  text: string;
  copy: (text: string) => void;
}) {
  return (
    <div className="copy-code">
      <button aria-label="Sao chép đoạn mã" onClick={() => copy(text)}>
        <Icon name="copy" size={16} />
      </button>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
