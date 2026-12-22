import React from "react";
import { group, ellipse, shape, animate, line, useOptic } from "./optic-frame";

export function LabBongRamSceneArt(v = 11, motion = true) {
  const t = (v - 3) / 13;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-bong-ram-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-bong-ram-scene{47%{stroke-dasharray:14 8;stroke-dashoffset:22}}}</style>"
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
      ellipse(0, 71, 117 + v * 6, 64, H),
      shape("M-130 70L-95 -104Q0 -151 95 -104L130 70Q0 124 -130 70", F, W, 3),
      animate(line("M-119 21Q0 58 119 21", A, 27)),
    ) +
    "</svg>"
  );
}
export function LabBongRamScene({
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
      encodeURIComponent(LabBongRamSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-bong-ram-scene vb-optic"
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
        <small>84 / {en ? "Hats" : "Bóng Râm"}</small>
        <label>
          <span>{en ? "Brim" : "Vành mũ"}</span>
          <output>{value} cm</output>
          <input
            type="range"
            aria-label={en ? "Brim" : "Vành mũ"}
            min={3}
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
