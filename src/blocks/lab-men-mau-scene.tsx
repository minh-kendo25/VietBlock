import React from "react";
import {
  group,
  shape,
  repeat,
  animate,
  rect,
  ellipse,
  useOptic,
} from "./optic-frame";

export function LabMenMauSceneArt(v = 59, motion = true) {
  const t = (v - 10) / 80;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-men-mau-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-men-mau-scene{47%{scale:1 1.19;translate:0 18px}}}</style>"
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
      shape(
        "M-66 -170H66Q34 -90 124 -38Q177 72 82 179H-82Q-177 72 -124 -38Q-34 -90 -66 -170",
        F,
        A,
        4,
      ),
      repeat(9, (i) =>
        animate(
          rect(-63 + i * 14, -139, 13, 40 + t * (112 + 66 * C(i)), 7, H),
          0.3 * i,
        ),
      ),
      ellipse(0, -170, 74, 13, A),
    ) +
    "</svg>"
  );
}
export function LabMenMauScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(59, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabMenMauSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-men-mau-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>31 / {en ? "Glaze" : "Men Chảy"}</small>
        <label>
          <span>{en ? "Flow" : "Độ chảy"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Flow" : "Độ chảy"}
            min={10}
            max={90}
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
