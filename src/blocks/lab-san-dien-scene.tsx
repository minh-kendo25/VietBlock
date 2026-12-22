import React from "react";
import { group, shape, repeat, animate, useOptic } from "./optic-frame";

export function LabSanDienSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#410f14", "#ffe9c8", "#ff6868", "#e3b252"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-san-dien-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-san-dien-scene{22%{opacity:1;translate:26px}64%{translate:-30px;opacity:.28}}}</style>"
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="glass" x2=".9" y2="1"><stop stop-color="' +
    I +
    '"/><stop offset=".14" stop-color="' +
    A +
    '"/><stop offset=".42" stop-color="' +
    A +
    '" stop-opacity=".38"/><stop offset=".56" stop-color="' +
    I +
    '" stop-opacity=".88"/><stop offset=".61" stop-color="' +
    A +
    '" stop-opacity=".5"/><stop offset="1" stop-color="' +
    H +
    '"/></linearGradient></defs>' +
    style +
    group(
      "",
      shape("M-71 -147H71L208 199H-208Z", F),
      repeat(9, (i, u) =>
        animate(
          shape(
            "M" +
              (u * 396 - 198) +
              " -195L" +
              (u * 218 - 144) +
              " 162h" +
              t * 78 +
              "Z",
            D,
          ),
          u * 1.6,
        ),
      ),
      shape(
        "M-23 -106L-75 -71L-36 -32L-108 128Q0 170 108 128L36 -32L75 -71L23 -106Q0 -68 -23 -106",
        H,
        A,
        3,
      ),
    ) +
    "</svg>"
  );
}
export function LabSanDienScene({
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
      encodeURIComponent(LabSanDienSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-san-dien-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>21 / {en ? "Runway" : "Sàn Diễn"}</small>
        <label>
          <span>{en ? "Light trail" : "Vệt đèn"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Light trail" : "Vệt đèn"}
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
