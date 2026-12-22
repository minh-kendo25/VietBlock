import React from "react";
import { group, repeat, animate, rect, useOptic } from "./optic-frame";

export function LabDanTreSceneArt(v = 13, motion = true) {
  const t = (v - 4) / 14;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dan-tre-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-dan-tre-scene{35%{scale:.72 1;opacity:.55}}}</style>"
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
        "rotate(15)",
        repeat(v, (i, u) =>
          repeat(v, (j, h) =>
            animate(
              rect(
                u * 302 - 151,
                h * 302 - 151,
                302 / v - 1,
                302 / v - 1,
                3,
                (i + j) % 2 ? F : H,
              ),
              0.09 * (i + j),
            ),
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabDanTreScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(13, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDanTreSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dan-tre-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>61 / {en ? "Basketry" : "Đan Tre"}</small>
        <label>
          <span>{en ? "Strands" : "Số nan"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Strands" : "Số nan"}
            min={4}
            max={18}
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
