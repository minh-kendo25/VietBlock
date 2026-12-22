import React from "react";
import { group, repeat, rect, animate, circle, useOptic } from "./optic-frame";

export function LabNhipTaySceneArt(v = 133, motion = true) {
  const t = (v - 60) / 120;
  const [K, I, A, H] = ["#143637", "#f7f2e1", "#98ded1", "#ff9156"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-nhip-tay-scene " +
      (6.8 - 6 * t) +
      "s ease-in-out infinite}@keyframes lab-nhip-tay-scene{65%,100%{translate:0 265px}76%{scale:.95 .48}95%,100%{opacity:0}}}</style>"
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
      repeat(5, (i) =>
        group(
          "translate(" + (i * 77 - 154) + " 0)",
          rect(-32, -180, 64, 360, 21, F),
          animate(rect(-26, -166, 52, v / 3, 12, i % 2 ? A : H), i * 0.63),
          circle(0, 144, 22, W),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabNhipTayScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(133, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNhipTaySceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-nhip-tay-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>89 / {en ? "Rhythm" : "Bắt Nhịp"}</small>
        <label>
          <span>{en ? "Tempo" : "Nhịp"}</span>
          <output>{value} bpm</output>
          <input
            type="range"
            aria-label={en ? "Tempo" : "Nhịp"}
            min={60}
            max={180}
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
