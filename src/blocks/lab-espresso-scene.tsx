import React from "react";
import {
  group,
  rect,
  repeat,
  animate,
  ellipse,
  shape,
  useOptic,
} from "./optic-frame";

export function LabEspressoSceneArt(v = 8, motion = true) {
  const t = (v - 1) / 11;
  const [K, I, A, H] = ["#410f14", "#ffe9c8", "#ff6868", "#e3b252"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-espresso-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-espresso-scene{52%{scale:.53 1;opacity:.36}}}</style>"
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
      rect(-126, -201, 252, 87, 18, A),
      rect(80, -169, 154, 27, 10, H),
      repeat(2, (i) =>
        animate(rect(i * 30 - 17, -118, 4 + t * 9, 194, 6, F), 0.21 * i),
      ),
      ellipse(106, 85, 64, 44, N, A, 14),
      shape("M-141 35H112Q117 184 -12 184Q-138 184 -141 35", F, A, 5),
      ellipse(-14, 35, 125, 18, H),
    ) +
    "</svg>"
  );
}
export function LabEspressoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(8, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabEspressoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-espresso-scene vb-optic"
      data-mode="3"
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
        <small>44 / {en ? "Espresso" : "Chiết Xuất"}</small>
        <label>
          <span>{en ? "Pressure" : "Áp suất"}</span>
          <output>{value} bar</output>
          <input
            type="range"
            aria-label={en ? "Pressure" : "Áp suất"}
            min={1}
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
