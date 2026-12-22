import React from "react";
import {
  group,
  rect,
  animate,
  shape,
  repeat,
  ellipse,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabSerumSceneArt(v = 64, motion = true) {
  const t = (v - 15) / 80;
  const [K, I, A, H] = ["#28211f", "#fff7dd", "#f97843", "#d7ba89"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-serum-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-serum-scene{0%{scale:.43;opacity:.15}73%{translate:0 43px}100%{scale:1.5 .27;translate:0 100px;opacity:0}}}</style>"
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
      rect(-44, -217, 88, 105, 32, A),
      rect(-18, -131, 36, 91, 11, F, A, 3),
      animate(
        shape(
          "M0 -46Q" + 140 * t + " 90 0 100Q" + -140 * t + " 90 0 -46",
          F,
          W,
          4,
        ),
      ),
      repeat(4, (i) => ellipse(0, 151, 68 + 35 * i, 12 + 9 * i, N, A, 2)),
    ) +
    "</svg>"
  );
}
export function LabSerumScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(64, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabSerumSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-serum-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>56 / {en ? "Serum" : "Giọt Mềm"}</small>
        <label>
          <span>{en ? "Drop" : "Kích thước giọt"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Drop" : "Kích thước giọt"}
            min={15}
            max={95}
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
