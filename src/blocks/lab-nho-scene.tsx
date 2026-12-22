import React from "react";
import {
  group,
  line,
  shape,
  repeat,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabNhoSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-nho-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-nho-scene{30%{scale:1.12;translate:0 4px}}}</style>"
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
      line("M0 -87Q-12 -173 102 -204", A, 14),
      shape("M0 -126Q-21 -225 -146 -164Q-99 -65 0 -126", F),
      repeat(15, (i) =>
        animate(
          circle(
            ((i % 5) - 2) * (65 - i * 3),
            Math.floor(i / 5) * 94 - 69 + 14 * S(i),
            25 + t * 16,
            i % 3 ? F : H,
            A,
            2,
          ),
          i * 0.2,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabNhoScene({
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
      encodeURIComponent(LabNhoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-nho-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>45 / {en ? "Vineyard" : "Nho Chín"}</small>
        <label>
          <span>{en ? "Ripeness" : "Độ chín"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Ripeness" : "Độ chín"}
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
