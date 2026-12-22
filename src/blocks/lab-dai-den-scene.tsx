import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabDaiDenSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dai-den-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-dai-den-scene{from{stroke-dasharray:18 6}50%{stroke-dasharray:39 7}to{stroke-dashoffset:-180;stroke-dasharray:18 6}}}</style>"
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
      repeat(6, (i) =>
        animate(
          line(
            samplePath((x) => [x * 408 - 204, 117 * S(5 * x + i * 0.4)]),
            i % 2 ? A : H,
            2 + 9 * t,
          ),
          i * 0.31,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabDaiDenScene({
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
      encodeURIComponent(LabDaiDenSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dai-den-scene vb-optic"
      data-mode="4"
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
        <small>85 / {en ? "LED" : "Dải Đèn"}</small>
        <label>
          <span>{en ? "Brightness" : "Cường độ"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Brightness" : "Cường độ"}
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
