import React from "react";
import {
  group,
  repeat,
  animate,
  ellipse,
  circle,
  useOptic,
} from "./optic-frame";

export function LabThienSceneArt(v = 9, motion = true) {
  const t = (v - 4) / 8;
  const [K, I, A, H] = ["#410f14", "#ffe9c8", "#ff6868", "#e3b252"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-thien-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-thien-scene{0%,100%{scale:.54;opacity:.42}42%,50%{scale:1}}}</style>"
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
      repeat(12, (i) =>
        group(
          "rotate(" + i * 30 + ")",
          animate(ellipse(0, -74, 61, 96 + t * 40, F, A, 1), i * 0.1),
        ),
      ),
      circle(0, 0, 42, W),
    ) +
    "</svg>"
  );
}
export function LabThienScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(9, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabThienSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-thien-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>13 / {en ? "Stillness" : "Tĩnh"}</small>
        <label>
          <span>{en ? "Cycle" : "Chu kỳ"}</span>
          <output>{value} s</output>
          <input
            type="range"
            aria-label={en ? "Cycle" : "Chu kỳ"}
            min={4}
            max={12}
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
