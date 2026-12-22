import React from "react";
import {
  group,
  rect,
  repeat,
  line,
  circle,
  animate,
  useOptic,
} from "./optic-frame";

export function LabMatMaySceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-mat-may-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-mat-may-scene{0%,100%{opacity:.32}44%{scale:1 2;fill:white}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><radialGradient id="glass" cx=".27" cy=".25" r=".88"><stop stop-color="' +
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
      rect(-184, -178, 368, 356, 46, F, A, 3),
      repeat(7, (i) => line("M-128 " + (-123 + i * 40) + "H127", D, 2)),
      circle(0, 0, 92, K, A, 8),
      circle(14, -27, 37, F),
      animate(rect(-204, t * 297 - 151, 408, 9, 4, H)),
    ) +
    "</svg>"
  );
}
export function LabMatMayScene({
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
      encodeURIComponent(LabMatMaySceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-mat-may-scene vb-optic"
      data-mode="1"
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
        <small>47 / {en ? "Scanner" : "Mắt Máy"}</small>
        <label>
          <span>{en ? "Scan line" : "Vạch quét"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Scan line" : "Vạch quét"}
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
