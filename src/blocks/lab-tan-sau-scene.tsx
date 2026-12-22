import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  rect,
  useOptic,
} from "./optic-frame";

export function LabTanSauSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-tan-sau-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-tan-sau-scene{26%{scale:1 .48}67%{scale:1 1.24}}}</style>"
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
      repeat(26, (i, u) =>
        animate(
          line(
            samplePath((x) => [
              x * 440 - 220,
              (t + 0.3) * 137 * S(10 * x + i * 0.14) * S(x * 3.14) +
                u * 88 -
                44,
            ]),
            i % 4 ? F : A,
            3,
          ),
          u * 2,
        ),
      ),
      rect(-9, -181, 18, 362, 9, D),
      rect(-35, 88 - t * 234, 70, 34, 12, W),
    ) +
    "</svg>"
  );
}
export function LabTanSauScene({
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
      encodeURIComponent(LabTanSauSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tan-sau-scene vb-optic"
      data-mode="0"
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
        <small>11 / {en ? "Deep mix" : "Tần Sâu"}</small>
        <label>
          <span>{en ? "Amplitude" : "Biên độ"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Amplitude" : "Biên độ"}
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
