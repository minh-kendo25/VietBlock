import React from "react";
import { group, shape, repeat, animate, circle, useOptic } from "./optic-frame";

export function LabNhaLaSceneArt(v = 66, motion = true) {
  const t = (v - 20) / 75;
  const [K, I, A, H] = ["#28211f", "#fff7dd", "#f97843", "#d7ba89"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-nha-la-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-nha-la-scene{0%,100%{opacity:.05;scale:.32}63%{opacity:.94;translate:0 22px}}}</style>"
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
      shape("M-75 -164H75L170 56L121 156H-121L-170 56Z", F, A, 3),
      shape("M-145 52L-26 86L145 52L116 141H-116Z", A),
      repeat(7, (i) =>
        group(
          "translate(0 99) rotate(" + (i * 18 - 54) + ")",
          shape("M0 0Q-55 -84 0 -153Q53 -95 0 0", i % 2 ? H : F),
        ),
      ),
      repeat(5 + t * 20, (i) =>
        animate(
          circle(S(i * 31) * 91, C(i * 4) * 118, 3 + (i % 6), W),
          i * 0.22,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabNhaLaScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(66, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNhaLaSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-nha-la-scene vb-optic"
      data-mode="4"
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
        <small>25 / {en ? "Terrarium" : "Vườn Kín"}</small>
        <label>
          <span>{en ? "Humidity" : "Độ ẩm"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Humidity" : "Độ ẩm"}
            min={20}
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
