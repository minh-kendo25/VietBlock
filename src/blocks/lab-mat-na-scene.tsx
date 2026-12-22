import React from "react";
import {
  group,
  repeat,
  shape,
  ellipse,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabMatNaSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#143637", "#f7f2e1", "#98ded1", "#ff9156"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-mat-na-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-mat-na-scene{45%{scale:.15;opacity:.3}}}</style>"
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
      repeat(2, (i) =>
        group(
          "scale(" + (i ? 1 : -1) + " 1)",
          shape("M0 5Q83 -117 214 -92Q181 134 0 51", F, A, 3),
          ellipse(82, 4, 47, 20, K),
          repeat(9, (j) =>
            animate(
              circle(30 + j * 18, -49 - 29 * S(j * 0.24), 3 + 6 * t, H),
              j * 0.1,
            ),
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabMatNaScene({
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
      encodeURIComponent(LabMatNaSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-mat-na-scene vb-optic"
      data-mode="0"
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
        <small>66 / {en ? "Masks" : "Hóa Trang"}</small>
        <label>
          <span>{en ? "Glitter" : "Độ sáng"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Glitter" : "Độ sáng"}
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
