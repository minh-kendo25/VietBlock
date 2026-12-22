import React from "react";
import { Glyph } from "./navigation";

// The landscape is drawn at its native aspect ratio. Contour lines follow the
// ridges, while the foreground and sun stay anchored to the horizon.
function Landscape() {
  const ridges = [
    "M0 204 Q63 195 110 158 T177 134 Q211 153 259 115 T319 91 Q348 117 377 107 T443 119 Q461 133 495 96 T560 66 Q603 95 634 92 T740 42",
    "M0 222 Q94 205 157 174 T244 157 C300 184 330 123 369 124 S444 184 528 132 S599 136 650 98 Q711 47 740 73",
    "M0 234 Q119 196 211 207 C315 223 340 147 404 166 S480 213 559 175 S684 102 740 121",
    "M0 238 C160 233 252 185 333 201 S496 254 602 198 T740 158",
  ];
  return (
    <svg className="heritage" viewBox="0 0 720 240" aria-hidden="true">
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#fa5933" />
          <stop offset="1" stopColor="#ffb05d" />
        </linearGradient>
        <g id="swift">
          <path
            d="M-24 -10Q-9 -9 0 1Q7 -9 22 -11Q10 -4 5 4L0 8L-6 3Z"
            fill="currentColor"
          />
        </g>
      </defs>
      <g fill="none" stroke="var(--brand)" strokeWidth=".8" opacity=".48">
        {[81, 86, 100, 117].map((r) => (
          <circle key={r} cx="452" cy="128" r={r} />
        ))}
      </g>
      <circle cx="452" cy="128" r="74" fill="url(#sunset)" />
      <g fill="none" stroke="var(--bg)" strokeWidth="1.5">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M375 ${129 + i * 6}h152`} />
        ))}
      </g>
      <g fill="none" stroke="var(--jade)" opacity=".55" strokeLinecap="round">
        <path d="M116 97h47a10 10 0 0 1 18-6a16 16 0 0 1 31-1h38m-105 13h83m-66 6h32M576 44h35a9 9 0 0 1 17-3a14 14 0 0 1 26-2h43m-95 12h65m-42 6h31" />
      </g>
      <g className="swifts" color="var(--text)">
        <use
          href="#swift"
          transform="translate(297 58) rotate(-12) scale(.86)"
        />
        <use href="#swift" transform="translate(336 36) rotate(9) scale(.56)" />
        <use
          href="#swift"
          transform="translate(348 70) rotate(-5) scale(.38)"
        />
      </g>
      {ridges.map((d, i) => (
        <g key={i}>
          <path
            d={d + " V250 H0Z"}
            fill={
              [
                "var(--ridge-far)",
                "var(--ridge-mid)",
                "var(--ridge-near)",
                "var(--ridge-front)",
              ][i]
            }
          />
          <g
            stroke="#fff1c7"
            strokeOpacity={i === 3 ? ".58" : ".38"}
            fill="none"
            strokeWidth=".85"
          >
            {Array.from({ length: i === 3 ? 14 : 8 }, (_, j) => (
              <path
                key={j}
                d={d}
                transform={`translate(${j * (i % 2 ? -2 : 2)} ${j * 5 + 3})`}
              />
            ))}
          </g>
        </g>
      ))}
      <g transform="translate(609 151)" fill="var(--ridge-near)">
        <path d="M-19 10V-14H19V10M-13 -23V-35H13V-23M0 -65L2 -49H-2Z" />
        {[0, -18, -33].map((y, i) => (
          <g key={y} transform={`translate(0 ${y}) scale(${1 - i * 0.19})`}>
            <path d="M-34 -21Q-26 -12 -5 -29H5Q26 -12 34 -21Q30 -12 20 -11H-20Q-30 -12 -34 -21Z" />
            <path
              stroke="#ffe1a5"
              d="M-21 -12H21M-9 -10V-5M0 -10V-5M9 -10V-5"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function LibraryIntro({
  lead,
  accent,
  children,
}: {
  lead: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="page-intro">
      <div className="intro-copy">
        <div className="imprint">
          <i aria-hidden="true" /> React &nbsp;/&nbsp; TypeScript
        </div>
        <h1>
          {lead} <em>{accent}</em>
        </h1>
        <p>{children}</p>
      </div>
      <Landscape />
    </div>
  );
}

type TopicsProps = {
  label: string;
  options: string[][];
  value: string;
  count: number;
  onChange: (value: string) => void;
  en: boolean;
};

export function Topics({
  label,
  options,
  value,
  count,
  onChange,
  en,
}: TopicsProps) {
  const scroller = React.useRef<HTMLDivElement>(null);
  const active = React.useRef<HTMLButtonElement>(null);
  const [edges, setEdges] = React.useState({ back: false, next: false });
  function measure() {
    const bar = scroller.current!;
    const back = bar.scrollLeft > 1,
      next = bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 1;
    setEdges((old) =>
      old.back === back && old.next === next ? old : { back, next },
    );
  }
  React.useLayoutEffect(() => {
    const bar = scroller.current!;
    function reveal() {
      const tab = active.current;
      if (tab) {
        const left =
          tab.getBoundingClientRect().left - bar.getBoundingClientRect().left;
        if (left < 32 || left + tab.offsetWidth > bar.clientWidth - 32)
          bar.scrollLeft += left - (bar.clientWidth - tab.offsetWidth) / 2;
      }
      measure();
    }
    reveal();
    const resize = new ResizeObserver(reveal);
    resize.observe(bar);
    if (active.current) resize.observe(active.current);
    return () => resize.disconnect();
  }, [value, count, en]);
  function step(direction: number) {
    const bar = scroller.current!;
    bar.scrollBy({
      left: direction * bar.clientWidth * 0.7,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <nav aria-label={label} className="topic-strip">
      <div ref={scroller} onScroll={measure} className="topics">
        {options.map(([id, title]) => (
          <button
            type="button"
            key={id}
            ref={value === id ? active : undefined}
            aria-pressed={value === id}
            onClick={() => onChange(id)}
          >
            {title}
            {value === id && <span aria-live="polite">{count}</span>}
          </button>
        ))}
      </div>
      {edges.back && (
        <button
          className="topic-more prev"
          aria-label={en ? "Previous categories" : "Danh mục trước"}
          onClick={() => step(-1)}
        >
          <Glyph name="chevron" />
        </button>
      )}
      {edges.next && (
        <button
          className="topic-more next"
          aria-label={en ? "More categories" : "Thêm danh mục"}
          onClick={() => step(1)}
        >
          <Glyph name="chevron" />
        </button>
      )}
    </nav>
  );
}
