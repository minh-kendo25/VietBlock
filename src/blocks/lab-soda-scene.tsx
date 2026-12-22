import React from "react";
import {
  group,
  shape,
  line,
  ellipse,
  repeat,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabSodaSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-soda-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-soda-scene{0%{translate:0 32px;opacity:0}36%{opacity:1}100%{translate:0 -112px;opacity:0}}}</style>"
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
      shape("M-128 -156H128L93 196H-93Z", F, A, 5),
      line("M24 84L93 -201H174", H, 15),
      ellipse(0, -83, 117, 23, D),
      repeat(8 + 29 * t, (i) =>
        animate(
          circle(S(i * 12) * 79, C(i * 9) * 100 + 38, 3 + (i % 10), D, W, 2),
          i * 0.13,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabSodaScene({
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
      encodeURIComponent(LabSodaSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-soda-scene vb-optic"
      data-mode="2"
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
        <small>43 / {en ? "Soda" : "Sủi"}</small>
        <label>
          <span>{en ? "Fizz" : "Độ sủi"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Fizz" : "Độ sủi"}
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
