import React, { useState } from "react";

import { GitHubStarLink } from "../project-info";
export type Area = "pages" | "blocks" | "build";
const icons = {
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.25",
  book: "M12 6Q8 3 2 4v15Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21",
  sparkles: "M10 3Q11 11 18 13Q11 14 10 22Q9 14 2 13Q9 11 10 3ZM19 2v6m-3-3h6",
  palette: "M12 2a10 10 0 1 0 0 20c3 0 3-2 2-3.5S13 15 16 15h2c6 0 5-13-6-13ZM6 12h.3M9 7.5h.3M14 6.5h.3M18 10h.3",
  copy: "M8 8h12v13H8z M4 16H3V3h12v1",
  stretch: "M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3",
  monitor: "M2 4h20v13H2z M12 17v4M7 21h10",
  phone: "M6 2h12v20H6zM11 19h2",
  move: "M12 2v20M2 12h20M9 5l3-3 3 3M19 9l3 3-3 3M9 19l3 3 3-3M5 9l-3 3 3 3",
  check: "M4 12l5 5L20 6",
  edit: "m15 5 4 4M4 20l4-1L21 6l-3-3L5 16z",
  image: "M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1",

  chevron: "m9 6 6 6-6 6",
  filters:
    "M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m6 10a2 2 0 1 1 4 0 2 2 0 1 1-4 0",
  heart: "M12 21 3.5 12.5C-2 6 6 0 12 6.5 18 0 26 6 20.5 12.5Z",
  layers: "m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5",
  cube: "m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3v.1",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  wide: "M3 4h18v16H3z M12 4v16",
  expand: "M7 17 17 7M6 7h11v11",
  moon: "M20.7 14A9 9 0 1 1 10 3.3 7 7 0 0 0 20.7 14Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19",
  menu: "M3 6h18M3 12h18M3 18h18",
  pages: "M3 4h18v16H3z M3 9h18M9 9v11",
  blocks: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  build:
    "M4 4h6a2.6 2.6 0 1 1 5 0h5v6a2.6 2.6 0 1 0 0 5v5h-6a2.6 2.6 0 1 0-5 0H4v-6a2.6 2.6 0 1 1 0-5Z",
  back: "M4 12h16M10 6l-6 6 6 6",
  down: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  undo: "M4 10h10a5 5 0 0 1 0 10H8M10 4l-6 6 6 6",
  eye: "M2 12Q12 -4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  plus: "M12 4v16M4 12h16",
  close: "M5 5l14 14M19 5 5 19",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  reset: "M4 11a8 8 0 1 1 2 7M4 5v6h6",
};
export function Glyph({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

// Keep a mix available when browsing the other tabs in this browser session.
const lastMix = "vietblock:builder";
function builderHref(lang: string) {
  const fallback = "/pages/signal/?edit=1&lang=" + lang;
  try {
    const value = sessionStorage.getItem(lastMix);
    if (!value) return fallback;
    const url = new URL(value, location.origin);
    if (
      url.origin !== location.origin ||
      !/^\/pages\/[a-z0-9-]+\/$/.test(url.pathname) ||
      !url.searchParams.has("edit")
    )
      return fallback;
    url.searchParams.set("lang", lang);
    return url.pathname + url.search;
  } catch {
    return fallback;
  }
}

export function Tabs({
  en,
  active,
  build,
}: {
  en: boolean;
  active: Area;
  build?: string;
}) {
  const lang = en ? "en" : "vi";
  const home = new URLSearchParams({ lang });
  React.useEffect(() => {
    if (active === "build" && build) {
      try {
        sessionStorage.setItem(lastMix, location.pathname + location.search);
      } catch {}
    }
  }, [active, build]);
  if (active !== "blocks") {
    const params = new URLSearchParams(location.search);
    for (const key of ["group", "q", "view"]) {
      const value = params.get(key);
      if (value) home.set(key, value);
    }
  }
  return (
    <nav
      className="vb-areas"
      aria-label={en ? "Main navigation" : "Điều hướng chính"}
    >
      {(["pages", "blocks", "build"] as const).map((id, i) => (
        <a
          key={id}
          href={
            ["/pages/?" + home, "/?lang=" + lang, build || builderHref(lang)][i]
          }
          aria-current={active === id ? "page" : undefined}
        >
          <Glyph name={id} />
          {
            (en
              ? ["Pages", "UI blocks", "Builder"]
              : ["Trang mẫu", "Block UI", "Ghép block"])[i]
          }
        </a>
      ))}
      <a href={"/studio/?lang=" + lang}>
        <Glyph name="edit" /> Studio
      </a>
    </nav>
  );
}

export function currentTheme(): "light" | "dark" {
  try {
    const v = localStorage.getItem("vietblocks-site-theme");
    if (v === "light" || v === "dark") return v;
  } catch {}
  return matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light";
}
export function PageNav({
  onLanguage,
  onTheme,
  siteTheme,
  en,
  active,
  build,
}: {
  en: boolean;
  active: Area;
  build?: string;
  onLanguage?: () => void;
  onTheme?: (next: "light" | "dark") => void;
  siteTheme?: "light" | "dark";
}) {
  const [open, toggle] = useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [preference, setTheme] = useState(currentTheme);
  const theme = siteTheme ?? preference;
  React.useLayoutEffect(() => {
    document.documentElement.dataset.siteTheme = theme;
  }, [theme]);
  React.useEffect(() => toggle(false), [active, location.pathname]);
  return (
    <header
      className="vb-mast"
      data-open={open}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          toggle(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <a href={"/?lang=" + (en ? "en" : "vi")} className="vb-home">
        <img alt="" width="32" src="/vietblock.svg" />
        VietBlock
      </a>
      <button
        className="menu-trigger"
        ref={trigger}
        aria-label={en ? "Navigation" : "Điều hướng"}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Glyph name={open ? "close" : "menu"} />
      </button>
      <Tabs en={en} active={active} build={build} />
      <div>
        <GitHubStarLink locale={en ? "en" : "vi"} />
        <button
          onClick={() => {
            const next = theme === "dark" ? "light" : "dark";
            if (onTheme) return onTheme(next);
            setTheme(next);
            try {
              localStorage.setItem("vietblocks-site-theme", next);
            } catch {}
          }}
          aria-label={en ? "Switch theme" : "Đổi sáng tối"}
        >
          <Glyph name={theme === "dark" ? "sun" : "moon"} />
        </button>
        <button
          onClick={() => {
            if (onLanguage) return onLanguage();
            const url = new URL(location.href);
            url.searchParams.set("lang", en ? "vi" : "en");
            location.assign(url.href);
          }}
        >
          {en ? "VI" : "EN"}
        </button>
      </div>
    </header>
  );
}
