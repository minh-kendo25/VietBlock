import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  shape,
  circle,
  useOptic,
} from "./optic-frame";

export function LabDuLuonSceneArt(v = 60, motion = true) {
  const t = (v - 5) / 90;
  const [K, I, A, H] = ["#101624", "#eef6ff", "#66cfff", "#ffd476"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-du-luon-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-du-luon-scene{45%{translate:6px;opacity:.45}}}</style>"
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
      repeat(17, (i, u) =>
        animate(
          line(
            "M" +
              (u * 364 - 182) +
              " " +
              (-62 - t * 110 * S(u * 3.14)) +
              "L9 124",
            A,
            2,
          ),
          u * 0.65,
        ),
      ),
      shape(
        "M-192 -50Q0 " + (-145 - 168 * t) + " 192 -50Q0 -120 -192 -50",
        F,
        A,
        5,
      ),
      circle(10, 141, 18, H),
    ) +
    "</svg>"
  );
}
export function LabDuLuonScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(60, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDuLuonSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-du-luon-scene vb-optic"
      data-mode="0"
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
        <small>41 / {en ? "Paragliding" : "Dù Lượn"}</small>
        <label>
          <span>{en ? "Tension" : "Độ căng"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Tension" : "Độ căng"}
            min={5}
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
