import React from "react";
import {
  group,
  ellipse,
  repeat,
  animate,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabSuoiAmSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-suoi-am-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-suoi-am-scene{0%{opacity:0;translate:0 29px}43%{opacity:1}100%{opacity:0;translate:10px -33px}}}</style>"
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
      ellipse(0, 95, 206, 88, F, A, 4),
      repeat(4, (i) => ellipse(0, 102, 148 - i * 26, 46 - i * 6, N, A, 3)),
      repeat(9, (i, u) =>
        animate(
          line(
            samplePath((x) => [
              (u - 0.5) * 224 + S(7 * x + i) * 19,
              88 - x * (137 + t * 170),
            ]),
            D,
            4 + (i % 4) * 4,
          ),
          u * 3,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabSuoiAmScene({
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
      encodeURIComponent(LabSuoiAmSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-suoi-am-scene vb-optic"
      data-mode="4"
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
        <small>15 / {en ? "Spa" : "Suối Ấm"}</small>
        <label>
          <span>{en ? "Steam" : "Hơi nước"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Steam" : "Hơi nước"}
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
