import React from "react";
import {
  group,
  rect,
  ellipse,
  repeat,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabDayDanSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-day-dan-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-day-dan-scene{0%,100%{opacity:0}16%{opacity:1}80%{translate:0 274px}86%{translate:0 258px}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><radialGradient id="glass" cx=".68" cy=".25" r=".88"><stop stop-color="' +
    I +
    '"/><stop offset=".14" stop-color="' +
    A +
    '"/><stop offset=".38" stop-color="' +
    A +
    '" stop-opacity=".38"/><stop offset=".72" stop-color="' +
    I +
    '" stop-opacity=".88"/><stop offset=".82" stop-color="' +
    A +
    '" stop-opacity=".5"/><stop offset="1" stop-color="' +
    H +
    '"/></radialGradient></defs>' +
    style +
    group(
      "",
      rect(-144, -144, 288, 336, 55, F, A, 4),
      rect(-132, 180 - t * 303, 264, 2 + t * 303, 34, A),
      ellipse(0, 179 - t * 303, 120, 19, D),
      repeat(5, (i) =>
        animate(circle(-76 + i * 38, -162, 17, H, A, 3), i * 0.62),
      ),
      rect(-103, -174, 206, 35, 13, F, A, 5),
    ) +
    "</svg>"
  );
}
export function LabDayDanScene({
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
      encodeURIComponent(LabDayDanSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-day-dan-scene vb-optic"
      data-mode="0"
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
        <small>16 / {en ? "Savings" : "Đầy Dần"}</small>
        <label>
          <span>{en ? "Savings" : "Mực tiết kiệm"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Savings" : "Mực tiết kiệm"}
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
