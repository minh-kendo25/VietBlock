import React, { useEffect, useRef, useState } from "react";
import { normalize } from "../blocks/shared";
import { blockGroups, groupFor, kind } from "./kinds.mjs";
import { layout, place, compact, span, resizeTile, gaps } from "./grid.mjs";

import { Page, type Template, type Renderers } from "./page";
import { Stage } from "./stage";
import type { Mix } from "./studio";
import { en, t, type Meta } from "./preferences";
import { Thumb, pieceName } from "./parts";
import { Glyph } from "./navigation";

type Props = {
  page: Template;
  meta: Meta;
  sections: Renderers;
  labels: Record<string, string>;
  allowed: string[];
  frame: React.RefObject<HTMLDivElement | null>;
  update: (mix: Partial<Mix>) => void;
  undo: () => void;
  redo: () => void;
  inspect: (id: string) => void;
  reset: () => void;
  styleBox: () => void;
  write: (id: string) => void;
  startAdding: () => void;
  stopAdding: () => void;
  placed: (id: string) => void;
};
type Drag = { id: string; x: number; y: number; at: number };
type Tile = { id: string; at: number; size: number };
const savedKey = "vietblocks-saved-v3";
export function Builder({
  page,
  labels,
  meta,
  sections,
  allowed,
  frame,
  update,
  undo,
  redo,
  inspect,
  reset,
  styleBox,
  write,
  startAdding,
  stopAdding,
  placed,
}: Props) {
  const [focusId, focusBlock] = useState("");
  const [filter, setFilter] = useState("all"),
    [purpose, setPurpose] = useState("all"),
    [term, search] = useState(""),
    [selected, select] = useState("");
  const [hover, point] = useState<number | null>(null),
    [drag, setDrag] = useState<Drag | null>(null);
  const [hint, say] = useState("");
  const [small, shrink] = useState(true);
  const [target, aim] = useState<number | "auto" | null>(null);
  const tray = useRef<HTMLDivElement>(null);
  const adding = target !== null;
  function addAt(cell: number | "auto") {
    select("");
    say("");
    search("");
    pick("all");
    aim(cell);
    startAdding();
    tray.current?.scrollTo(0, 0);
    if (cell !== "auto")
      requestAnimationFrame(() => {
        frame.current
          ?.querySelector<HTMLElement>('.empty-slot[data-slot="' + cell + '"]')
          ?.scrollIntoView({ block: "nearest" });
      });
  }
  function cancelPick() {
    select("");
    point(null);
    say("");
    if (adding) {
      aim(null);
      stopAdding();
      pick("all");
      search("");
    }
  }
  const cancel = useRef(() => {}),
    suppress = useRef(false);
  const tiles: Tile[] = layout(page.sections, page.cells, page.wide);
  const free: number[] = gaps(tiles);
  const numberOf = (id: string) =>
    String(1 + tiles.findIndex((t) => t.id === id)).padStart(2, "0");
  const description = (id: string) =>
    id === "shop"
      ? t(
          "Chọn sản phẩm, đặt hàng và theo dõi đơn mẫu.",
          "Choose products, check out and track a sample order.",
        )
      : meta[id]?.description?.[en ? "en" : "vi"];
  const halfOnly = typeof target === "number" && !free.includes(target ^ 1);
  const lastRow = tiles.length
    ? Math.max(...tiles.map((tile) => tile.at >> 1)) + 1
    : 0;
  const widthOf = (id: string) =>
    tiles.find((tile) => tile.id === id)?.size ?? span(id);
  const names = (id: string) =>
    page.wording?.labels?.[id] ?? pieceName(id, meta);
  const saved: string[] =
    filter !== "saved"
      ? []
      : (() => {
          try {
            return JSON.parse(localStorage.getItem(savedKey) || "[]").map(
              (s: string) => s.split("--")[0],
            );
          } catch {
            return [];
          }
        })();
  function pick(id: string) {
    setFilter(id);
    setPurpose("all");
  }
  const options = blockGroups.filter((g) => g.family === filter);
  const list = adding
    ? allowed.filter((id) => {
        if (adding && page.sections.includes(id)) return false;
        if (halfOnly && span(id) === 2) return false;
        const q = normalize(term.trim());
        const g = groupFor(id);
        if (
          q &&
          !normalize(
            [id, names(id), meta[id]?.vi, meta[id]?.en, g?.vi, g?.en].join(" "),
          ).includes(q)
        )
          return false;
        if (filter === "all") return true;
        if (filter === "saved") return saved.includes(id);
        return kind(id) === filter && (purpose === "all" || g?.id === purpose);
      })
    : [];
  const chosen = drag?.id || selected;
  const active = drag?.at ?? hover;
  const selectedSize = widthOf(chosen);

  function moveTo(id: string) {
    focusBlock(id);
    requestAnimationFrame(() => {
      const box = frame.current;
      const item = box?.querySelector<HTMLElement>("#" + id);
      if (item && box)
        box.scrollTo({
          top:
            box.scrollTop +
            item.getBoundingClientRect().top -
            box.getBoundingClientRect().top -
            12,
          behavior: "instant",
        });
    });
  }
  function put(next: Tile[]) {
    update({
      sections: next.map((x) => x.id),
      cells: next.map((x) => x.at),
      wide: next
        .filter((x) => x.size === 2 && span(x.id) === 1)
        .map((x) => x.id),
    });
    cancelPick();
  }
  function drop(id: string, cell: number) {
    if (cell < 0 || !id) return;
    if (tiles.some((tile) => tile.id === id && tile.at === cell)) {
      select("");
      return;
    }
    const next = place(tiles, id, cell);
    put(next);
    placed(id);
    say(names(id) + " · " + t("Đã đặt", "Placed"));
    moveTo(id);
  }
  function choose(id: string) {
    if (suppress.current) return;
    if (target !== null) {
      const at =
        target === "auto"
          ? free.find(
              (cell) =>
                span(id) === 1 || (cell % 2 === 0 && free.includes(cell + 1)),
            )
          : target;
      if (at != null) drop(id, at);
      return;
    }
    select(selected === id ? "" : id);
    say("");
    if (page.sections.includes(id) && selected !== id) moveTo(id);
  }
  function remove(id: string) {
    put(compact(tiles.filter((tile) => tile.id !== id)));
    say(names(id) + " · " + t("Đã bỏ", "Removed"));
  }
  function start(e: React.PointerEvent<HTMLElement>, id: string) {
    if (!e.isPrimary || e.button !== 0) return;
    cancel.current();
    suppress.current = false;
    const el = e.currentTarget,
      originX = e.clientX,
      originY = e.clientY;
    let x = originX,
      y = originY,
      started = false,
      at = -1,
      raf = 0;
    function target() {
      const node = document
        .elementFromPoint(x, y)
        ?.closest<HTMLElement>("[data-slot]");
      const cell =
        node && frame.current?.contains(node) ? Number(node.dataset.slot) : -1;
      if (cell !== at || started) {
        at = cell;
        setDrag({ id, x, y, at });
      }
    }
    function scroll() {
      const box = frame.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      if (
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top - 24 &&
        y <= rect.bottom + 24
      ) {
        const dy = y > rect.bottom - 68 ? 14 : y < rect.top + 64 ? -14 : 0;
        if (dy) {
          box.scrollTop += dy;
          target();
        }
      }
      raf = requestAnimationFrame(scroll);
    }
    function move(evt: PointerEvent) {
      if (evt.pointerId !== e.pointerId) return;
      x = evt.clientX;
      y = evt.clientY;
      if (!started) {
        if (Math.hypot(x - originX, y - originY) < 7) return;
        started = true;
        suppress.current = true;
        el.setPointerCapture(evt.pointerId);
        select("");
        say("");
        raf = requestAnimationFrame(scroll);
      }
      evt.preventDefault();
      target();
    }
    function finish(evt: PointerEvent) {
      if (evt.pointerId !== e.pointerId) return;
      if (started) {
        x = evt.clientX;
        y = evt.clientY;
        target();
        if (at !== -1) drop(id, at);
      }
      stop();
    }
    function key(evt: KeyboardEvent) {
      if (evt.key === "Escape") stop();
    }
    function stop() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", stop);
      window.removeEventListener("blur", stop);
      window.removeEventListener("keydown", key);
      cancelAnimationFrame(raf);
      setDrag(null);
      point(null);
      cancel.current = () => {};
      if (started) setTimeout(() => (suppress.current = false), 0);
    }
    cancel.current = stop;
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", stop);
    window.addEventListener("blur", stop);
    window.addEventListener("keydown", key);
  }
  useEffect(() => () => cancel.current(), []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        document.querySelector("dialog[open]") ||
        (e.target as HTMLElement).matches("input,select,textarea")
      )
        return;
      if (e.key === "Escape") {
        cancelPick();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function hit(cell: number) {
    if (!chosen || active == null || active < 0) return false;
    return selectedSize === 2 ? cell >> 1 === active >> 1 : cell === active;
  }
  useEffect(() => {
    select("");
    if (adding) cancelPick();
  }, [page.sections]);
  const prompts = chosen
    ? names(chosen) +
      " · " +
      selectedSize +
      t(
        " ô · Chọn vị trí",
        selectedSize === 1 ? " cell · Pick a slot" : " cells · Pick a slot",
      )
    : adding
      ? target === "auto"
        ? t(
            "Chọn một block để thêm vào trang",
            "Pick a block to add to the page",
          )
        : halfOnly
          ? t(
              "Chọn một block vừa ô đã đánh dấu.",
              "Choose a block that fits the highlighted slot.",
            )
          : t(
              "Chọn block để đặt vào ô đã đánh dấu.",
              "Choose a block for the highlighted slot.",
            )
      : hint ||
        (tiles.length
          ? t(
              "Kéo từ số thứ tự để đổi vị trí.",
              "Drag a numbered handle to reorder.",
            )
          : t(
              "Nhấn + để thêm block đầu tiên.",
              "Use + to add your first block.",
            ));
  const editor = {
    tile: (id: string, cell: number) => (
      <div
        className="edit-mask"
        onPointerEnter={() => point(cell)}
        onPointerLeave={() => point(null)}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget && e.pointerType === "mouse")
            start(e, id);
        }}
        data-hit={hit(cell)}
        data-picked={id === chosen}
        onClick={(e) => {
          if (e.target === e.currentTarget && !suppress.current) {
            if (selected) drop(selected, cell);
            else choose(id);
          }
        }}
      >
        <button
          className="grab-piece"
          title={t("Kéo hoặc chọn để đổi vị trí", "Drag or select to move")}
          aria-label={t("Di chuyển ", "Move ") + names(id)}
          onPointerDown={(e) => start(e, id)}
          onClick={() => {
            if (suppress.current) return;
            if (selected && selected !== id) drop(selected, cell);
            else choose(id);
          }}
        >
          <svg
            viewBox="0 0 12 18"
            width="12"
            height="18"
            aria-hidden="true"
            fill="currentColor"
          >
            {[3, 9, 15].flatMap((y) =>
              [3, 9].map((x) => (
                <circle key={x + "-" + y} cx={x} cy={y} r="1.45" />
              )),
            )}
          </svg>
          <i className="block-no">{numberOf(id)}</i>
          <span>{names(id)}</span>
        </button>
        <div className="edit-options">
          {!small && (
            <button
              className="letter"
              aria-label={t("Sửa chữ ", "Edit text ") + names(id)}
              title={t("Sửa chữ", "Edit text")}
              onClick={() => write(id)}
            >
              <Glyph name="edit" />
            </button>
          )}
          {span(id) === 1 && (
            <button
              className="resize-tile"
              onClick={() => {
                put(resizeTile(tiles, id));
                say(
                  names(id) +
                    " · " +
                    (widthOf(id) === 1
                      ? t("Cả hàng", "Full row")
                      : t("Nửa hàng", "Half row")),
                );
                moveTo(id);
              }}
              aria-label={
                names(id) +
                (widthOf(id) === 1
                  ? t(" · Mở rộng cả hàng", " · Expand to full row")
                  : t(" · Thu về nửa hàng", " · Use half row"))
              }
              title={
                widthOf(id) === 1
                  ? t("Mở rộng cả hàng", "Expand to full row")
                  : t("Thu về nửa hàng", "Use half row")
              }
            >
              <Glyph name={widthOf(id) === 1 ? "stretch" : "wide"} />
            </button>
          )}
          <button
            title={t("Xem mã", "View source")}
            onClick={() => inspect(id)}
            aria-label={t("Xem mã ", "Source ") + names(id)}
          >
            <Glyph name="code" />
          </button>
          <button
            title={t("Bỏ khỏi trang", "Remove from page")}
            onClick={() => remove(id)}
            aria-label={t("Bỏ ", "Remove ") + names(id)}
          >
            <Glyph name="trash" />
          </button>
        </div>
      </div>
    ),
    empty: (cell: number, row = false) => (
      <button
        data-hit={hit(cell) || target === cell}
        aria-label={
          row
            ? t("Thêm hàng", "Add row")
            : (chosen
                ? t("Đặt vào ô ", "Place in slot ")
                : t("Thêm block vào ô ", "Add block to slot ")) +
              (cell + 1)
        }
        onPointerEnter={() => point(cell)}
        onPointerLeave={() => point(null)}
        onClick={() => {
          if (suppress.current) return;
          if (selected) drop(selected, cell);
          else if (target === cell) cancelPick();
          else addAt(cell);
        }}
      >
        <Glyph name="plus" />
        {chosen
          ? t("Đặt vào đây", "Place here")
          : target === cell
            ? t("Chọn block trong kho", "Choose from the library")
            : row
              ? t("Thêm hàng", "Add row")
              : t("Thêm block", "Add block")}
      </button>
    ),
  };
  return (
    <div className="workbench" data-drag={!!drag} data-adding={adding}>
      <aside className="piece-tray">
        {adding ? (
          <>
            <div className="library-heading">
              <button
                className="wb-btn"
                onClick={cancelPick}
                aria-label={t("Về mục lục", "Back to outline")}
              >
                <Glyph name="back" />
              </button>
              <strong>{t("Kho block", "Block library")}</strong>
              <small>{list.length}</small>
            </div>
            <div className="tray-search">
              <Glyph name="search" />
              <input
                type="search"
                value={term}
                onChange={(e) => {
                  search(e.target.value);
                  tray.current?.scrollTo(0, 0);
                }}
                placeholder={t(
                  "Tìm trong " + Object.keys(meta).length + " block…",
                  "Search " + Object.keys(meta).length + " blocks…",
                )}
                aria-label={t("Tìm block", "Find a block")}
              />
            </div>
            <div className="tray-tabs">
              {["all", "ui", "assets", "background", "saved"].map((id, i) => (
                <button
                  key={id}
                  aria-label={id === "saved" ? t("Đã lưu", "Saved") : undefined}
                  aria-pressed={filter === id}
                  onClick={() => {
                    tray.current?.scrollTo(0, 0);
                    pick(id);
                    search("");
                  }}
                >
                  {
                    [
                      t("Tất cả", "All"),
                      "UI",
                      t("Tương tác", "Interactive"),
                      t("Cảnh", "Scenes"),
                      <Glyph name="heart" />,
                    ].map((text, j) =>
                      j === 4 ? (
                        <span
                          key="save"
                          aria-label={t("Đã lưu", "Saved")}
                          title={t("Đã lưu", "Saved")}
                        >
                          {text}
                        </span>
                      ) : (
                        text
                      ),
                    )[i]
                  }
                </button>
              ))}
            </div>
            {options.length > 0 && (
              <select
                className="tray-purpose"
                aria-label={t("Theo công dụng", "By purpose")}
                value={purpose}
                onChange={(e) => {
                  setPurpose(e.target.value);
                  tray.current?.scrollTo(0, 0);
                }}
              >
                <option value="all">{t("Tất cả nhóm", "All groups")}</option>
                {options.map((g) => (
                  <option key={g.id} value={g.id}>
                    {t(g.vi, g.en)}
                  </option>
                ))}
              </select>
            )}
            <div className="tray-grid" ref={tray}>
              {list.map((id) => (
                <div key={id} data-block={id} className="tray-card movable">
                  <Thumb sections={sections} page={page} id={id} />

                  <b>
                    <span>{names(id)}</span>
                    <small className="span-tag">
                      {widthOf(id)}{" "}
                      {t("ô", widthOf(id) === 1 ? "cell" : "cells")}
                    </small>
                  </b>
                  <button
                    type="button"
                    className="tray-select"
                    aria-label={names(id)}
                    aria-pressed={selected === id}
                    onPointerDown={(e) => start(e, id)}
                    onClick={() => choose(id)}
                  />
                </div>
              ))}
              {list.length === 0 && (
                <p>{t("Chưa có block phù hợp.", "No matching blocks.")}</p>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              className="outline-cover"
              onClick={styleBox}
              title={t("Sửa chữ trên bìa", "Edit cover text")}
            >
              <Thumb sections={sections} page={page} id="cover" />
              <span>
                <Glyph name="image" />
                {t("Bìa trang", "Page cover")}
                <Glyph name="edit" />
              </span>
            </button>
            <div className="outline-label">
              <Glyph name="layers" />
              {t("Mục lục", "Page outline")}
              <small>{tiles.length}</small>
            </div>
            <div className="outline-list">
              {tiles.map(({ id, size }) => (
                <button
                  key={id}
                  className="outline-link"
                  aria-current={focusId === id ? "location" : undefined}
                  onClick={() => moveTo(id)}
                >
                  <b>{numberOf(id)}</b>
                  <span>{names(id)}</span>
                  <Glyph name={size === 2 ? "wide" : "pages"} />
                </button>
              ))}
            </div>
            <button className="tray-plus" onClick={() => addAt("auto")}>
              <Glyph name="plus" />
              {t("Thêm block", "Add block")}
            </button>
            <div className="tray-foot">
              <button
                className="wb-btn"
                onClick={() => {
                  cancelPick();
                  reset();
                }}
              >
                <Glyph name="reset" />
                {t("Bản gốc", "Restore")}
              </button>
              <button
                className="wb-btn"
                disabled={!tiles.length}
                onClick={() => put([])}
              >
                <Glyph name="trash" />
                {t("Làm trống", "Clear board")}
              </button>
            </div>
          </>
        )}
      </aside>
      <div
        className="board-area"
        data-compact={small}
        data-busy={!!chosen || adding}
        data-placing={!!chosen}
      >
        <div className="board-help">
          <div className="layout-status">
            <strong>
              {small
                ? t("Bố cục trang", "Page layout")
                : t("Toàn trang", "Full page")}
            </strong>
            <span role="status">{prompts}</span>
          </div>
          {chosen || adding ? (
            <button
              className="wb-btn"
              aria-label={t("Hủy chọn", "Cancel selection")}
              onClick={cancelPick}
            >
              <Glyph name="close" />
            </button>
          ) : (
            <div
              className="grid-mode"
              role="group"
              aria-label={t("Chế độ ghép", "Editor view")}
            >
              {[true, false].map((compact) => (
                <button
                  key={String(compact)}
                  className="wb-btn"
                  aria-pressed={small === compact}
                  onClick={() => {
                    shrink(compact);
                    say("");
                    frame.current?.scrollTo(0, 0);
                  }}
                >
                  <Glyph name={compact ? "blocks" : "pages"} />
                  {compact ? t("Bố cục", "Layout") : t("Cả trang", "Page")}
                </button>
              ))}
            </div>
          )}
        </div>
        <Stage frame={frame}>
          {small ? (
            <div
              className="layout-board"
              aria-label={t("Bố cục trang", "Page layout")}
              role="region"
            >
              {tiles.map(({ id, at, size }) => (
                <section
                  className="layout-block"
                  data-located={focusId === id}
                  key={id}
                  id={id}
                  data-slot={at}
                  data-width={size}
                  aria-label={names(id)}
                  style={{
                    order: at,
                    gridColumn: (at % 2) + 1 + " / span " + size,
                    gridRow: (at >> 1) + 1,
                  }}
                >
                  {editor.tile(id, at)}
                  <div className="layout-art" inert>
                    <Thumb sections={sections} id={id} page={page} />
                  </div>
                  <div className="block-info">
                    <h3>{names(id)}</h3>
                    <p>{description(id)}</p>
                    <div className="row-tools">
                      <button
                        className="letter"
                        onClick={() => write(id)}
                        aria-label={t("Sửa chữ ", "Edit text ") + names(id)}
                      >
                        <Glyph name="edit" />
                        {t("Sửa chữ", "Edit text")}
                      </button>
                      <button
                        className="try-block"
                        aria-label={t("Thử ", "Try ") + names(id)}
                        onClick={() => inspect(id)}
                      >
                        <Glyph name="eye" />
                        {t("Thử block", "Try block")}
                      </button>
                    </div>
                  </div>
                </section>
              ))}
              {free
                .filter((cell) => !!chosen || cell <= lastRow * 2)
                .map((cell) => (
                  <div
                    key={cell}
                    className="empty-slot"
                    data-tail={!chosen && cell >> 1 === lastRow}
                    data-slot={cell}
                    style={{
                      order: cell,
                      gridColumn:
                        !chosen && cell === lastRow * 2
                          ? "1 / -1"
                          : (cell % 2) + 1,
                      gridRow: (cell >> 1) + 1,
                    }}
                  >
                    {editor.empty(cell, !chosen && cell === lastRow * 2)}
                  </div>
                ))}
            </div>
          ) : (
            <Page
              page={page}
              sections={sections}
              labels={labels}
              art="./cover.svg"
              editor={editor}
            />
          )}
        </Stage>
      </div>
      {drag && (
        <div className="drag-card" style={{ left: drag.x, top: drag.y }}>
          <Thumb sections={sections} page={page} id={drag.id} />
          {names(drag.id)}
        </div>
      )}
    </div>
  );
}
