import React from "react";
import { group, rect, line, animate, circle, useOptic } from "./optic-frame";

export function LabKhopSceneArt(v = 21, motion = true) {
  const t = (v - -40) / 100;
  const [K, I, A, H] = ["#221836", "#f5eefb", "#c8a6ff", "#ff7441"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-khop-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-khop-scene{50%{scale:1 .58;translate:0 -18px}}}</style>"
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
      rect(-143, 138, 286, 41, 8, F),
      line("M0 132L-97 -3", A, 46),
      group(
        "translate(-97 -3) rotate(" + v + ")",
        line("M0 0L127 -109", F, 42),
        animate(line("M104 -139H193V-96M146 -84H217V-115", H, 16)),
        circle(0, 0, 39, F, W, 3),
      ),
    ) +
    "</svg>"
  );
}
export function LabKhopScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(21, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabKhopSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-khop-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>46 / {en ? "Robot arm" : "Khớp Nối"}</small>
        <label>
          <span>{en ? "Joint" : "Góc khớp"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Joint" : "Góc khớp"}
            min={-40}
            max={60}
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
