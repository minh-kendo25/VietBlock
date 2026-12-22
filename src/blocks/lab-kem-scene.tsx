import React from "react";
import { group, shape, repeat, animate, circle, useOptic } from "./optic-frame";

export function LabKemSceneArt(v = 3, motion = true) {
  const t = (v - 1) / 4;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-kem-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-kem-scene{28%{translate:0 -13px}41%{scale:1.06 .83}}}</style>"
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
      shape("M-79 43H79L0 213Z", H, W, 4),
      repeat(v, (i) =>
        animate(
          circle(50 * S(i * 3.8), 21 - i * 38, 65, [A, W, F][i % 3], H, 3),
          i * 0.23,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabKemScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(3, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabKemSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-kem-scene vb-optic"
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
        <small>81 / {en ? "Gelato" : "Mát Lạnh"}</small>
        <label>
          <span>{en ? "Scoops" : "Số viên"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Scoops" : "Số viên"}
            min={1}
            max={5}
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
