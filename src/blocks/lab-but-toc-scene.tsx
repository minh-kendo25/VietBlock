import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  shape,
  rect,
  useOptic,
} from "./optic-frame";

export function LabButTocSceneArt(v = 120, motion = true) {
  const t = (v - 65) / 90;
  const [K, I, A, H] = ["#221836", "#f5eefb", "#c8a6ff", "#ff7441"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-but-toc-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-but-toc-scene{from{stroke-dasharray:128 84;stroke-dashoffset:424}to{stroke-dasharray:128 84;stroke-dashoffset:0}}}</style>"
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
      repeat(8, (i) =>
        animate(
          line("M-202 " + (164 - i * 41) + "q160 -92 407 0", i % 3 ? F : H, 12),
          i * 0.27,
        ),
      ),
      group(
        "rotate(-18)",
        shape("M-150 -60L-87 0L-25 -81Q80 0 146 9L194 67H-150Z", A),
        rect(-150, 60, 347, 16, 7, W),
        repeat(4, (i) =>
          line("M" + (i * 32 - 65) + " 25l" + 32 * t + " -52", K, 6),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabButTocScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(120, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabButTocSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-but-toc-scene vb-optic"
      data-mode="2"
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
        <small>38 / {en ? "Running" : "Bứt Tốc"}</small>
        <label>
          <span>{en ? "Stride" : "Sải chân"}</span>
          <output>{value} cm</output>
          <input
            type="range"
            aria-label={en ? "Stride" : "Sải chân"}
            min={65}
            max={155}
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
