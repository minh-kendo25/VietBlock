import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  circle,
  useOptic,
} from "./optic-frame";

export function LabKhongKhiSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#101624", "#eef6ff", "#66cfff", "#ffd476"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-khong-khi-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-khong-khi-scene{to{stroke-dashoffset:-218;stroke-dasharray:128 90}}}</style>"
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
      repeat(14, (i) =>
        animate(
          line(
            samplePath((x) => [
              x * 418 - 209,
              S(5 * x + i * 0.24) * 44 + i * 18 - 112,
            ]),
            F,
            4,
          ),
          i * 0.2,
        ),
      ),
      repeat(v, (i) =>
        circle(S(i * 53) * 205, C(i * 72) * 140, 2 + (i % 6), H),
      ),
    ) +
    "</svg>"
  );
}
export function LabKhongKhiScene({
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
      encodeURIComponent(LabKhongKhiSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-khong-khi-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>72 / {en ? "Air" : "Không Khí"}</small>
        <label>
          <span>{en ? "Particles" : "Bụi mô phỏng"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Particles" : "Bụi mô phỏng"}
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
