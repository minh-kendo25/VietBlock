import React from "react";
import {
  group,
  repeat,
  line,
  animate,
  ellipse,
  circle,
  shape,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabBoHoaSceneArt(v = 63, motion = true) {
  const t = (v - 5) / 95;
  const [K, I, A, H] = ["#143637", "#f7f2e1", "#98ded1", "#ff9156"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-bo-hoa-scene " +
      4.82 +
      "s linear infinite}@keyframes lab-bo-hoa-scene{55%{scale:1.06;rotate:7deg}}}</style>"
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
      repeat(7, (i) =>
        group(
          "translate(" + S(i * 2.4) * 109 + " " + (-62 + C(i * 2.4) * 92) + ")",
          line("M0 0L" + -S(i * 2.4) * 109 + " 218", A, 3),
          animate(
            repeat(6, (j) =>
              group(
                "rotate(" + 60 * j + ")",
                ellipse(0, -24, 17, 14 + 26 * t, i % 2 ? H : A),
              ),
            ),
            i * 0.21,
          ),
          circle(0, 0, 15, W),
        ),
      ),
      shape("M-119 40H119L34 194H-34Z", F, W, 2),
    ) +
    "</svg>"
  );
}
export function LabBoHoaScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(63, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabBoHoaSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-bo-hoa-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>27 / {en ? "Bouquet" : "Một Bó"}</small>
        <label>
          <span>{en ? "Bloom" : "Độ nở"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Bloom" : "Độ nở"}
            min={5}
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
