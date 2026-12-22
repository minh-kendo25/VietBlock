import React from "react";
import { group, repeat, circle, animate, useOptic } from "./optic-frame";

export function LabXacSuatSceneArt(v = 7, motion = true) {
  const t = (v - 3) / 7;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-xac-suat-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-xac-suat-scene{20%{translate:-19px 74px}57%{translate:20px 193px}to{translate:61px 394px;opacity:.01}}}</style>"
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
      repeat(v, (i) =>
        repeat(i + 1, (j) => circle(39 * (j - i * 0.5), -174 + i * 38, 8, A)),
      ),
      repeat(6, (i) => animate(circle(0, -200, 13, H), i * 0.4)),
    ) +
    "</svg>"
  );
}
export function LabXacSuatScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(7, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabXacSuatSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-xac-suat-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>78 / {en ? "Probability" : "Cơ Hội"}</small>
        <label>
          <span>{en ? "Rows" : "Hàng chốt"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Rows" : "Hàng chốt"}
            min={3}
            max={10}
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
