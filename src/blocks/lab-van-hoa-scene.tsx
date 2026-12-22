import React from "react";
import {
  group,
  repeat,
  animate,
  shape,
  circle,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabVanHoaSceneArt(v = 12, motion = true) {
  const t = (v - 3) / 15;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-van-hoa-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-van-hoa-scene{36%{scale:1.06 .75;translate:0 14px}}}</style>"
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
      repeat(v, (i) =>
        group(
          "rotate(" + (360 * i) / v + ")",
          animate(
            shape("M0 -220L52 -112L0 -24L-30 -100Z", i % 2 ? F : H, W, 1),
            0.2 * i,
          ),
          shape("M0 -220V-24L-30 -100Z", D),
          circle(0, -112, 11, W),
        ),
      ),
      circle(0, 0, 34, F),
    ) +
    "</svg>"
  );
}
export function LabVanHoaScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(12, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabVanHoaSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-van-hoa-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>06 / {en ? "Kaleidoscope" : "Vạn Hoa"}</small>
        <label>
          <span>{en ? "Mirrors" : "Mặt gương"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Mirrors" : "Mặt gương"}
            min={3}
            max={18}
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
