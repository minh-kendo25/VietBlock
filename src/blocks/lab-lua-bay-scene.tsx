import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabLuaBaySceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-lua-bay-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-lua-bay-scene{36%{translate:0 -22px;scale:1 .93}68%{translate:0 16px;scale:1 1.07}}}</style>"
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
      repeat(36, (i, u) =>
        animate(
          line(
            samplePath((x) => [
              x * 372 - 186 + 24 * S(x * 6 + u * 3),
              u * 250 - 131 + (47 + 65 * t) * S(6 * x + u * 4),
            ]),
            i % 3 ? F : A,
            8,
          ),
          u * 2.6,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabLuaBayScene({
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
      encodeURIComponent(LabLuaBaySceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-lua-bay-scene vb-optic"
      data-mode="3"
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
        <small>19 / {en ? "Silk" : "Lụa Bay"}</small>
        <label>
          <span>{en ? "Drape" : "Độ rủ"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Drape" : "Độ rủ"}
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
