import React from "react";
import {
  group,
  circle,
  repeat,
  line,
  animate,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabDongHoSceneArt(v = 36, motion = true) {
  const t = (v - 0) / 59;
  const [K, I, A, H] = ["#410f14", "#ffe9c8", "#ff6868", "#e3b252"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dong-ho-scene " +
      2.79 +
      "s ease-in-out infinite}@keyframes lab-dong-ho-scene{49%{scale:1.09}50%{scale:.86}}}</style>"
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
      circle(0, 0, 195, F, A, 6),
      repeat(60, (i) =>
        group(
          "rotate(" + i * 6 + ")",
          line("M0 -178v" + (i % 5 ? 8 : 23), W, 4),
        ),
      ),
      group("rotate(" + v * 6 + ")", line("M0 25V-152", H, 8)),
      line("M0 0L92 39", W, 11),
      animate(circle(0, 0, 12, K, A, 5)),
    ) +
    "</svg>"
  );
}
export function LabDongHoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(36, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDongHoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dong-ho-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>83 / {en ? "Watch" : "Giờ Địa Phương"}</small>
        <label>
          <span>{en ? "Minute" : "Phút"}</span>
          <output>{value} min</output>
          <input
            type="range"
            aria-label={en ? "Minute" : "Phút"}
            min={0}
            max={59}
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
