import React from "react";
import { group, repeat, animate, rect, circle, useOptic } from "./optic-frame";

export function LabTriNhoSceneArt(v = 8, motion = true) {
  const t = (v - 3) / 9;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-tri-nho-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-tri-nho-scene{46%{scale:.04 1}48%,71%{fill-opacity:.09}}}</style>"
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
      repeat(v, (i) =>
        group(
          "translate(" +
            ((i % 4) * 98 - 147) +
            " " +
            (Math.floor(i / 4) * 127 - 127) +
            ")",
          animate(rect(-43, -55, 86, 110, 12, F, W, 2), i * 0.36),
          circle(0, 0, 19, i % 3 ? H : A),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabTriNhoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(8, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabTriNhoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tri-nho-scene vb-optic"
      data-mode="4"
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
        <small>90 / {en ? "Memory" : "Lật Thẻ"}</small>
        <label>
          <span>{en ? "Cards" : "Số lá"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Cards" : "Số lá"}
            min={3}
            max={12}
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
