import React from "react";
import {
  group,
  rect,
  repeat,
  circle,
  animate,
  line,
  useOptic,
} from "./optic-frame";

export function LabBangTuSceneArt(v = 128, motion = true) {
  const t = (v - 0) / 210;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-bang-tu-scene " +
      3.08 +
      "s linear infinite}@keyframes lab-bang-tu-scene{to{rotate:360deg}}}</style>"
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
      group(
        "rotate(-9)",
        rect(-204, -145, 408, 290, 32, A),
        rect(-180, -119, 360, 180, 15, W),
        repeat(4, (i) => rect(-180, i * 17 - 16, 360, 17, 0, i % 2 ? H : F)),
        rect(-141, -71, 282, 94, 47, A),
        repeat(2, (i) =>
          group(
            "translate(" + (i ? 85 : -85) + " -24)",
            circle(0, 0, 24 + 24 * (i ? t : 1 - t), H),
            animate(
              repeat(6, (j) =>
                group("rotate(" + j * 60 + ")", rect(-4, -20, 8, 14, 2, W)),
              ),
            ),
          ),
        ),
        line("M-129 137L-90 85H90L129 137", D, 6),
      ),
    ) +
    "</svg>"
  );
}
export function LabBangTuScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(128, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabBangTuSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-bang-tu-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>12 / {en ? "Cassette" : "Băng Từ"}</small>
        <label>
          <span>{en ? "Playhead" : "Vị trí"}</span>
          <output>{value} s</output>
          <input
            type="range"
            aria-label={en ? "Playhead" : "Vị trí"}
            min={0}
            max={210}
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
