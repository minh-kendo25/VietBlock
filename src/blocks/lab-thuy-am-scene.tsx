import React from "react";
import {
  group,
  repeat,
  animate,
  circle,
  shape,
  line,
  useOptic,
} from "./optic-frame";

export function LabThuyAmSceneArt(v = 316, motion = true) {
  const t = (v - 60) / 420;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-thuy-am-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-thuy-am-scene{0%,100%{opacity:.18}50%{scale:1.09;opacity:1}}}</style>"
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
      repeat(14, (i) => animate(circle(0, 0, 18 + i * 14, N, A, 2), i * 0.2)),
      group(
        "rotate(" + v * 1.6 + ")",
        shape("M0 0V-210L-140 -150Z", F),
        line("M0 0V-210", W, 3),
      ),
      repeat(7, (i) => circle(S(i * 3) * 145, C(i) * 155, 6, H)),
    ) +
    "</svg>"
  );
}
export function LabThuyAmScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(316, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabThuyAmSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-thuy-am-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>01 / {en ? "Sonar" : "Thủy Âm"}</small>
        <label>
          <span>{en ? "Frequency" : "Tần số"}</span>
          <output>{value} Hz</output>
          <input
            type="range"
            aria-label={en ? "Frequency" : "Tần số"}
            min={60}
            max={480}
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
