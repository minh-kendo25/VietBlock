import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  circle,
  useOptic,
} from "./optic-frame";

export function LabLanXanhSceneArt(v = 11, motion = true) {
  const t = (v - 2) / 14;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-lan-xanh-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-lan-xanh-scene{37%{translate:-11px -11px}74%{translate:11px 4px}}}</style>"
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
      repeat(17, (i, u) =>
        animate(
          line(
            samplePath((x) => [
              x * 424 - 212,
              i * 18 - 144 + 19 * S(x * v * 2 + i * 0.37),
            ]),
            i % 4 ? F : A,
            6,
          ),
          u * 2,
        ),
      ),
      circle(-33, -37, 39, H),
      line("M-117 4L66 -97L145 -20", W, 29),
    ) +
    "</svg>"
  );
}
export function LabLanXanhScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(11, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabLanXanhSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-lan-xanh-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>39 / {en ? "Swimming" : "Làn Xanh"}</small>
        <label>
          <span>{en ? "Ripples" : "Tần số sóng"}</span>
          <output>{value} ×</output>
          <input
            type="range"
            aria-label={en ? "Ripples" : "Tần số sóng"}
            min={2}
            max={16}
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
