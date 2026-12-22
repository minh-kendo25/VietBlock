import React from "react";
import {
  group,
  line,
  shape,
  repeat,
  animate,
  ellipse,
  useOptic,
} from "./optic-frame";

export function LabTuiGapSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-tui-gap-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-tui-gap-scene{55%{scale:.67 1;opacity:.78}}}</style>"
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
      line("M-83 -27V-104A83 83 0 0 1 83 -104V-27", A, 22),
      shape("M-154 -78H154L189 161H-189Z", F, A, 5),
      repeat(7, (i) =>
        animate(
          shape("M" + (-149 + i * 45) + " -64l-15 210 40 -24Z", i % 2 ? H : A),
          i * 0.19,
        ),
      ),
      ellipse(0, -72, 151, 7 + t * 36, A),
      ellipse(0, -72, 130, 4 + t * 22, D),
    ) +
    "</svg>"
  );
}
export function LabTuiGapScene({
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
      encodeURIComponent(LabTuiGapSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tui-gap-scene vb-optic"
      data-mode="4"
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
        <small>20 / {en ? "Bags" : "Túi Gấp"}</small>
        <label>
          <span>{en ? "Opening" : "Độ mở"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Opening" : "Độ mở"}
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
