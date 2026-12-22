import React from "react";
import { group, circle, repeat, animate, useOptic } from "./optic-frame";

export function LabDemEmSceneArt(v = 60, motion = true) {
  const t = (v - 5) / 90;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dem-em-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-dem-em-scene{33%{scale:1.8;opacity:.33}75%{opacity:.13}}}</style>"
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
      circle(0, 0, 184, F),
      circle(-35, -16, 124, W),
      circle(68 - 68 * t, -61, 117, K),
      repeat(26, (i) =>
        animate(
          circle(S(i * 2.39) * 206, C(i * 2.39) * 180, 2 + (i % 5), H),
          i * 0.21,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabDemEmScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(60, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDemEmSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dem-em-scene vb-optic"
      data-mode="3"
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
        <small>14 / {en ? "Bedtime" : "Đêm Êm"}</small>
        <label>
          <span>{en ? "Dimmer" : "Độ tối"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Dimmer" : "Độ tối"}
            min={5}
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
