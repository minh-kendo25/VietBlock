import React from "react";

// Text only, never HTML. Each block has its own dictionary so reordering is safe.
export type Wording = {
  cover?: Partial<
    Record<"name" | "title" | "intro" | "action" | "edition", string>
  >;
  labels?: Record<string, string>;
  text?: Record<string, [string, string][]>;
};
const originals = new WeakMap<Text, string>();
export function sourceOf(node: Text) {
  return originals.get(node) ?? node.data.trim();
}
export function editableText(root: Element) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    if (
      !parent ||
      !/[\p{L}\p{N}]/u.test(node.data) ||
      parent.closest(
        "script,style,svg,textarea,option,output,code,pre,[contenteditable],[aria-hidden=true]:not(.mini-piece):not([inert]),[role=timer],[role=status],.edit-mask,.section-label,.vb-sr-only",
      )
    )
      continue;
    nodes.push(node);
  }
  return nodes;
}

export function useWording(
  root: React.RefObject<HTMLElement | null>,
  edits?: Wording["text"],
  only?: string,
  ready = true,
) {
  React.useLayoutEffect(() => {
    const el = root.current;
    if (!el || !ready || !edits) return;
    const stops: (() => void)[] = [];
    for (const [id, pairs] of Object.entries(edits)) {
      if (!pairs.length || (only && id !== only)) continue;
      const scope = only
        ? el
        : id === "@footer"
          ? el.querySelector(".edition-foot > a")
          : id === "cover"
            ? el.querySelector(":scope > .cover, :scope > .vb-front")
            : el.querySelector(".sample-section#" + CSS.escape(id));
      if (!scope) continue;
      const lookup = new Map(pairs);
      // Remember the source separately to avoid replacing a replacement.
      const changed = new Map<Text, [string, string]>();
      function patch(node: Text) {
        if (
          !scope?.contains(node) ||
          (id === "cover" && node.parentElement?.closest(".sample-section"))
        )
          return;
        const previous = changed.get(node);
        if (previous?.[1] === node.data) return;
        changed.delete(node);
        originals.delete(node);
        const before = node.data,
          from = before.trim(),
          to = lookup.get(from);
        if (!to || to === from) return;
        const next = before.replace(from, () => to);
        changed.set(node, [before, next]);
        originals.set(node, from);
        node.data = next;
      }
      const observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === "characterData") {
            const node = r.target as Text;
            if (changed.get(node)?.[1] === node.data) continue;
            if (node.parentElement)
              editableText(node.parentElement).forEach(patch);
          } else {
            for (const n of r.addedNodes) {
              if (n instanceof Element) editableText(n).forEach(patch);
              else if (n instanceof Text && n.parentElement)
                editableText(n.parentElement).forEach(patch);
            }
          }
        }
        for (const n of changed.keys())
          if (!scope.contains(n)) {
            const [old, value] = changed.get(n)!;
            if (n.data === value) n.data = old;
            changed.delete(n);
            originals.delete(n);
          }
      });
      editableText(scope).forEach(patch);
      observer.observe(scope, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      stops.push(() => {
        observer.disconnect();
        for (const [node, [old, value]] of changed) {
          if (node.data === value) node.data = old;
          originals.delete(node);
        }
      });
    }
    return () => stops.forEach((stop) => stop());
  }, [root, edits, only, ready]);
}
