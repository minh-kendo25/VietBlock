import React from "react";
import {
  group,
  rect,
  repeat,
  animate,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabSonMaiSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-son-mai-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-son-mai-scene{from{stroke-dasharray:1 550}80%,to{stroke-dasharray:550 0}}}</style>"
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
      rect(-160, -180, 320, 360, 32, "#87252b", H, 4),
      repeat(24, (i, u) =>
        animate(
          line(
            samplePath((x) => [
              x * 314 - 157,
              92 * S(x * 4 + i * 0.11) + i * 5 - 66,
            ]),
            i % 3 ? H : F,
            1 + t * 4,
          ),
          u,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabSonMaiScene({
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
      encodeURIComponent(LabSonMaiSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-son-mai-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>62 / {en ? "Lacquer" : "Vàng Son"}</small>
        <label>
          <span>{en ? "Polishing" : "Lớp mài"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Polishing" : "Lớp mài"}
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
