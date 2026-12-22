import React from "react";
import { group, repeat, animate, rect, line, useOptic } from "./optic-frame";

export function LabTaiCheSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#202718", "#e8ffdb", "#a6d457", "#f8a954"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-tai-che-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-tai-che-scene{53%{scale:.96 .46}}}</style>"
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
      repeat(7, (i, u) =>
        animate(
          rect(
            -136 + S(i) * 22,
            u * (301 - 194 * t) - 151 + t * 97,
            271,
            44 - t * 23,
            13,
            i % 2 ? F : A,
            W,
            2,
          ),
          u * 0.98,
        ),
      ),
      line("M-160 -190H160M-160 190H160", H, 9),
    ) +
    "</svg>"
  );
}
export function LabTaiCheScene({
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
      encodeURIComponent(LabTaiCheSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tai-che-scene vb-optic"
      data-mode="0"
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
        <small>71 / {en ? "Recycling" : "Vòng Đời"}</small>
        <label>
          <span>{en ? "Compression" : "Lực nén"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Compression" : "Lực nén"}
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
