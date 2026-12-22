import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  shape,
  circle,
  rect,
  useOptic,
} from "./optic-frame";

export function LabXeDienSceneArt(v = 85, motion = true) {
  const t = (v - 0) / 140;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-xe-dien-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-xe-dien-scene{0%{translate:32px;opacity:0}32%{opacity:1}100%{translate:-132px;opacity:0}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><radialGradient id="glass" cx=".68" cy=".25" r=".88"><stop stop-color="' +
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
      repeat(16, (i) =>
        animate(
          line("M-216 " + (20 + i * 7) + "h" + (55 + t * 132), A, 3),
          0.08 * i,
        ),
      ),
      shape(
        "M-194 85L-175 14L-107 -10L-42 -73H85L157 3L200 33V96H-194Z",
        F,
        A,
        4,
      ),
      shape("M-78 -7L-29 -59H71L131 -7Z", D),
      repeat(2, (i) =>
        group(
          "translate(" + (i ? 123 : -122) + " 87)",
          circle(0, 0, 45, K, W, 4),
          circle(0, 0, 20, A),
        ),
      ),
      rect(145, 27, 47, 14, 7, H),
    ) +
    "</svg>"
  );
}
export function LabXeDienScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(85, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabXeDienSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-xe-dien-scene vb-optic"
      data-mode="2"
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
        <small>28 / {en ? "Electric car" : "Lướt"}</small>
        <label>
          <span>{en ? "Speed" : "Tốc độ"}</span>
          <output>{value} km/h</output>
          <input
            type="range"
            aria-label={en ? "Speed" : "Tốc độ"}
            min={0}
            max={140}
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
