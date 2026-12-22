import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  shape,
  useOptic,
} from "./optic-frame";

export function LabMiSceneArt(v = 81, motion = true) {
  const t = (v - 20) / 100;
  const [K, I, A, H] = ["#202718", "#e8ffdb", "#a6d457", "#f8a954"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:50% 0%;transform-box:fill-box;animation:lab-mi-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-mi-scene{46%{transform:skewX(9deg);scale:1 1.12}}}</style>"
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
      repeat(11, (i) =>
        animate(
          line(
            samplePath((x) => [
              S(i + 21 * x) * (3 + t * 10) + i * 11 - 49,
              -164 + x * (207 + t * 45),
            ]),
            "#ffe38c",
            6,
          ),
          i * 0.09,
        ),
      ),
      shape(
        "M-185 28H185Q145 206 0 191Q-140 199 -185 28",
        "#174448",
        "#291d22",
        5,
      ),
      shape("M-180 37H180L173 63H-173Z", W),
      line("M-124 98Q-36 155 76 127", "#447970", 12),
      line("M-62 188H62", "#27192b", 14),
      line("M-84 -161L170 -204M-84 -143L196 -184", W, 8),
    ) +
    "</svg>"
  );
}
export function LabMiScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(81, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabMiSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-mi-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>79 / {en ? "Noodles" : "Kéo Sợi"}</small>
        <label>
          <span>{en ? "Length" : "Độ dài"}</span>
          <output>{value} cm</output>
          <input
            type="range"
            aria-label={en ? "Length" : "Độ dài"}
            min={20}
            max={120}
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
