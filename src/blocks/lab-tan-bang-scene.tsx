import React from "react";
import { group, shape, repeat, animate, line, useOptic } from "./optic-frame";

export function LabTanBangSceneArt(v = 65, motion = true) {
  const t = (v - 10) / 90;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-tan-bang-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-tan-bang-scene{50%{scale:.75 1;translate:11px 7px}}}</style>"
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
        "M-185 0L-72 -138L-24 -86L40 -185L185 0L0 " + (41 + t * 172) + "Z",
        F,
        W,
        3,
      ),
      shape("M40 -185L-10 0H185Z", D),
      repeat(7, (i) =>
        animate(line("M-206 " + i * 17 + "h412", A, 2), i * 0.27),
      ),
    ) +
    "</svg>"
  );
}
export function LabTanBangScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(65, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabTanBangSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tan-bang-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>70 / {en ? "Glacier" : "Băng Tan"}</small>
        <label>
          <span>{en ? "Ice extent" : "Băng còn lại"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Ice extent" : "Băng còn lại"}
            min={10}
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
