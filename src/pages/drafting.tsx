import React, { useLayoutEffect, useRef } from "react";
import { editableText } from "./wording";

// Keep the guides in a separate layer. No wrappers, style changes or events
// are introduced in the sample itself.
export function DraftLines({
  view,
  canEdit,
}: {
  view: React.RefObject<HTMLElement | null>;
  canEdit: (node: Text) => HTMLElement | Text | undefined;
}) {
  const layer = useRef<SVGSVGElement>(null);
  const identify = useRef(canEdit);
  useLayoutEffect(() => {
    identify.current = canEdit;
  });
  useLayoutEffect(() => {
    const root = view.current!,
      svg = layer.current!;
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(
        ".sample-top,.sample > .cover,.sample > .vb-front,.sample-section,.edition-foot",
      ),
    );
    const shown = new Set<HTMLElement>();
    let frame = 0;
    function plot() {
      frame = 0;
      const viewport = root.getBoundingClientRect();
      const paths = ["", "", "", ""];
      const unique = new Set<Node>();
      const styles = new Map<Element, number>();
      for (const section of shown) {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < viewport.top || rect.top > viewport.bottom) continue;
        for (const text of editableText(section)) {
          const target = identify.current(text);
          if (!target || unique.has(target)) continue;
          unique.add(target);
          const el =
            target instanceof HTMLElement ? target : target.parentElement!;
          const range = document.createRange();
          range.selectNodeContents(target);
          const r = range.getBoundingClientRect();
          if (
            r.width < 3 ||
            r.height < 4 ||
            r.top > viewport.bottom ||
            r.bottom < viewport.top ||
            r.right < viewport.left ||
            r.left > viewport.right
          )
            continue;
          let tone = styles.get(el);
          if (tone == null) {
            const style = getComputedStyle(el);
            if (style.visibility === "hidden" || style.opacity === "0")
              continue;
            const rgb = style.color.match(/[\d.]+/g)?.map(Number);
            tone =
              rgb && rgb[0] * 0.25 + rgb[1] * 0.6 + rgb[2] * 0.15 > 140 ? 1 : 0;
            styles.set(el, tone);
          }
          // Extend each construction line a little beyond its intersections.
          const big = r.height >= 45 || r.width > 260;
          const hGap = big ? 5 : 3,
            vGap = big ? 3 : 1;
          const x = Math.round(r.left - viewport.left) - hGap + 0.5,
            y = Math.round(r.top - viewport.top) - vGap + 0.5;
          const b = Math.round(r.bottom - viewport.top) + vGap + 0.5,
            right = Math.round(r.right - viewport.left) + hGap + 0.5;
          const tail = big ? 12 : r.height < 20 ? 3 : 5;
          paths[tone + (r.height < 20 ? 2 : 0)] +=
            `M${x - tail} ${y}H${right + tail}M${x - tail} ${b}H${right + tail}M${x} ${y - tail}V${b + tail}M${right} ${y - tail}V${b + tail}`;
        }
      }
      paths.forEach((d, i) => svg.children[i].setAttribute("d", d));
      root.parentElement?.style.setProperty(
        "--offset-y",
        (-root.scrollTop % 50) + "px",
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(plot);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    const watch = new MutationObserver(schedule);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            shown.add(node);
            resize.observe(node);
          } else {
            shown.delete(node);
            resize.unobserve(node);
          }
        }
        watch.disconnect();
        for (const node of shown)
          watch.observe(node, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        schedule();
      },
      { root, rootMargin: "60px" },
    );
    for (const item of nodes) observer.observe(item);
    root.addEventListener("scroll", schedule, true);
    root.addEventListener("input", schedule, true);
    document.fonts.addEventListener("loadingdone", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      observer.disconnect();
      root.removeEventListener("scroll", schedule, true);
      root.removeEventListener("input", schedule, true);
      document.fonts.removeEventListener("loadingdone", schedule);
    };
  }, [view]);
  return (
    <svg
      className="draft-lines"
      aria-hidden
      ref={layer}
      fill="none"
      strokeWidth="1"
    >
      <path stroke="#005971" />
      <path stroke="#87e8ff" />
      <path stroke="#005971" opacity=".65" />
      <path stroke="#87e8ff" opacity=".65" />
    </svg>
  );
}

// One continuous perspective push from a vanishing point through a series
// of registration frames. Remove the compositing layers once the page lands.
export function DraftEntry() {
  const [done, finish] = React.useState(
    () => matchMedia("(prefers-reduced-motion:reduce)").matches,
  );
  if (done) return null;
  return (
    <div
      className="draft-entry"
      aria-hidden
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) finish(true);
      }}
    >
      <svg
        aria-hidden
        className="draft-grid"
        viewBox="-500 -300 1000 600"
        preserveAspectRatio="none"
        stroke="currentColor"
        fill="none"
      >
        <path opacity=".4" d="M-500 0H500M0-300V300" />
        {Array.from({ length: 8 }, (_, i) => {
          const x = (i + 1) * 62.5,
            y = (i + 1) * 37.5;
          return (
            <path
              key={i}
              strokeWidth=".55"
              d={`M${x} -300L${-x} 300M${-x} -300L${x} 300M500 ${y}L-500 ${-y}M500 ${-y}L-500 ${y}`}
            />
          );
        })}
      </svg>
      <div className="draft-depth">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="draft-gate"
            style={{ animationDelay: i * 102 - 216 + "ms" }}
          >
            <i />
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}
