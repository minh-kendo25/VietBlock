import React from "react";
import { group, repeat, animate, line, circle, useOptic } from "./optic-frame";

export function LabNeuronSceneArt(v = 64, motion = true) {
  const t = (v - 15) / 80;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-neuron-scene " +
      (6.8 - 6 * t) +
      "s ease-in-out infinite}@keyframes lab-neuron-scene{0%,100%{stroke-dasharray:2 11}52%{stroke-dasharray:64 3}}}</style>"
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
      repeat(13, (i) =>
        group(
          "rotate(" + i * 137 + ")",
          animate(
            line(
              "M0 0L30 -71L-13 -116L21 -188M-13 -116L-53 -153",
              A,
              2 + t * 4,
            ),
            i * 0.15,
          ),
          circle(21, -188, 12, F),
        ),
      ),
      circle(0, 0, 44, H),
    ) +
    "</svg>"
  );
}
export function LabNeuronScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(64, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNeuronSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-neuron-scene vb-optic"
      data-mode="3"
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
        <small>74 / {en ? "Neurons" : "Tia Nghĩ"}</small>
        <label>
          <span>{en ? "Pulse" : "Tốc độ xung"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Pulse" : "Tốc độ xung"}
            min={15}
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
