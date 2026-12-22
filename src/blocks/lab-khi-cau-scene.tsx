import React from "react";
import {
  group,
  repeat,
  animate,
  ellipse,
  line,
  rect,
  useOptic,
} from "./optic-frame";

export function LabKhiCauSceneArt(v = 71, motion = true) {
  const t = (v - 25) / 75;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-khi-cau-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-khi-cau-scene{25%{scale:1.04 .98}78%{fill-opacity:.66}}}</style>"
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
      group(
        "scale(" + (0.6 + t * 0.44) + ")",
        repeat(9, (i) =>
          animate(
            ellipse(0, -69, 149 - i * 16, 132, i % 2 ? H : F, A, 2),
            0.17 * i,
          ),
        ),
        line("M-63 51L-30 132H30L63 51", A, 6),
        rect(-39, 129, 78, 50, 8, F),
      ),
    ) +
    "</svg>"
  );
}
export function LabKhiCauScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(71, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabKhiCauSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-khi-cau-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>42 / {en ? "Balloon" : "Rực Trời"}</small>
        <label>
          <span>{en ? "Inflation" : "Thể tích"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Inflation" : "Thể tích"}
            min={25}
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
