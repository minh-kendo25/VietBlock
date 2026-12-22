import React from "react";
import { group, repeat, animate, rect, useOptic } from "./optic-frame";

export function LabPixelSceneArt(
  v = 14,
  motion = true,
  tint = "#f93760",
  pattern?: number[],
) {
  const t = (v - 5) / 15;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const ink = /^#[a-f0-9]{6}$/i.test(tint) ? tint : A;
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-pixel-scene " +
      4.24 +
      "s ease-in-out infinite}@keyframes lab-pixel-scene{25%{scale:.28;opacity:.37}44%{scale:.88}}}</style>"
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
      repeat(v, (i) =>
        repeat(v, (j) =>
          animate(
            rect(
              (i * 360) / v - 180,
              (j * 360) / v - 180,
              330 / v,
              330 / v,
              4,
              pattern?.length === 36
                ? pattern[Math.floor((j * 6) / v) * 6 + Math.floor((i * 6) / v)]
                  ? ink
                  : D
                : S(i * 0.5) * C(j * 0.7) > 0.12
                  ? ink
                  : A,
            ),
            0.12 * (i + j),
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabPixelScene({
  locale = "vi",
  motion = true,
  tint,
  pattern,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  tint?: string;
  pattern?: number[];
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(14, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabPixelSceneArt(frame, playing, tint, pattern)),
    [frame, playing, tint, pattern],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-pixel-scene vb-optic"
      data-mode="2"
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
        <small>88 / {en ? "Pixel art" : "Ô Màu"}</small>
        <label>
          <span>{en ? "Resolution" : "Độ phân giải"}</span>
          <output>{value} px</output>
          <input
            type="range"
            aria-label={en ? "Resolution" : "Độ phân giải"}
            min={5}
            max={20}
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
