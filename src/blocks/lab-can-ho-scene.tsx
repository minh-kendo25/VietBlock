import React from "react";
import {
  group,
  rect,
  circle,
  shape,
  repeat,
  animate,
  line,
  useOptic,
} from "./optic-frame";

export function LabCanHoSceneArt(v = 15, motion = true) {
  const t = (v - 6) / 14;
  const [K, I, A, H] = ["#202718", "#e8ffdb", "#a6d457", "#f8a954"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-can-ho-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-can-ho-scene{42%{scale:1 .38;opacity:.43}}}</style>"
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
      rect(-180, -195, 360, 390, 14, F, A, 4),
      circle(258 * t - 129, -38 - 97 * S(t * 3.14), 54, H),
      shape("M-178 76L-70 -23L22 52L88 -65L178 46V195H-178Z", A),
      repeat(7, (i) =>
        animate(
          rect(-175, -172 + i * 46, 350, 24 * (1 - t) + 3, 2, W),
          i * 0.16,
        ),
      ),
      line("M0 -195V195M-179 9H179", A, 9),
    ) +
    "</svg>"
  );
}
export function LabCanHoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(15, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabCanHoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-can-ho-scene vb-optic"
      data-mode="3"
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
        <small>09 / {en ? "Apartment" : "Căn Hộ 07"}</small>
        <label>
          <span>{en ? "Daylight" : "Giờ trong ngày"}</span>
          <output>{value} h</output>
          <input
            type="range"
            aria-label={en ? "Daylight" : "Giờ trong ngày"}
            min={6}
            max={20}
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
