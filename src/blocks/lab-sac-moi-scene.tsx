import React from "react";
import { group, repeat, animate, rect, useOptic } from "./optic-frame";

export function LabSacMoiSceneArt(v = 65, motion = true) {
  const t = (v - 10) / 90;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-sac-moi-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-sac-moi-scene{34%{clip-path:inset(0 0 50%)}78%{clip-path:inset(0)}}}</style>"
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
      repeat(7, (i) =>
        group(
          "translate(" + (i * 52 - 155) + " 0) rotate(17)",
          animate(
            rect(-22, -144 + 33 * S(i), 42, 152 + 135 * t, 19, i % 2 ? F : H),
            i * 0.18,
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabSacMoiScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(65, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabSacMoiSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-sac-moi-scene vb-optic"
      data-mode="1"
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
        <small>57 / {en ? "Lip colors" : "Sắc Môi"}</small>
        <label>
          <span>{en ? "Opacity" : "Độ phủ"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Opacity" : "Độ phủ"}
            min={10}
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
