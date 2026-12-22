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

export function LabVungNhietSceneArt(v = 26, motion = true) {
  const t = (v - 16) / 16;
  const [K, I, A, H] = ["#28211f", "#fff7dd", "#f97843", "#d7ba89"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-vung-nhiet-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-vung-nhiet-scene{32%{opacity:.36;transform:skewX(13deg)}}}</style>"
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
      repeat(9, (i) =>
        animate(
          line(
            samplePath((x) => [
              x * 364 - 182,
              55 * S(x * 8 + i * 0.48) + i * 31 - 124,
            ]),
            i > 8 * t ? F : H,
            18,
          ),
          i * 0.16,
        ),
      ),
      circle(0, 0, 60, K, W, 2),
      circle(0, 0, 16 + t * 29, H),
    ) +
    "</svg>"
  );
}
export function LabVungNhietScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(26, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabVungNhietSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-vung-nhiet-scene vb-optic"
      data-mode="1"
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
        <small>87 / {en ? "Thermostat" : "Vùng Nhiệt"}</small>
        <label>
          <span>{en ? "Setpoint" : "Mức đặt"}</span>
          <output>{value} °C</output>
          <input
            type="range"
            aria-label={en ? "Setpoint" : "Mức đặt"}
            min={16}
            max={32}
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
