import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  circle,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabXoanSceneArt(v = 6, motion = true) {
  const t = (v - 2) / 7;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-xoan-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-xoan-scene{39%{scale:.68 1;opacity:.55}}}</style>"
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
      repeat(44, (i, u) =>
        animate(
          group(
            "translate(0 " + (u * 390 - 195) + ")",
            line("M" + S(u * v * 3) * 109 + " 0H" + -S(u * v * 3) * 109, D, 4),
            circle(S(u * v * 3) * 109, 0, 8, A),
            circle(-S(u * v * 3) * 109, 0, 7, H),
          ),
          u * 3,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabXoanScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(6, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabXoanSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-xoan-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>73 / {en ? "Helix" : "Mã Sống"}</small>
        <label>
          <span>{en ? "Turns" : "Độ xoắn"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Turns" : "Độ xoắn"}
            min={2}
            max={9}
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
