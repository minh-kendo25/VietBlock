import React from "react";
import {
  group,
  shape,
  repeat,
  animate,
  ellipse,
  useOptic,
} from "./optic-frame";

export function LabMeoSceneArt(v = 10, motion = true) {
  const t = (v - -45) / 90;
  const [K, I, A, H] = ["#143637", "#f7f2e1", "#98ded1", "#ff9156"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-meo-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-meo-scene{0%,43%,52%,100%{scale:1}48%{scale:1 .05}}}</style>"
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
      shape(
        "M-163 -162L-67 -99Q0 -117 67 -99L163 -162L171 31Q140 145 0 145Q-140 145 -171 31Z",
        F,
        A,
        4,
      ),
      repeat(2, (i) =>
        group(
          "translate(" + (i ? 76 : -76) + " -3)",
          animate(ellipse(0, 0, 46, 34, W)),
          ellipse(22 * t - 11, 0, 13, 28, K),
        ),
      ),
      shape("M-17 54H17L0 71Z", H),
    ) +
    "</svg>"
  );
}
export function LabMeoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(10, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabMeoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-meo-scene vb-optic"
      data-mode="2"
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
        <small>58 / {en ? "Cats" : "Mèo Nhà"}</small>
        <label>
          <span>{en ? "Gaze" : "Hướng nhìn"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Gaze" : "Hướng nhìn"}
            min={-45}
            max={45}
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
