import React, { useLayoutEffect, useRef, useState } from "react";
import { DraftLines, DraftEntry } from "./drafting";
import { Glyph } from "./navigation";
import { t } from "./preferences";
import type { Template } from "./page";
import { editableText, sourceOf, type Wording } from "./wording";

type CoverKey = keyof NonNullable<Wording["cover"]>;
type Target = { node: Text; value: string; whole?: HTMLElement } & (
  | { kind: "cover"; key: CoverKey }
  | { kind: "label"; key: string }
  | { kind: "block"; key: string; source: string }
);

function locate(node: Text, page: Template): Target | undefined {
  const parent = node.parentElement!;
  const value = node.data.trim();
  const section = parent.closest(".sample-section");
  if (section?.id)
    return {
      node,
      value,
      kind: "block",
      key: section.id,
      source: sourceOf(node),
    };
  if (
    parent.closest(".sample-top strong,.edition-foot strong") &&
    value === page.name
  )
    return { node, value, kind: "cover", key: "name" };
  const href = parent
    .closest("#sample-nav a,.edition-foot a")
    ?.getAttribute("href")
    ?.slice(1);
  if (href && page.sections.includes(href))
    return { node, value, kind: "label", key: href };
  if (parent.closest(".edition-foot > a"))
    return {
      node,
      value,
      kind: "block",
      key: "@footer",
      source: sourceOf(node),
    };
  if (!parent.closest(".cover,.vb-front")) return;
  const heading = parent.closest<HTMLElement>("h1");
  if (
    heading &&
    heading.textContent?.replace(/\s/g, "") === page.title.replace(/\s/g, "")
  )
    return {
      node,
      whole: heading,
      value: page.title,
      kind: "cover",
      key: "title",
    };
  for (const key of ["intro", "action", "edition", "title"] as const) {
    if (value === page[key]) return { node, value, kind: "cover", key };
  }
  return { node, value, kind: "block", key: "cover", source: sourceOf(node) };
}

function revised(
  page: Template,
  base: Template,
  labels: Record<string, string>,
  target: Target,
  value: string,
) {
  const copy = { ...page.wording };
  if (target.kind === "cover") {
    const cover = { ...copy.cover };
    if (value === base[target.key]) delete cover[target.key];
    else cover[target.key] = value;
    copy.cover = cover;
  } else if (target.kind === "label") {
    const links = { ...copy.labels };
    if (value === labels[target.key]) delete links[target.key];
    else links[target.key] = value;
    copy.labels = links;
  } else {
    const text = { ...copy.text },
      pairs = new Map(text[target.key]);
    if (value === target.source) pairs.delete(target.source);
    else pairs.set(target.source, value);
    if (pairs.size) text[target.key] = [...pairs];
    else delete text[target.key];
    copy.text = text;
  }
  return Object.values(copy).some((group) => group && Object.keys(group).length)
    ? copy
    : undefined;
}

function bounds(node: Node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  return range;
}
function atPoint(el: Element, x: number, y: number, page: Template) {
  if (
    el.matches(
      "main,section,footer,header,nav,form,.vb-theme,.vb-root,svg,path",
    )
  )
    return;
  // Avoid scanning entire layout containers on every pointer move.
  const group = el.matches("button,a,h1,h2,h3,p,label");
  if (
    !group &&
    el.children.length &&
    !Array.from(el.childNodes).some(
      (n) => n.nodeType === 3 && n.textContent?.trim(),
    )
  )
    return;
  const nodes = editableText(el);
  for (const node of nodes) {
    const hit = Array.from(bounds(node).getClientRects()).some(
      (r) =>
        x >= r.left - 3 &&
        x <= r.right + 3 &&
        y >= r.top - 3 &&
        y <= r.bottom + 3,
    );
    if (hit) return locate(node, page);
  }
  if (
    (nodes.length === 1 && (group || !el.children.length)) ||
    el.matches("h1,button,a")
  )
    return nodes[0] && locate(nodes[0], page);
}

