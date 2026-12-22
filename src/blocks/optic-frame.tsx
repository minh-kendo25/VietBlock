import React from "react";
import { useMotionEnabled } from "./theme-frame";

// Keep the slider responsive even when a complex drawing is being regenerated.
export function useOptic(initial: number, motion: boolean) {
  const allowed = useMotionEnabled() && motion;
  const [value, adjust] = React.useState(initial);
  const [live, setLive] = React.useState(true);
  const panel = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const element = panel.current;
    if (!element) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inFrame = !window.IntersectionObserver;
    function sync() {
      setVisible(!document.hidden && inFrame);
      setReduced(query.matches);
    }
    const observer = window.IntersectionObserver
      ? new IntersectionObserver(([entry]) => {
          inFrame = entry.isIntersecting;
          sync();
        })
      : undefined;
    observer?.observe(element);
    query.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer?.disconnect();
      query.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return {
    panel,
    value,
    adjust,
    live,
    setLive,
    canPlay: allowed && !reduced,
    playing: allowed && live && visible && !reduced,
    frame: React.useDeferredValue(value),
  };
}

// A second, enlarged rendering inside a clipped glass rim. Both renderings share
// the same source. Pointer movement only changes composited CSS transforms.
export function Inspector({ src }: { src: string }) {
  const glass = React.useRef<HTMLSpanElement>(null);
  function aim(e: React.PointerEvent<HTMLDivElement>) {
    if (!glass.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - box.x - box.width / 2,
      dy = e.clientY - box.y - box.height / 2;
    glass.current.style.setProperty("--mx", dx + "px");
    glass.current.style.setProperty("--my", dy + "px");
  }
  return (
    <div className="vb-inspector" onPointerDown={aim} onPointerMove={aim}>
      <img
        src={src}
        width={360}
        height={360}
        alt=""
        loading="lazy"
        draggable={false}
      />
      <span ref={glass} aria-hidden="true">
        <img
          src={src}
          width={360}
          height={360}
          alt=""
          draggable={false}
          loading="lazy"
        />
      </span>
    </div>
  );
}

// Shared SVG primitives. All inputs originate in the local artwork functions.
export const repeat = (n: number, f: (i: number, u: number) => string) =>
  Array.from({ length: Math.round(n) }, (_, i) =>
    f(i, i / Math.max(n - 1, 1)),
  ).join("");

export const samplePath = (fn: (x: number) => number[]) =>
  repeat(
    64,
    (i, u) =>
      (i ? "L" : "M") +
      fn(u)
        .map((n) => n.toFixed(2))
        .join(" "),
  );

export const group = (transform: string, ...parts: string[]) =>
  '<g transform="' +
  (transform || "translate(0)") +
  '">' +
  parts.join("") +
  "</g>";

export const animate = (body: string, delay = 0) =>
  '<g class="fx" style="animation-delay:-' + delay + 's">' + body + "</g>";

const paint = (fill: string, stroke: string, w: number) =>
  ' fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>';

export const circle = (
  cx: number,
  cy: number,
  r: number,
  fill: string,
  stroke = "none",
  w = 1,
) =>
  '<circle cx="' +
  cx +
  '" cy="' +
  cy +
  '" r="' +
  r +
  '"' +
  paint(fill, stroke, w);

export const ellipse = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  stroke = "none",
  w = 1,
) =>
  '<ellipse cx="' +
  cx +
  '" cy="' +
  cy +
  '" rx="' +
  rx +
  '" ry="' +
  ry +
  '"' +
  paint(fill, stroke, w);

export const shape = (d: string, fill: string, stroke = "none", w = 1) =>
  '<path d="' + d + '"' + paint(fill, stroke, w);

export const line = (d: string, stroke: string, w = 1) =>
  shape(d, "none", stroke, w);

export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  rx: number,
  fill: string,
  stroke = "none",
  w = 1,
) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  width +
  '" height="' +
  height +
  '" rx="' +
  rx +
  '"' +
  paint(fill, stroke, w);
