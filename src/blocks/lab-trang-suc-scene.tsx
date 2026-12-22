import React from "react";
import {
  group,
  circle,
  repeat,
  animate,
  shape,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabTrangSucSceneArt(v = 11, motion = true) {
  const t = (v - 4) / 12;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-trang-suc-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-trang-suc-scene{24%{fill:white;fill-opacity:.71}}}</style>"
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
      circle(0, 0, 185, N, H, 9),
      repeat(v, (i) =>
        group(
          "rotate(" + (i * 360) / v + ")",
          animate(shape("M0 -166L72 -85L0 0L-72 -83Z", F, W, 2), i * 0.22),
        ),
      ),
      circle(0, 0, 30, W),
    ) +
    "</svg>"
  );
}
export function LabTrangSucScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(11, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabTrangSucSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-trang-suc-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>82 / {en ? "Jewelry" : "Mặt Cắt"}</small>
        <label>
          <span>{en ? "Facets" : "Số mặt"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Facets" : "Số mặt"}
            min={4}
            max={16}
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
