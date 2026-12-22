import React from "react";
import {
  group,
  ellipse,
  repeat,
  rect,
  animate,
  shape,
  line,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabMatOngSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#101624", "#eef6ff", "#66cfff", "#ffd476"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-mat-ong-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-mat-ong-scene{62%{translate:0 63px;scale:.7 1.5}}}</style>"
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
      ellipse(0, 160, 151, 34, H),
      repeat(5, (i) => rect(-99, -174 + i * 29, 198, 26, 13, F, H, 3)),
      animate(shape("M-49 -36Q0 0 -18 72Q0 114 18 72Q0 0 49 -36", H)),
      line("M0 -29V158", H, 4 + 25 * t),
    ) +
    "</svg>"
  );
}
export function LabMatOngScene({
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
      encodeURIComponent(LabMatOngSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-mat-ong-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>80 / {en ? "Honey" : "Mật Vàng"}</small>
        <label>
          <span>{en ? "Thickness" : "Độ sánh"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Thickness" : "Độ sánh"}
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
