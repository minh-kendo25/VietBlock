import React from "react";
import { group, repeat, animate, rect, circle, useOptic } from "./optic-frame";

export function LabPhaLeSceneArt(v = 767, motion = true) {
  const t = (v - 90) / 1110;
  const [K, I, A, H] = ["#101624", "#eef6ff", "#66cfff", "#ffd476"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-pha-le-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-pha-le-scene{13%{translate:0 33px;opacity:.6}28%{translate:0 -12px}}}</style>"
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
      repeat(13, (i, u) =>
        group(
          "translate(" + (u * 385 - 193) + " 0)",
          animate(
            rect(
              -13,
              -105 - 60 * C(i * 0.6),
              26,
              210 + t * 75,
              12,
              i % 2 ? F : H,
              A,
              2,
            ),
            i * 0.17,
          ),
          circle(0, -88 - 60 * C(i * 0.6), 6, W),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabPhaLeScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(767, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabPhaLeSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-pha-le-scene vb-optic"
      data-mode="4"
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
        <small>10 / {en ? "Crystal" : "Pha Lê"}</small>
        <label>
          <span>{en ? "Sustain" : "Độ ngân"}</span>
          <output>{value} ms</output>
          <input
            type="range"
            aria-label={en ? "Sustain" : "Độ ngân"}
            min={90}
            max={1200}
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
