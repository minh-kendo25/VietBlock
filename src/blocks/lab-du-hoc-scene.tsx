import React from "react";
import { group, repeat, animate, rect, circle, useOptic } from "./optic-frame";

export function LabDuHocSceneArt(v = 8, motion = true) {
  const t = (v - 1) / 11;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-du-hoc-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-du-hoc-scene{71%{translate:0 -14px;scale:.94 1.05}}}</style>"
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
      repeat(v, (i) =>
        group(
          "rotate(" + (-19 + (36 * i) / v) + ")",
          animate(rect(-118, -161, 236, 322, 11, F, A, 2), i * 0.1),
        ),
      ),
      repeat(6, (i) => rect(-88, -91 + 33 * i, i === 5 ? 105 : 175, 7, 2, A)),
      circle(68, 103, 28, H),
    ) +
    "</svg>"
  );
}
export function LabDuHocScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(8, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDuHocSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-du-hoc-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>36 / {en ? "Admissions" : "Mở Lối"}</small>
        <label>
          <span>{en ? "Pages" : "Trang hồ sơ"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Pages" : "Trang hồ sơ"}
            min={1}
            max={12}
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
