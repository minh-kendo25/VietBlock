import React from "react";
import { group, line, animate, circle, shape, useOptic } from "./optic-frame";

export function LabChamBongSceneArt(v = 43, motion = true) {
  const t = (v - 8) / 57;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-cham-bong-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-cham-bong-scene{0%,100%{translate:-121px 84px}50%{translate:84px 45px}}}</style>"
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
      line("M-212 142Q0 " + (-125 - 310 * t) + " 212 142", A, 4),
      line("M-215 157H212V-11H128V157", F, 12),
      animate(circle(0, 8 - 155 * t, 43, F, A, 4)),
      shape("M0 -20L20 -5L10 17H-10L-20 -5Z", A),
    ) +
    "</svg>"
  );
}
export function LabChamBongScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(43, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabChamBongSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-cham-bong-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>37 / {en ? "Football" : "Chạm Bóng"}</small>
        <label>
          <span>{en ? "Loft" : "Độ bổng"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Loft" : "Độ bổng"}
            min={8}
            max={65}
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
