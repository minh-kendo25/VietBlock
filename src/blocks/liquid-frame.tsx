import React, { useId } from "react";
export type PaneProps = { locale?: "vi" | "en"; backdrop?: boolean };
const paths = {
  home: "M3 10 12 3l9 7v10h-6v-7H9v7H3Z",
  lens: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM15.6 8.4l-2 5.2-5.2 2 2-5.2Z",
  heart: "M12 21 3.5 12C-1 5.5 7 1 12 7c5-6 13-1.5 8.5 5Z",
  plus: "M5 12h14M12 5v14",
  x: "M6 6l12 12M6 18 18 6",
  layer: "m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  star: "m12 2 3 6.5 7 .9-5 5 1.3 7-6.3-3.5-6.3 3.5 1.3-7-5-5 7-.9Z",
  node: "m3 3 5 14 8 2 3-3-2-8ZM3 3l7 7M14 19l3 3 5-5-3-3M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  shape:
    "M12 2 7 10h10ZM2 14h7v7H2ZM22 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  back: "M9 5 3 11l6 6M4 11h11a6 6 0 0 1 6 6v2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  up: "M5 19 18 6M6 6h12v12",
  bell: "M4 17h16c-4-4 1-13-8-13S8 13 4 17ZM10 20q2 3 4 0M12 2v2",
  done: "M4 12l5 5L20 6",
  copy: "M9 9h11v12H9ZM5 15H3V3h11v2",
  peak: "m2 19 8-15 5 9 3-6 5 12ZM7 10l3 3 3-3",
  wave: "M2 8q3-4 7-1t7 0q3-2 6 0M2 13q3-4 7-1t7 0q3-2 6 0M2 18q3-4 7-1t7 0q3-2 6 0",
  save: "M5 3h14v18l-7-4-7 4Z",
  mail: "M2 5h20v14H2ZM2 6l10 8L22 6",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20",
};
export function PaneIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      className="vl-symbol"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Ridge() {
  const p = "peak" + useId().replace(/[^a-z0-9]/gi, "");
  const fill = (id: string) => "url(#" + p + id + ")";
  return (
    <svg
      viewBox="0 0 760 480"
      preserveAspectRatio="xMidYMid slice"
      className="vl-land"
      aria-hidden="true"
    >
      <defs>
        {[
          ["#2e74b0", "#8cc9e6", "#ffe4b8"],
          ["#6286aa", "#365d7c", "#18354a"],
          ["#9cbeae", "#286f74", "#152938"],
        ].map(([a, b, c], i) => (
          <linearGradient key={i} id={p + i} x2="0" y2="1">
            <stop stopColor={a} />
            <stop offset=".66" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </linearGradient>
        ))}
        <path
          id={p + "pine"}
          d="M0 0 -6 19 -3 18 -10 32 -5 30 -14 48 -5 45 -15 60 15 60 5 45 14 48 5 30 10 32 3 18 6 19Z"
        />
      </defs>
      <path fill={fill("0")} d="M0 0H760V290H0Z" />
      <circle cx="524" cy="103" r="46" fill="#fff9d2" opacity=".87" />
      <g fill="#fff7e7" opacity=".58">
        <path d="M-9 117Q43 109 65 113Q100 79 157 100Q175 104 200 104Q232 95 258 110L325 113Z" />
        <path d="M410 146Q461 136 502 140Q546 111 580 128Q617 108 651 136L784 142Z" />
      </g>
      <path
        d="M0 170L96 85 160 153 184 129 283 197 314 177 379 222 468 160 492 170 577 94 612 132 624 114 705 165 760 150V328H0Z"
        fill={fill("1")}
      />
      <path
        fill="#f1f4e7"
        d="M48 128 96 85 160 153 115 124 125 146 88 102 82 128 74 119ZM512 152 577 94 610 131 581 112 554 154 559 126ZM595 149 624 114 691 157 629 131 643 148 614 134Z"
      />
      <path
        fill="#285568"
        d="M0 111 72 175 115 170 180 212 223 224 275 261 380 304 424 281 558 236 662 168 760 131V352H0Z"
      />
      <path d="M0 291H760V480H0Z" fill={fill("2")} />
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d={
            "M" +
            ((i * 139) % 760) +
            " " +
            (301 + i * 3) +
            "h" +
            (25 + ((i * 71) % 170))
          }
          stroke="#c9fffa"
          opacity=".14"
        />
      ))}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(760 0) scale(-1 1)" : ""}>
          {[0, 1, 2].map((layer) => (
            <g key={layer} fill={["#1a4944", "#103839", "#082330"][layer]}>
              <path
                d={
                  "M0 " +
                  (175 + layer * 80) +
                  "L" +
                  (361 - layer * 90) +
                  " " +
                  (305 + layer * 76) +
                  "H0Z"
                }
              />
              {Array.from({ length: 43 }, (_, i) => {
                const x = i * (8.2 - layer * 2.15),
                  y =
                    175 +
                    layer * 80 +
                    (x * (130 - layer * 4)) / (361 - layer * 90),
                  h =
                    (0.1 +
                      (1 - i / 43) * (0.3 + ((i * 7 + side * 2) % 17) / 17)) *
                    (layer + 0.95);
                return (
                  <use
                    key={i}
                    href={"#" + p + "pine"}
                    transform={
                      "translate(" +
                      x +
                      " " +
                      (y - h * 47) +
                      ")scale(" +
                      h +
                      ")"
                    }
                  />
                );
              })}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
export function Pane({
  className,
  backdrop = true,
  scene,
  children,
}: {
  className: string;
  backdrop?: boolean;
  scene: string;
  children: React.ReactNode;
}) {
  function shine(e: React.PointerEvent<HTMLDivElement>) {
    const node = e.currentTarget;
    if (
      e.pointerType !== "mouse" ||
      node.closest('[data-motion="off"]') ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = node.getBoundingClientRect();
    node.style.setProperty(
      "--vl-x",
      (100 * (e.clientX - box.left)) / box.width + "%",
    );
    node.style.setProperty(
      "--vl-y",
      (100 * (e.clientY - box.top)) / box.height + "%",
    );
  }
  return (
    <div
      className={className}
      data-scenery={backdrop ? scene : "clear"}
      onPointerMove={shine}
    >
      {backdrop && (
        <div className="vl-sky" aria-hidden="true">
          {scene === "lake" ? (
            <Ridge />
          ) : scene === "map" ? null : (
            <>
              <i />
              <i />
              <i />
            </>
          )}
        </div>
      )}
      <div className="vl-area">{children}</div>
    </div>
  );
}
