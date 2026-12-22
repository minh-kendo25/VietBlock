import React from "react";
import {
  group,
  rect,
  repeat,
  line,
  animate,
  circle,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabNetChuSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-net-chu-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-net-chu-scene{0%{stroke-dasharray:20 1200}75%,100%{stroke-dasharray:1200 0}}}</style>"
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
      rect(-182, -202, 364, 404, 8, F, A, 3),
      repeat(7, (i) => line("M-160 " + (-139 + i * 47) + "h320", D, 1)),
      animate(
        group(
          "scale(" + (0.5 + t * 0.5) + ")",
          line("M-115 -111H105V114H-115V-111M-115 0H105M0 -111V113", A, 21),
        ),
      ),
      circle(132, 148, 22, H),
    ) +
    "</svg>"
  );
}
export function LabNetChuScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(61, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNetChuSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-net-chu-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>34 / {en ? "Writing" : "Nét Chữ"}</small>
        <label>
          <span>{en ? "Strokes" : "Tiến độ nét"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Strokes" : "Tiến độ nét"}
            min={0}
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
