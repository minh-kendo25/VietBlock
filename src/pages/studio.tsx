import { Writing } from "./writing";
import { Walkthrough } from "./walkthrough";
import type { Wording } from "./wording";
import { Stage } from "./stage";
import React, { useState, useRef } from "react";
import { Page, type Renderers, type Template } from "./page";
import { pages } from "./pages.mjs";
import { orderFlow, readSections } from "./recipe.mjs";
import { layout } from "./grid.mjs";
import { Builder } from "./builder";
import { Glyph } from "./navigation";
import { Constellation, Detail, ExportBox, Modal, pieceName } from "./parts";
import { type Meta, en, t, themes, layouts } from "./preferences";
const sectionNames: Record<string, string> = {
  "lantern-river": "Thả đèn",
  "print-layers": "In thử",
  "tide-chart": "Đường triều",
  "brew-dial": "Cân pha",
  "race-pace": "Nhịp chạy",
  "wave-tuner": "Dạng sóng",
  "seat-map": "Chọn ghế",
  "race-bib": "Số đeo",
  "festival-timetable": "Lịch diễn",
  "step-sequencer": "Phòng thu",
  "newsletter-form": "Nhận tin",
  "faq-accordion": "Hỏi đáp",
  "aperture-camera": "Trải nghiệm 3D",
  "terrain-postcards": "Điểm đến",
  "contact-form": "Liên hệ",
  "bento-portfolio": "Dự án",
  "learning-roadmap": "Lộ trình",
  "climate-observatory": "Thực hành",
  "dong-son-orbit": "Chim Lạc",
  "dong-son-drum": "Trống đồng",
  "star-atlas": "Bản đồ sao",
  "vinyl-deck": "Nghe thử",
  "pricing-table": "Bảng giá",
  "kanban-board": "Bảng công việc",
};
export type Mix = Pick<
  Template,
  "sections" | "theme" | "layout" | "cells" | "wide" | "wording"
