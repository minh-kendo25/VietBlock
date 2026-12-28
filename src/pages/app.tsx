import React from "react";
import { createRoot } from "react-dom/client";
import "../font-faces.css";
import "../styles.css";
import "../extra.css";
import "../themes.css";
import "../catalog.css";
import "../gallery.css";
import "../typography.css";
import "../motion.css";
import "../studio.css";
import "../shelf.css";
import "../experiments.css";
import "../meme-portrait.css";
import "../prism-pass.css";
import "../material-lab.css";
import "../space-scenes.css";
import "../star-atlas.css";
import "../galactic-current.css";
import "../fullscreen-preview.css";
import "../project-info.css";
import "../edm-collection.css";
import "../tech-collection.css";
import "../academic-collection.css";
import "../poster-collection.css";
import "../sectors.css";
import "../editions.css";
import "../liquid.css";
import "../heritage-collection.css";
import "../heritage-motion.css";
import "../dong-son-feature.css";
import "../dong-son-orbit.css";
import "../river-postcard-3d.css";
import "../christmas-tree.css";
import "../snowman-lantern.css";
import "../new-collection.css";
import "../pages/page.css";
import "../pages/studio.css";
import "../pages/navigation.css";
import "../block-index.css";

import { Gallery } from "./gallery";
import type { Studio as Editor } from "./studio";
import { PageNav, currentTheme } from "./navigation";
import { chooseLanguage, en, t } from "./preferences";
import type { Template } from "./page";
import { pages } from "./pages.mjs";
import "./builder.css";
import "./writing.css";
import "../assets/poster/barlow.css";
import "./identity.css";
import "./exhibit.css";
import "../liquid-library.css";
import "./workspace.css";

function route() {
  const url = new URL(location.href);
  const base = pages.find((p) => url.pathname === "/pages/" + p.id + "/") as
    Template | undefined;
  const area =
    base && url.searchParams.has("edit")
      ? "build"
      : url.pathname === "/"
        ? "blocks"
        : "pages";
  const lang = url.searchParams.get("lang");
  let english = lang === "en";
  if (!lang && !base && area === "blocks") {
    try {
      english = localStorage.getItem("vietblocks-language") === "en";
    } catch {}
  }
  return { url, base, area: area as "pages" | "blocks" | "build", english };
}
const scrolls = new Map<string, number>();
const positionKey = () => location.pathname + location.search;
const Catalog = React.lazy(() =>
  import("../catalog").then(({ Catalog }) => ({ default: Catalog })),
);
type StudioRoute = React.ComponentType<
  Omit<React.ComponentProps<typeof Editor>, "sections" | "meta">
>;
function Shell({ Studio }: { Studio: StudioRoute }) {
  const [view, render] = React.useState(route);
  const [theme, setTheme] = React.useState(currentTheme);
  chooseLanguage(view.english);
  const { area, base, url } = view;
  React.useLayoutEffect(() => {
    const refresh = () => render(route());
    const onPop = () =>
      render((prev) =>
        prev.url.pathname === location.pathname &&
        prev.url.search === location.search
          ? prev
          : route(),
      );
    function navigate(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        !(e.target instanceof Element)
      )
        return;
      const link = e.target.closest<HTMLAnchorElement>("a[href]");
      if (
        !link ||
        link.hasAttribute("download") ||
        link.target ||
        !link.matches(".vb-mast a,.sheet-link,.remix,[data-route]")
      )
        return;
      const next = new URL(link.href);
      if (next.origin !== location.origin || next.pathname.startsWith("/studio/")) return;
      e.preventDefault();
      if (next.href === location.href) return;
      scrolls.set(positionKey(), scrollY);
      if (!link.closest(".vb-mast"))
        scrolls.delete(next.pathname + next.search);
      history.pushState(null, "", next);
      refresh();
    }
    history.scrollRestoration = "manual";
    window.addEventListener("click", navigate);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("click", navigate);
      window.removeEventListener("popstate", onPop);
    };
  }, []);
  React.useLayoutEffect(() => {
    document.documentElement.lang = en ? "en" : "vi";
    document.body.dataset.page = base?.id ?? "";
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", "https://vietblock.io.vn" + url.pathname);
    if (area !== "blocks") {
      document.title =
        (base ? base.name + t(" · Mẫu web React", " · React website template")
          : t("Trang mẫu React", "React templates")) +
        " | VietBlock";
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute(
          "content",
          base?.intro ??
            t(
              "Dùng thử các trang web React, phối lại từng phần và tải mã nguồn.",
              "Try a template and get its React code.",
            ),
        );
    }
    if (!url.hash)
      window.scrollTo({
        top: scrolls.get(positionKey()) ?? 0,
        behavior: "instant",
      });
  }, [view]);
  function language() {
    const u = new URL(location.href);
    u.searchParams.set("lang", en ? "vi" : "en");
    history.replaceState(null, "", u);
    render(route());
  }
  return (
    <>
      <PageNav
        en={en}
        active={area}
        siteTheme={theme}
        onTheme={(next) => {
          setTheme(next);
          try {
            localStorage.setItem("vietblocks-site-theme", next);
          } catch {}
        }}
        onLanguage={language}
        build={area === "build" ? location.href : undefined}
      />
      <div className="vb-route" key={area + (base?.id || "")}>
        <React.Suspense
          fallback={
            <div className="vb-wait" role="status">
              {t("Đang mở…", "Loading…")}
            </div>
          }
        >
          {base ? (
            <Studio
              key={url.pathname + url.search}
              base={base}
              editing={area === "build"}
              query={url.searchParams}
            />
          ) : area === "blocks" ? (
            <Catalog locale={en ? "en" : "vi"} siteTheme={theme} />
          ) : (
            <Gallery />
          )}
        </React.Suspense>
      </div>
    </>
  );
}
export function mount(Studio: StudioRoute) {
  createRoot(document.getElementById("root")!).render(
    <Shell Studio={Studio} />,
  );
}
