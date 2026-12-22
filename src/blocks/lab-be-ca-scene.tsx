import React from "react";
import {
  group,
  repeat,
  animate,
  circle,
  shape,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabBeCaSceneArt(v = 61, motion = true, tint = "#12baf3") {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#192230", "#f6e4ba", "#f9c362", "#70c8ec"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const ink = /^#[a-f0-9]{6}$/i.test(tint) ? tint : A;
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-be-ca-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-be-ca-scene{0%{opacity:0}27%{opacity:1}100%{translate:11px -82px;opacity:.12}}}</style>"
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
      repeat(23 * t + 4, (i) =>
        animate(
          circle(184 * S(i * 3), C(i * 7) * 154, (i % 10) + 5, D, W, 2),
          i * 0.17,
        ),
      ),
      group(
        "rotate(-11)",
        shape("M-192 -69L-192 69Q27 -126 174 0Q27 126 -192 -69", F, ink, 6),
        circle(97, -11, 11, W),
      ),
    ) +
    "</svg>"
  );
}
export function LabBeCaScene({
  locale = "vi",
  motion = true,
  tint,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  tint?: string;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(61, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabBeCaSceneArt(frame, playing, tint)),
    [frame, playing, tint],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-be-ca-scene vb-optic"
      data-mode="4"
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
        <small>60 / {en ? "Aquarium" : "Bể Xanh"}</small>
        <label>
          <span>{en ? "Bubbles" : "Bọt khí"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Bubbles" : "Bọt khí"}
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
