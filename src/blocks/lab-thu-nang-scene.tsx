import React from "react";
import {
  group,
  circle,
  repeat,
  animate,
  rect,
  line,
  useOptic,
} from "./optic-frame";

export function LabThuNangSceneArt(v = 52, motion = true) {
  const t = (v - 0) / 85;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-thu-nang-scene " +
      3.37 +
      "s ease-in-out infinite}@keyframes lab-thu-nang-scene{35%{fill:#ffd061;opacity:.85}}}</style>"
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
      circle(-144 + 288 * t, -72 - S(3.14 * t) * 85, 52, H),
      group(
        "skewX(-13)",
        repeat(24, (i) =>
          animate(
            rect(
              -151 + (i % 6) * 54,
              -32 + Math.floor(i / 6) * 49,
              50,
              45,
              4,
              F,
              A,
              2,
            ),
            i * 0.16,
          ),
        ),
      ),
      line("M-115 184H118", A, 7),
    ) +
    "</svg>"
  );
}
export function LabThuNangScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(52, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabThuNangSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-thu-nang-scene vb-optic"
      data-mode="1"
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
        <small>22 / {en ? "Solar" : "Thu Nắng"}</small>
        <label>
          <span>{en ? "Elevation" : "Góc nắng"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Elevation" : "Góc nắng"}
            min={0}
            max={85}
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