>;
export function Studio({
  base,
  meta,
  sections,
  editing,
  query,
}: {
  base: Template;
  meta: Meta;
  sections: Renderers;
  editing: boolean;
  query: URLSearchParams;
}) {
  const gallery = new URLSearchParams();
  for (const param of ["group", "q", "view", "lang"]) {
    const value = query.get(param);
    if (value) gallery.set(param, value);
  }
  const back = "/pages/?" + gallery;
  const allowed = Object.keys(sections).filter(
    (id) => id !== "shop" || !!base.products,
  );
  const [writing, editText] = useState("");
  const [step, guide] = useState(0);
  const [guidedBlock, guideBlock] = useState("");
  function write(id: string) {
    editText(id);
    guide(step === 3 ? 4 : 0);
  }
  function done() {
    editText("");
    guide(step === 4 ? 5 : 0);
  }
  const [round, restart] = useState(0);
  const [storageError, warn] = useState(false);
  const draftId = useRef(query.get("draft")?.match(/^[a-z0-9-]{1,64}$/i)?.[0]);
  const draftKey = () => "vietblock:copy:" + base.id + ":" + draftId.current;
  const [mix, setMix] = useState<Mix>(() => {
    const ids: string[] =
      query.get("blocks") === "-"
        ? []
        : readSections(query.get("blocks"), base.sections, allowed);
    const selectedWide =
      query.has("blocks") || query.has("wide")
        ? query.get("wide")?.split(",")
        : base.wide;
    const wide = ids.filter((id) => selectedWide?.includes(id));
    const cells = layout(ids, query.get("cells")?.split(","), wide).map(
      (x) => x.at,
    );
    let wording: Wording | undefined;
    if (editing && draftId.current) {
      try {
        wording =
          JSON.parse(localStorage.getItem(draftKey()) || "null") ?? undefined;
      } catch {}
    }
    return {
      wording,
      sections: ids,
      wide,
      cells: editing || query.has("cells") ? cells : undefined,
      layout: layouts.find((x) => x === query.get("layout")) ?? base.layout,
      theme: themes.find((x) => x === query.get("theme")) ?? base.theme,
    };
  });
  const [historyList, setHistory] = useState<Mix[]>([]),
    [future, setFuture] = useState<Mix[]>([]);
  const [dialog, show] = useState(""),
    [part, inspect] = useState("");
  const [full, toggle] = useState(
    Boolean(location.hash && mix.sections.includes(location.hash.slice(1))) ||
      query.has("preview"),
  );
  const [mobile, phone] = useState(
    () => matchMedia("(max-width: 800px)").matches,
  );
  React.useEffect(() => {
    const narrow = matchMedia("(max-width: 800px)");
    const follow = () => phone(narrow.matches);
    narrow.addEventListener("change", follow);
    return () => narrow.removeEventListener("change", follow);
  }, []);
  const snapshot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const original = {
    ...base,
    ...mix,
    action: (
      base.actionTarget
        ? mix.sections.includes(base.actionTarget)
        : mix.sections[0] === base.sections[0]
    )
      ? base.action
      : "Khám phá",
  };
  const page = { ...original, ...mix.wording?.cover };
  const standardLabels = Object.fromEntries(
    mix.sections.map((id) => [
      id,
      id === "feature-grid" && base.id === "bep"
        ? "Thực đơn"
        : id === "booking-form"
          ? base.id === "bep"
            ? "Đặt bàn"
            : "Đặt lịch"
          : (sectionNames[id] ??
            (id === "shop"
              ? "Cửa hàng"
              : id.startsWith("lab-")
                ? meta[id].vi.split(" · ")[0]
                : meta[id].vi)),
    ]),
  );
  const labels = Object.fromEntries(
    mix.sections.map((id) => [
      id,
      mix.wording?.labels?.[id] ?? standardLabels[id],
    ]),
  );
  function update(next: Partial<Mix>) {
    setHistory((v) => [...v.slice(-29), mix]);
    setFuture([]);
    const merged = { ...mix, ...next };
    if (next.sections && mix.wording && !("wording" in next)) {
      // Do not include text from removed blocks in a later export.
      const active = new Set(["cover", "@footer", ...next.sections]);
      const { labels, text } = mix.wording;
      merged.wording = {
        ...mix.wording,
        labels: Object.fromEntries(
          Object.entries(labels ?? {}).filter(([id]) => active.has(id)),
        ),
        text: Object.fromEntries(
          Object.entries(text ?? {}).filter(([id]) => active.has(id)),
        ),
      };
    }
    setMix(merged);
  }
  function undo() {
    if (!historyList.length) return;
    setFuture([mix, ...future]);
    setMix(historyList.at(-1)!);
    setHistory(historyList.slice(0, -1));
  }
  function redo() {
    if (!future.length) return;
    setHistory([...historyList, mix]);
    setMix(future[0]);
    setFuture(future.slice(1));
  }
  // Keep a recoverable draft while a text field is still active. Only a
  // committed edit enters the undo stack.
  function persist(wording: Mix["wording"]) {
    if (!editing) return;
    const url = new URL(location.href);
    if (wording) {
      draftId.current ??=
        Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
      try {
        localStorage.setItem(draftKey(), JSON.stringify(wording));
        url.searchParams.set("draft", draftId.current);
        warn(false);
      } catch {
        warn(true);
      }
    } else {
      url.searchParams.delete("draft");
      if (draftId.current)
        try {
          localStorage.removeItem(draftKey());
        } catch {}
      warn(false);
    }
    url.searchParams.set("blocks", mix.sections.join(",") || "-");
    url.searchParams.set("cells", mix.cells?.join(",") ?? "");
    if (mix.wide?.length) url.searchParams.set("wide", mix.wide.join(","));
    else url.searchParams.delete("wide");
    url.searchParams.set("theme", mix.theme);
    url.searchParams.set("layout", mix.layout);
    url.hash = "";
    if (url.href !== location.href)
      history.replaceState(history.state, "", url);
    try {
      const link = url.pathname + url.search;
      if (sessionStorage.getItem("vietblock:builder") !== link)
        sessionStorage.setItem("vietblock:builder", link);
    } catch {}
    const active = document.querySelector<HTMLAnchorElement>(
      '.vb-areas a[aria-current="page"]',
    );
    if (active && active.href !== url.href) active.href = url.href;
  }
  React.useLayoutEffect(() => {
    persist(mix.wording);
  }, [mix, editing]);
  const editLink = new URL(location.href);
  editLink.hash = "";
  editLink.searchParams.delete("preview");
  editLink.searchParams.set("edit", "1");
  const edit = (
    <a className="wb-btn hot edit-page" data-route href={editLink.href}>
      <Glyph name="edit" />
      {t("Chỉnh sửa", "Customize")}
    </a>
  );
  const expand = () => {
    if (full && (location.hash || query.has("preview"))) {
      const url = new URL(location.href);
      url.hash = "";
      url.searchParams.delete("preview");
      history.replaceState(null, "", url);
    }
    toggle(!full);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const overview = (
    <Page page={page} labels={labels} sections={sections} art="./cover.svg" />
  );
  const sizing = (
    <div className="wb-actions">
      <button
        className="wb-btn"
        aria-pressed={!mobile}
        aria-label={t("Máy tính", "Desktop")}
        onClick={() => phone(false)}
      >
        <Glyph name="monitor" />
        <span>{t("Máy tính", "Desktop")}</span>
      </button>
      <button
        className="wb-btn"
        aria-pressed={mobile}
        aria-label={t("Điện thoại", "Phone")}
        onClick={() => phone(true)}
      >
        <Glyph name="phone" />
        <span>{t("Điện thoại", "Phone")}</span>
      </button>
    </div>
  );
  const exporter = (
    <button
      className={"wb-btn wb-export" + (editing ? " hot" : "")}
      onClick={() => {
        guide(0);
        show("export");
      }}
    >
      <Glyph name="down" />
      {t("Xuất", "Export")}
    </button>
  );
  const reset = () =>
    update({
      wording: undefined,
      theme: base.theme,
      layout: base.layout,
      sections: base.sections,
      wide: base.wide ?? [],
      cells: layout(base.sections, [], base.wide).map((x) => x.at),
    });
  return (
    <div
      className="wb-studio"
      data-writing={!!writing && !full}
      data-editing={editing && !full}
      onClick={(event) => {
        // Native hash navigation fires popstate against a URL that now
        // contains the draft. Keep sample navigation inside this workspace.
        if (
          !editing ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.shiftKey ||
          !(event.target instanceof Element)
        )
          return;
        const link = event.target.closest<HTMLAnchorElement>(
          'main.sample a[href^="#"]',
        );
        if (!link || link.target || !link.hash) return;
        const sample = link.closest("main.sample")!;
        const id = link.hash.slice(1);
        const dest =
          id === sample.id
            ? sample
            : sample.querySelector("#" + CSS.escape(id));
        if (!dest) return;
        event.preventDefault();
        dest.scrollIntoView({ block: "start" });
      }}
    >
      <div className="wb-toolbar">
        <div className="wb-actions">
          {full ? (
            <button
              className="wb-btn"
              onClick={() => {
                guide(0);
                expand();
              }}
            >
              <Glyph name="back" />
              {writing
                ? t("Sửa chữ", "Edit text")
                : editing
                  ? t("Bàn ghép", "Builder")
                  : t("Mảnh ghép", "Pieces")}
            </button>
          ) : writing ? null : editing ? (
            <button
              className="wb-btn wb-base"
              aria-label={
                t("Đổi trang mẫu", "Change template") + " · " + page.name
              }
              title={t("Đổi trang mẫu", "Change template")}
              onClick={() => show("templates")}
            >
              <Glyph name="pages" />
              <b>{page.name}</b>
              <Glyph name="chevron" />
            </button>
          ) : (
            <>
              <a data-route className="wb-btn" href={back}>
                <Glyph name="back" />
                {t("Trang mẫu", "Pages")}
              </a>
              <strong className="studio-name">{page.name}</strong>
            </>
          )}
          {editing && !full && (
            <>
              <button
                className="wb-btn wb-undo"
                title={t("Hoàn tác", "Undo")}
                aria-label={t("Hoàn tác", "Undo")}
                disabled={!historyList.length}
                onClick={undo}
              >
                <Glyph name="undo" />
              </button>
              <button
                className="wb-btn again"
                title={t("Làm lại", "Redo")}
                aria-label={t("Làm lại", "Redo")}
                disabled={!future.length}
                onClick={redo}
              >
                <Glyph name="undo" />
              </button>
              {!writing && (
                <button
                  className="wb-btn wb-style"
                  title={t("Kiểu và bố cục", "Styles and layout")}
                  onClick={() => show("style")}
                  aria-label={t("Kiểu và bố cục", "Styles and layout")}
                >
                  <Glyph name="filters" />
                  <span>{t("Đổi kiểu", "Style")}</span>
                </button>
              )}
              <button
                className="wb-btn wb-write"
                aria-pressed={!!writing}
                onClick={() =>
                  writing ? done() : write(step === 3 ? guidedBlock : "cover")
                }
                aria-label={
                  writing ? t("Xong", "Done") : t("Sửa chữ", "Edit text")
                }
                title={writing ? t("Xong", "Done") : t("Sửa chữ", "Edit text")}
              >
                <Glyph name={writing ? "check" : "edit"} />
                <span>
                  {writing ? t("Xong", "Done") : t("Sửa chữ", "Edit text")}
                </span>
              </button>
            </>
          )}
        </div>
        <div className="wb-actions">
          {!full && editing && (
            <>
              {!writing && (
                <button
                  className="wb-btn wb-guide"
                  title={t("Hướng dẫn", "Guide")}
                  aria-label={t("Hướng dẫn", "Guide")}
                  aria-pressed={!!step}
                  onClick={() => {
                    if (step) guide(0);
                    else {
                      restart((n) => n + 1);
                      guide(1);
                    }
                  }}
                >
                  <Glyph name="help" />
                  <span>{t("Hướng dẫn", "Guide")}</span>
                </button>
              )}
              <button
                className="wb-btn wb-preview"
                title={t("Xem thử", "Preview")}
                aria-label={t("Xem thử", "Preview")}
                onClick={() => {
                  guide(step === 5 ? 6 : 0);
                  expand();
                }}
              >
                <Glyph name="eye" />
                <span>{t("Xem thử", "Preview")}</span>
              </button>
            </>
          )}
          {exporter}
          {!editing && edit}
        </div>
      </div>
      {full ? (
        <div ref={frame}>{overview}</div>
      ) : writing ? (
        <Writing
          id={writing}
          page={page}
          base={original}
          guided={step === 4}
          labels={standardLabels}
          undo={undo}
          redo={redo}
          done={done}
          persist={persist}
          save={(wording) => update({ wording })}
        >
          {overview}
        </Writing>
      ) : editing ? (
        <Builder
          key={round}
          write={write}
          startAdding={() => {
            if (step === 1) guide(2);
          }}
          stopAdding={() => {
            if (step === 2) guide(0);
          }}
          placed={(id) => {
            if (step === 1 || step === 2) {
              guideBlock(id);
              guide(3);
            }
          }}
          {...{
            page,
            sections,
            meta,
            labels,
            allowed,
            frame,
            update,
            undo,
            redo,
            inspect,
          }}
          styleBox={() => write("cover")}
          reset={reset}
        />
      ) : (
        <div className="inspector">
          <div className="preview-shell">
            <div className="browser-row">
              <span className="preview-tag">
                <i />
                {t("Xem thử", "Live preview")}
              </span>
              {sizing}
              <button
                className="wb-btn expand-btn"
                onClick={expand}
                aria-label={t("Toàn màn hình", "Full preview")}
              >
                <Glyph name="expand" />
              </button>
            </div>
            <Stage frame={frame} mobile={mobile}>
              {overview}
            </Stage>
          </div>
          <Constellation
            sections={sections}
            page={page}
            meta={meta}
            inspect={inspect}
          />
        </div>
      )}
      {storageError && (
        <div className="write-warning" role="alert">
          {t(
            "Không thể lưu chữ trên máy. Hãy xuất trang trước khi tải lại.",
            "Browser storage unavailable. Export before reloading.",
          )}
        </div>
      )}
      {!!step && !dialog && !part && !writing && (
        <Walkthrough step={step} close={() => guide(0)} />
      )}
      {part === "shop" ? (
        <Modal
          title={t("Các bước mua hàng", "Shopping flow")}
          close={() => inspect("")}
        >
          <p>
            {t(
              "Ba bước đi cùng nhau để giữ thông tin đơn hàng. Chọn một bước để lấy mã riêng.",
              "These steps share order data. Choose a step for its code.",
            )}
          </p>
          <div className="wb-actions">
            {orderFlow.map((id) => (
              <button className="wb-btn" key={id} onClick={() => inspect(id)}>
                {pieceName(id, meta)}
                <Glyph name="code" />
              </button>
            ))}
          </div>
        </Modal>
      ) : (
        part && (
          <Detail
            sections={sections}
            id={part}
            page={page}
            meta={meta}
            close={() => inspect("")}
          />
        )
      )}
      {dialog === "export" && editing && !full && (
        <div
          aria-hidden
          inert
          ref={snapshot}
          style={{
            position: "fixed",
            width: 1080,
            left: 0,
            top: 0,
            opacity: 0,
            pointerEvents: "none",
            zIndex: -1,
          }}
        >
          {overview}
        </div>
      )}
      {dialog === "export" && (
        <ExportBox
          page={page}
          labels={labels}
          meta={meta}
          close={() => show("")}
          preview={() =>
            (snapshot.current ?? frame.current!).querySelector<HTMLElement>(
              ".sample",
            )!
          }
        />
      )}
      {dialog === "templates" && (
        <Modal
          title={t("Chọn trang gốc", "Choose a template")}
          close={() => show("")}
        >
          <div className="wb-templates">
            {pages.map((p) => (
              <a
                data-route
                key={p.id}
                href={"/pages/" + p.id + "/?edit=1&lang=" + (en ? "en" : "vi")}
                style={{ background: p.palette[0], color: p.palette[1] }}
              >
                {p.name}
                <img src={"/pages/" + p.id + "/cover.svg"} alt="" />
              </a>
            ))}
          </div>
        </Modal>
      )}
      {dialog === "style" && (
        <Modal
          title={t("Kiểu và bố cục", "Styles and layout")}
          close={() => show("")}
        >
          <p>{t("Phong cách block", "Block style")}</p>
          <div className="wb-actions">
            {themes.map((theme) => (
              <button
                className="wb-btn"
                key={theme}
                onClick={() => update({ theme })}
                aria-pressed={theme === page.theme}
              >
                {theme}
              </button>
            ))}
          </div>
          <p>{t("Bố cục bìa", "Cover layout")}</p>
          <div className="wb-actions">
            {[base.layout, ...layouts.filter((l) => l !== base.layout)].map(
              (layout, i) => (
                <button
                  key={layout}
                  className="wb-btn"
                  aria-pressed={page.layout === layout}
                  onClick={() => update({ layout })}
                >
                  {!i
                    ? t("Gốc", "Original")
                    : en
                      ? layout
                      : (
                          {
                            left: "Trái",
                            center: "Giữa",
                            wide: "Rộng",
                          } as Record<string, string>
                        )[layout]}
                </button>
              ),
            )}
          </div>
          <div className="wb-actions mobile-reset">
            <button
              className="wb-btn"
              onClick={() => {
                reset();
                show("");
              }}
            >
              {t("Bản gốc", "Restore")}
            </button>
            <button
              className="wb-btn"
              onClick={() => {
                update({ sections: [], cells: [], wide: [] });
                show("");
              }}
            >
              {t("Làm trống", "Clear board")}
            </button>
          </div>
          <div className="wb-actions style-bottom">
            <button
              className="wb-btn"
              onClick={() => {
                show("");
                inspect("cover");
              }}
            >
              {t("Mã bìa", "Cover code")}
            </button>
            <button className="wb-btn hot" onClick={() => show("")}>
              {t("Xong", "Done")}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
