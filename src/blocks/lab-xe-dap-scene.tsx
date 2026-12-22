import React from "react";
import { group, repeat, circle, animate, line, useOptic } from "./optic-frame";

export function LabXeDapSceneArt(v = 57, motion = true) {
  const t = (v - 5) / 85;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-xe-dap-scene " +
      (6.8 - 6 * t) +
      "s linear infinite}@keyframes lab-xe-dap-scene{50%{rotate:180deg}100%{rotate:360deg}}}</style>"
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
      repeat(2, (i) =>
        group(
          "translate(" + (i ? 128 : -128) + " 64)",
          circle(0, 0, 86, N, A, 11),
          animate(
            repeat(12, (j) =>
              group("rotate(" + 30 * j + ")", line("M0 0V-80", F, 2)),
            ),
            i * 0.1,
          ),
        ),
      ),
      line(
        "M-128 64L-51 -54L0 64L90 -54L-51 -54L-68 -94M-91 -94H-44M128 64L73 -108H125",
        A,
        10,
      ),
      group("translate(0 64)", animate(line("M-16 -19L16 19", H, 12))),
      circle(0, 64, 10, A),
    ) +
    "</svg>"
  );
}
export function LabXeDapScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(57, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabXeDapSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-xe-dap-scene vb-optic"
      data-mode="3"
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
        <small>29 / {en ? "Bikes" : "Đạp Phố"}</small>
        <label>
          <span>{en ? "Cadence" : "Nhịp đạp"}</span>
          <output>{value} rpm</output>
          <input
            type="range"
            aria-label={en ? "Cadence" : "Nhịp đạp"}
            min={5}
            max={90}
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
