import React from "react";
import {
  group,
  repeat,
  line,
  animate,
  circle,
  rect,
  useOptic,
} from "./optic-frame";

export function LabMetroSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#221836", "#f5eefb", "#c8a6ff", "#ff7441"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-metro-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-metro-scene{35%{scale:1.37;opacity:.58}}}</style>"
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
      repeat(3, (i) =>
        line(
          "M-205 " +
            (-168 + i * 86) +
            "h87l134 " +
            (i % 2 ? -130 : 130) +
            "h184",
          [A, F, H][i],
          18,
        ),
      ),
      repeat(4, (i) =>
        animate(circle(i * 96 - 142, i < 2 ? -82 : 48, 15, W, A, 6), i * 0.52),
      ),
      rect(
        -205 + t * 368,
        -105 + 130 * Math.max(0, Math.min(1, (t - 0.23) * 3)),
        49,
        42,
        12,
        H,
        W,
        3,
      ),
    ) +
    "</svg>"
  );
}
export function LabMetroScene({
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
      encodeURIComponent(LabMetroSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-metro-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>30 / {en ? "Metro" : "Tuyến Xanh"}</small>
        <label>
          <span>{en ? "Route" : "Hành trình"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Route" : "Hành trình"}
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
