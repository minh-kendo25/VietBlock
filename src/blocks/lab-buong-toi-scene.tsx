import React from "react";
import { group, rect, animate, circle, repeat, useOptic } from "./optic-frame";

export function LabBuongToiSceneArt(v = 25, motion = true) {
  const t = (v - 1) / 39;
  const [K, I, A, H] = ["#101624", "#eef6ff", "#66cfff", "#ffd476"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-buong-toi-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-buong-toi-scene{68%{opacity:.42;scale:1.03}}}</style>"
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
      rect(-164, -194, 328, 388, 3, W),
      rect(-148, -174, 296, 284, 1, K),
      animate(circle(0, -36, 35 + t * 91, F)),
      repeat(12, (i) => rect(-141, 119 + i * 5, 282, 2, 1, H)),
    ) +
    "</svg>"
  );
}
export function LabBuongToiScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(25, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabBuongToiSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-buong-toi-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>49 / {en ? "Darkroom" : "Buồng Tối"}</small>
        <label>
          <span>{en ? "Exposure" : "Thời gian hiện ảnh"}</span>
          <output>{value} s</output>
          <input
            type="range"
            aria-label={en ? "Exposure" : "Thời gian hiện ảnh"}
            min={1}
            max={40}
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
