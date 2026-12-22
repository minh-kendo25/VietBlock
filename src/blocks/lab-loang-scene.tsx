import React from "react";
import {
  group,
  repeat,
  animate,
  ellipse,
  circle,
  useOptic,
} from "./optic-frame";

export function LabLoangSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#28211f", "#fff7dd", "#f97843", "#d7ba89"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-loang-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-loang-scene{51%{scale:1.21 .77;opacity:.45;translate:5px -12px}}}</style>"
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
      repeat(38, (i, u) =>
        animate(
          ellipse(
            (95 + t * 63) * S(i * 3),
            128 * C(i * 0.44),
            12 + i,
            28 + i,
            i % 3 ? F : A,
          ),
          u * 3,
        ),
      ),
      repeat(13, (i) => circle(192 * S(i), 194 * C(i), (i % 8) + 1, H)),
    ) +
    "</svg>"
  );
}
export function LabLoangScene({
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
      encodeURIComponent(LabLoangSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-loang-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>33 / {en ? "Ink wash" : "Loang"}</small>
        <label>
          <span>{en ? "Ink spread" : "Độ loang"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Ink spread" : "Độ loang"}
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
