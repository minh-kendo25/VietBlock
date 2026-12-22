import React from "react";
import {
  group,
  repeat,
  animate,
  rect,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabNguDieuSceneArt(v = 228, motion = true) {
  const t = (v - 100) / 210;
  const [K, I, A, H] = ["#143637", "#f7f2e1", "#98ded1", "#ff9156"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-ngu-dieu-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-ngu-dieu-scene{35%{scale:1 .24}62%{scale:1 .91}}}</style>"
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
      repeat(48, (i, u) =>
        animate(
          rect(
            -193 + 8 * i,
            -25 - 134 * t * S(i * 0.32) ** 2,
            6,
            50 + 268 * t * S(i * 0.32) ** 2,
            3,
            F,
          ),
          u,
        ),
      ),
      line(
        samplePath((x) => [380 * x - 190, 70 * C(10 * x) * t]),
        H,
        6,
      ),
    ) +
    "</svg>"
  );
}
export function LabNguDieuScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(228, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNguDieuSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-ngu-dieu-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>35 / {en ? "Pitch" : "Ngữ Điệu"}</small>
        <label>
          <span>{en ? "Pitch" : "Cao độ"}</span>
          <output>{value} Hz</output>
          <input
            type="range"
            aria-label={en ? "Pitch" : "Cao độ"}
            min={100}
            max={310}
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