type Props = {
  id: string;
  page: Template;
  base: Template;
  labels: Record<string, string>;
  children: React.ReactNode;
  guided: boolean;
  persist: (copy: Wording | undefined) => void;
  save: (copy: Wording | undefined) => void;
  undo: () => void;
  redo: () => void;
  done: () => void;
};
export function Writing(props: Props) {
  const root = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const dimensions = useRef<HTMLSpanElement>(null);
  const [live, interact] = useState(false);
  const [typing, type] = useState(false);
  const [index, select] = useState(0);
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });
  const { page, id, guided } = props;
  const areas = () =>
    Array.from(
      root.current!.querySelectorAll<HTMLElement>(
        "main.sample > .cover,main.sample > .vb-front,.sample-section,footer.edition-foot",
      ),
    );
  function jump(i: number) {
    const list = areas();
    if (!list[i]) return;
    list[i].scrollIntoView({
      block: i === 0 ? "end" : "center",
      behavior: "instant",
    });
    if (!i) root.current!.scrollTop = 0;
    select(i);
  }
  useLayoutEffect(() => {
    const view = root.current!;
    const list = areas();
    const first = list.findIndex((el) => el.id === id);
    if (first > 0) jump(first);
    view.focus({ preventScroll: true });
    let frame = 0;
    function track() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const mid = view.getBoundingClientRect().top + view.clientHeight * 0.46;
        let best = 0;
        for (const [i, el] of list.entries())
          if (el.getBoundingClientRect().top <= mid) best = i;
        if (view.scrollTop + view.clientHeight >= view.scrollHeight - 4)
          best = list.length - 1;
        select(best);
      });
    }
    view.addEventListener("scroll", track);
    return () => {
      view.removeEventListener("scroll", track);
      cancelAnimationFrame(frame);
    };
  }, [id]);
  useLayoutEffect(() => {
    if (live) return;
    const view = root.current!,
      box = marker.current!;
    let active:
      { host: HTMLElement; finish: (save: boolean) => void } | undefined;
    let hover: Target | undefined;
    let paint = 0;
    function draw() {
      const node = active?.host ?? hover?.whole ?? hover?.node;
      if (!node?.isConnected) {
        box.hidden = true;
        return;
      }
      const r = bounds(node).getBoundingClientRect(),
        v = view.getBoundingClientRect();
      const a = r.height
        ? r
        : (node instanceof HTMLElement
            ? node
            : node.parentElement!
          ).getBoundingClientRect();
      box.hidden = a.bottom < v.top || a.top > v.bottom;
      box.dataset.active = String(!!active);
      if (active && dimensions.current)
        dimensions.current.textContent =
          Math.round(a.width) + " × " + Math.round(a.height) + " px";
      Object.assign(box.style, {
        left: a.left - v.left - 5 + "px",
        top: a.top - v.top - 4 + "px",
        width: Math.max(a.width, 3) + 10 + "px",
        height: a.height + 8 + "px",
      });
    }
    function redraw() {
      if (!paint)
        paint = requestAnimationFrame(() => {
          paint = 0;
          draw();
        });
    }
    function start(target: Target) {
      const { node, whole, value } = target;
      const parent = whole ?? node.parentElement!;
      const host = document.createElement("span");
      host.dataset.ink = "";
      host.setAttribute("contenteditable", "plaintext-only");
      if (!host.isContentEditable && host.contentEditable !== "plaintext-only")
        host.contentEditable = "true";
      host.setAttribute("role", "textbox");
      host.setAttribute("aria-label", value);
      host.spellcheck = false;
      host.style.cssText =
        "all:unset!important;display:inline!important;cursor:text!important;user-select:text!important;-webkit-user-select:text!important;overflow-wrap:anywhere!important;white-space:pre-wrap!important;caret-color:currentColor!important";
      host.textContent = whole ? value : node.data;
      // Park the original nodes intact. Browsers can split and merge text while typing.
      const parked = whole ? [...whole.childNodes] : [node];
      if (whole) whole.replaceChildren(host);
      else node.replaceWith(host);
      const watch = new ResizeObserver(redraw);
      watch.observe(parent);
      const read = () =>
        (host.textContent ?? "").replace(/[\r\n]+/g, " ").trim();
      function checkpoint() {
        const { page, base, labels, persist } = latest.current;
        const next = read();
        persist(
          next && next !== value
            ? revised(page, base, labels, target, next)
            : page.wording,
        );
      }
      function finish(accept: boolean) {
        if (active?.host !== host) return;
        active = undefined;
        watch.disconnect();
        const next = read();
        host.replaceWith(...parked);
        hover = undefined;
        box.hidden = true;
        type(false);
        if (accept && next && next !== value) {
          const { page, base, labels, save } = latest.current;
          save(revised(page, base, labels, target, next));
        } else if (!accept) {
          latest.current.persist(latest.current.page.wording);
        }
      }
      active = { host, finish };
      type(true);
      host.addEventListener("blur", () => finish(true));
      host.addEventListener("input", (e) => {
        if (!(e as InputEvent).isComposing) checkpoint();
        redraw();
      });
      host.addEventListener("compositionend", checkpoint);
      host.addEventListener("beforeinput", (e) => {
        if (e.isComposing) return;
        if (
          e.inputType === "insertParagraph" ||
          e.inputType === "insertLineBreak"
        ) {
          e.preventDefault();
          finish(true);
        }
      });
      host.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Tab") {
          e.preventDefault();
          finish(true);
          const nodes = editableText(view);
          const at = nodes.indexOf(node),
            delta = e.shiftKey ? -1 : 1;
          for (let i = at + delta; i >= 0 && i < nodes.length; i += delta) {
            const next = locate(nodes[i], latest.current.page);
            if (
              next &&
              (!whole || next.whole !== whole) &&
              bounds(nodes[i]).getBoundingClientRect().width
            ) {
              next.node.parentElement!.scrollIntoView({ block: "nearest" });
              start(next);
              return;
            }
          }
          view.focus({ preventScroll: true });
        } else if (e.key === "Enter" || e.key === "Escape") {
          e.preventDefault();
          finish(e.key === "Enter");
          view.focus({ preventScroll: true });
        }
      });
      host.focus({ preventScroll: true });
      window.getSelection()?.selectAllChildren(host);
      draw();
    }
    function move(e: PointerEvent) {
      if (active || e.pointerType === "touch") return;
      const el = e.target as Element;
      if (hover?.node.parentElement === el && el.childNodes.length === 1)
        return;
      hover = atPoint(el, e.clientX, e.clientY, latest.current.page);
      redraw();
    }
    function clear() {
      hover = undefined;
      redraw();
    }
    function press(e: Event) {
      if (active?.host.contains(e.target as Node)) return;
      if ((e.target as Element).closest(".sample-menu")) return;
      e.stopPropagation();
    }
    function click(e: MouseEvent) {
      const el = e.target as Element;
      if (el.closest(".sample-menu")) return;
      e.stopPropagation();
      if (active?.host.contains(el)) {
        if (el.closest("a,button")) e.preventDefault();
        return;
      }
      e.preventDefault();
      active?.finish(true);
      const target = atPoint(el, e.clientX, e.clientY, latest.current.page);
      if (target) start(target);
    }
    function key(e: KeyboardEvent) {
      if (active || document.querySelector("dialog[open]")) return;
      if (e.target === view && e.key === "Enter") {
        e.preventDefault();
        const first = editableText(view).find(
          (n) =>
            locate(n, latest.current.page) &&
            bounds(n).getBoundingClientRect().width,
        );
        if (first) start(locate(first, latest.current.page)!);
        return;
      }
      if (e.key === "Escape") latest.current.done();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) latest.current.redo();
        else latest.current.undo();
      }
    }
    function hide() {
      if (document.hidden) flush();
    }
    function flush() {
      active?.finish(true);
    }
    view.addEventListener("pointermove", move, true);
    view.addEventListener("pointerleave", clear);
    view.addEventListener("pointerdown", press, true);
    view.addEventListener("mousedown", press, true);
    view.addEventListener("click", click, true);
    view.addEventListener("scroll", clear, true);
    window.addEventListener("resize", redraw);
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", flush);
    return () => {
      active?.finish(false);
      box.hidden = true;
      cancelAnimationFrame(paint);
      view.removeEventListener("pointermove", move, true);
      view.removeEventListener("pointerleave", clear);
      view.removeEventListener("pointerdown", press, true);
      view.removeEventListener("mousedown", press, true);
      view.removeEventListener("click", click, true);
      view.removeEventListener("scroll", clear, true);
      window.removeEventListener("resize", redraw);
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", flush);
    };
  }, [live]);
  const last = page.sections.length + 1;
  return (
    <div className="ink-space" data-live={live}>
      <div
        className="ink-view"
        ref={root}
        data-live={live}
        tabIndex={0}
        aria-label={t(
          "Nhấn Enter để sửa chữ, Tab để chuyển đoạn",
          "Enter to edit, Tab to move between text fields",
        )}
      >
        {props.children}
      </div>
      <DraftEntry />
      <div className="ink-clip" aria-hidden>
        {!live && (
          <DraftLines
            view={root}
            canEdit={(node) => {
              const field = locate(node, page);
              return field?.whole ?? field?.node;
            }}
          />
        )}
        <div className="ink-marker" hidden ref={marker}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="ink-dock" data-typing={typing}>
        {guided && (
          <div className="ink-guide" role="status">
            <b>4/6</b>{" "}
            {t(
              "Chạm vào chữ, gõ nội dung mới rồi nhấn Xong.",
              "Tap text, type your changes, then press Done.",
            )}
          </div>
        )}
        <div className="ink-switch">
          <button aria-pressed={!live} onClick={() => interact(false)}>
            <b>Aa</b>
            {t("Sửa chữ", "Text")}
          </button>
          <button aria-pressed={live} onClick={() => interact(true)}>
            <Glyph name="eye" />
            {t("Tương tác", "Interact")}
          </button>
        </div>
        <span className="ink-help">
          <span ref={dimensions} className="ink-dimensions" aria-hidden />
          {live
            ? t("Thử các nút trên trang", "Try the controls")
            : typing
              ? t(
                  "Enter lưu · Esc hủy · Tab tiếp",
                  "Enter save · Esc cancel · Tab next",
                )
              : t("Chọn chữ trong khung để sửa", "Click framed text to edit")}
        </span>
        <div className="ink-jump">
          <button
            aria-label={t("Phần trước", "Previous section")}
            disabled={index === 0}
            onClick={() => jump(index - 1)}
          >
            <Glyph name="chevron" />
          </button>
          <span>
            {index + 1} / {last + 1}
          </span>
          <button
            aria-label={t("Phần sau", "Next section")}
            disabled={index >= last}
            onClick={() => jump(index + 1)}
          >
            <Glyph name="chevron" />
          </button>
        </div>
      </div>
    </div>
  );
}
