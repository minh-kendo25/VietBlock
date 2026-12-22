import React from "react";
import {
  group,
  line,
  repeat,
  circle,
  animate,
  ellipse,
  rect,
  useOptic,
} from "./optic-frame";

export function LabDroneSceneArt(v = 6, motion = true) {
  const t = (v - -26) / 52;
  const [K, I, A, H] = ["#202718", "#e8ffdb", "#a6d457", "#f8a954"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-drone-scene " +
      3.08 +
      "s linear infinite}@keyframes lab-drone-scene{to{rotate:540deg}}}</style>"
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
      group(
        "rotate(" + v + ")",
        line("M-121 -121L121 121M-121 121L121 -121", A, 22),
        repeat(4, (i) =>
          group(
            "rotate(" + i * 90 + ") translate(118 118)",
            circle(0, 0, 76, F, A, 2),
            animate(ellipse(0, 0, 72, 9, W), i * 0.1),
          ),
        ),
        rect(-45, -74, 90, 148, 30, F),
        circle(0, 0, 25, H),
      ),
    ) +
    "</svg>"
  );
}
export function LabDroneScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(6, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDroneSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-drone-scene vb-optic"
      data-mode="2"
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
        <small>48 / {en ? "Drone" : "Cánh Quạt"}</small>
        <label>
          <span>{en ? "Bank" : "Góc nghiêng"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Bank" : "Góc nghiêng"}
            min={-26}
            max={26}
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
