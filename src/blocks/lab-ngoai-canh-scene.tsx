import React from "react";
import {
  group,
  animate,
  circle,
  repeat,
  shape,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabNgoaiCanhSceneArt(v = 14, motion = true) {
  const t = (v - 5) / 14;
  const [K, I, A, H] = ["#063933", "#f4fbd2", "#baff66", "#ff7844"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-ngoai-canh-scene " +
      3.95 +
      "s ease-in-out infinite}@keyframes lab-ngoai-canh-scene{48%{scale:1.12;opacity:.79}}}</style>"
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
      animate(circle(-131 + t * 268, -151 * S(3.14 * t), 72, H)),
      repeat(6, (i) =>
        shape(
          samplePath((x) => [
            x * 404 - 202,
            36 * S(x * 9 + i * 1.5) + i * 39 - 47,
          ]) + "L202 194H-202Z",
          i % 2 ? F : A,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabNgoaiCanhScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(14, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNgoaiCanhSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-ngoai-canh-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>51 / {en ? "Locations" : "Ngoại Cảnh"}</small>
        <label>
          <span>{en ? "Golden hour" : "Giờ vàng"}</span>
          <output>{value} h</output>
          <input
            type="range"
            aria-label={en ? "Golden hour" : "Giờ vàng"}
            min={5}
            max={19}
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
