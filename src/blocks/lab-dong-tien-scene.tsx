import React from "react";
import { group, repeat, animate, line, circle, useOptic } from "./optic-frame";

export function LabDongTienSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#202718", "#e8ffdb", "#a6d457", "#f8a954"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dong-tien-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-dong-tien-scene{0%{stroke-dasharray:22 36;stroke-dashoffset:464}100%{stroke-dasharray:22 36;stroke-dashoffset:0}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="glass" x2=".9" y2="1"><stop stop-color="' +
    I +
    '"/><stop offset=".14" stop-color="' +
    A +
    '"/><stop offset=".42" stop-color="' +
    A +
    '" stop-opacity=".38"/><stop offset=".56" stop-color="' +
    I +
    '" stop-opacity=".88"/><stop offset=".61" stop-color="' +
    A +
    '" stop-opacity=".5"/><stop offset="1" stop-color="' +
    H +
    '"/></linearGradient></defs>' +
    style +
    group(
      "",
      repeat(19, (i, u) =>
        animate(
          line(
            "M-218 " +
              (-168 + u * 126) +
              "C-40 -154 -68 152 215 " +
              (t * 189 - u * 164),
            i % 2 ? H : A,
            5,
          ),
          i * 0.09,
        ),
      ),
      repeat(2, (i) => circle(i ? 175 : -175, i ? 100 : -130, 42, F, W, 2)),
    ) +
    "</svg>"
  );
}
export function LabDongTienScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(61, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDongTienSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dong-tien-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>17 / {en ? "Cash flow" : "Dòng Tiền"}</small>
        <label>
          <span>{en ? "Expense ratio" : "Tỷ lệ chi"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Expense ratio" : "Tỷ lệ chi"}
            min={0}
            max={100}
            value={value}
            onChange={(event) => adjust(event.currentTarget.valueAsNumber)}
          />
        </label>
        <button
          hidden={!canPlay}
          type="button"
          aria-label={live ? (en ? "Pause" : "Tạm dừng") : en ? "Play" : "Phát"}
          onClick={() => setLive(!live)}
        >
          {live ? "Ⅱ" : "▷"}
        </button>
      </div>
    </section>
  );
}
