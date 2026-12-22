import React from "react";
import {
  group,
  line,
  samplePath,
  repeat,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabParabolSceneArt(v = 2, motion = true) {
  const t = (v - -8) / 16;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-parabol-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-parabol-scene{28%{scale:1.6;opacity:.26}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="' +
    I +
    '"/><stop offset=".14" stop-color="' +
    A +
    '"/><stop offset=".42" stop-color="' +
    A +
    '" stop-opacity=".72"/><stop offset=".56" stop-color="' +
    I +
    '" stop-opacity=".33"/><stop offset=".61" stop-color="' +
    A +
    '" stop-opacity=".5"/><stop offset="1" stop-color="' +
    H +
    '"/></linearGradient></defs>' +
    style +
    group(
      "",
      line("M-203 0H203M0 -218V218", D, 2),
      line(
        samplePath((x) => [x * 388 - 194, -v * (x - 0.5) ** 2 * 97]),
        A,
        8,
      ),
      repeat(15, (i, u) =>
        animate(circle(u * 388 - 194, -v * (u - 0.5) ** 2 * 97, 8, H), u * 2),
      ),
    ) +
    "</svg>"
  );
}
export function LabParabolScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(2, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabParabolSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-parabol-scene vb-optic"
      data-mode="0"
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
        <small>76 / {en ? "Parabola" : "Đường Cong"}</small>
        <label>
          <span>{en ? "Coefficient" : "Hệ số a"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Coefficient" : "Hệ số a"}
            min={-8}
            max={8}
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
