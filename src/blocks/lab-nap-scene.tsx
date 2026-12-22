import React from "react";
import { group, rect, repeat, animate, shape, useOptic } from "./optic-frame";

export function LabNapSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-nap-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-nap-scene{16%{scale:.84 .91;opacity:.66}}}</style>"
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
      rect(-121, -181, 242, 362, 44, F, A, 4),
      rect(-40, -200, 80, 20, 5, A),
      repeat(8, (i) =>
        animate(
          rect(-94, 132 - i * 39, 188, 29, 9, i < Math.round(t * 8) ? A : D),
          i * 0.23,
        ),
      ),
      shape("M18 -96L-64 12H-5L-27 99L69 -12H11Z", W, K, 3),
    ) +
    "</svg>"
  );
}
export function LabNapScene({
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
      encodeURIComponent(LabNapSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-nap-scene vb-optic"
      data-mode="2"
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
        <small>23 / {en ? "Charging" : "Nạp"}</small>
        <label>
          <span>{en ? "Charge" : "Dung lượng"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Charge" : "Dung lượng"}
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
