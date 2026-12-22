import React from "react";
import {
  group,
  line,
  shape,
  repeat,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabCatSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-cat-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-cat-scene{to{translate:0 131px;opacity:0}}}</style>"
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
      line("M-135 -180H135M-135 180H135", H, 11),
      shape("M-125 -168H125L-125 168H125Z", F, W, 3),
      shape("M0 0L" + v + " -" + v * 1.34 + "H-" + v + "Z", A),
      shape("M-120 164Q0 " + (22 + t * 136) + " 120 164", H),
      repeat(10, (i) => animate(circle(0, 6, 3, W), i * 0.28)),
    ) +
    "</svg>"
  );
}
export function LabCatScene({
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
      encodeURIComponent(LabCatSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-cat-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>67 / {en ? "Focus" : "Cát Thời Gian"}</small>
        <label>
          <span>{en ? "Sand" : "Cát còn lại"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Sand" : "Cát còn lại"}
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
