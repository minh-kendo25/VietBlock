import React from "react";
import {
  group,
  line,
  samplePath,
  shape,
  animate,
  useOptic,
} from "./optic-frame";

export function LabDieuSceneArt(v = 74, motion = true) {
  const t = (v - 2) / 118;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dieu-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-dieu-scene{50%{transform:skewY(14deg);fill-opacity:.46}}}</style>"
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
      line(
        samplePath((x) => [x * 160 - 44 * S(x * 5) - 92, 202 - x * 320]),
        W,
        3,
      ),
      group(
        "translate(98 " + (-28 - t * 75) + ") rotate(19)",
        shape("M0 -98L92 -12L0 130L-92 -12Z", F, A, 3),
        animate(shape("M0 -98L92 -12L0 130Z", H)),
      ),
    ) +
    "</svg>"
  );
}
export function LabDieuScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(74, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDieuSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dieu-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>65 / {en ? "Kites" : "Cánh Diều"}</small>
        <label>
          <span>{en ? "Line length" : "Dây diều"}</span>
          <output>{value} m</output>
          <input
            type="range"
            aria-label={en ? "Line length" : "Dây diều"}
            min={2}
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
