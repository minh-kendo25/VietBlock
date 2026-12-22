import React from "react";
import { group, rect, circle, repeat, animate, useOptic } from "./optic-frame";

export function LabRemSceneArt(v = 52, motion = true) {
  const t = (v - 0) / 85;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-rem-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-rem-scene{53%{scale:1 .72;translate:0 5px}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="' +
    I +
    '"/><stop offset=".14" stop-color="' +
    A +
    '"/><stop offset=".42" stop-color="' +
    A +
    '" stop-opacity=".72"/><stop offset=".56" stop-color="' +
    I +
    '" stop-opacity=".33"/><stop offset=".61" stop-color="' +
    A +
    '" stop-opacity=".5"/><stop offset="1" stop-color="' +
    H +
    '"/></linearGradient></defs>' +
    style +
    group(
      "",
      rect(-177, -185, 354, 370, 18, F),
      circle(52, -28, 86, H),
      repeat(11, (i) =>
        animate(rect(-182, -183 + i * 33, 364, 31 - t * 26, 5, A), i * 0.1),
      ),
    ) +
    "</svg>"
  );
}
export function LabRemScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(52, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabRemSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-rem-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>86 / {en ? "Blinds" : "Nắng Qua Rèm"}</small>
        <label>
          <span>{en ? "Opening" : "Độ mở"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Opening" : "Độ mở"}
            min={0}
            max={85}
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
