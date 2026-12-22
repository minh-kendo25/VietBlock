import React from "react";
import {
  group,
  rect,
  circle,
  shape,
  repeat,
  animate,
  useOptic,
} from "./optic-frame";

export function LabPhongAnhSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-phong-anh-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-phong-anh-scene{56%{scale:.89 1;opacity:.58}}}</style>"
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
      rect(-170, -180, 340, 360, 4, A),
      rect(-150, -160, 300, 320, 1, F),
      circle(31, -57, 70, H),
      shape("M-150 125L-33 -18L66 45L150 -21V160H-150Z", K),
      repeat(2, (i) =>
        group(
          "scale(" + (i ? 1 : -1) + " 1)",
          animate(
            rect(199 * t, -200, 198 * (1 - t), 400, 2, F, W, 2),
            i * 0.24,
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabPhongAnhScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(61, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabPhongAnhSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-phong-anh-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>32 / {en ? "Gallery" : "Phòng Ảnh"}</small>
        <label>
          <span>{en ? "Curtain" : "Độ mở rèm"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Curtain" : "Độ mở rèm"}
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
