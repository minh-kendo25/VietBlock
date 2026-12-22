import React from "react";
import { group, rect, animate, shape, circle, useOptic } from "./optic-frame";

export function LabGhimSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-ghim-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-ghim-scene{42%{transform:skewX(-12deg);opacity:.56}}}</style>"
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
      rect(-174, -121, 264, 287, 18, H),
      group(
        "rotate(9)",
        rect(-108, -167, 278, 273, 14, A),
        animate(
          shape(
            "M170 106h-" + (34 + t * 88) + "L170 " + (72 - t * 88) + "Z",
            W,
          ),
        ),
        circle(31, -134, 14, K),
      ),
    ) +
    "</svg>"
  );
}
export function LabGhimScene({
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
      encodeURIComponent(LabGhimSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-ghim-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>68 / {en ? "Notes" : "Bảng Ghim"}</small>
        <label>
          <span>{en ? "Peel" : "Độ bóc"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Peel" : "Độ bóc"}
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
