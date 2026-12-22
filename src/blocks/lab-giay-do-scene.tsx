import React from "react";
import {
  group,
  repeat,
  animate,
  rect,
  line,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabGiayDoSceneArt(v = 125, motion = true) {
  const t = (v - 40) / 140;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-giay-do-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-giay-do-scene{55%{translate:0 -32px;opacity:.8}}}</style>"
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
      repeat(6, (i, u) =>
        group(
          "translate(0 " + (u * 90 - 50) + ") skewX(-16)",
          animate(rect(-137, -120, 274, 242, 6, i === 5 ? W : F, A, 2), u),
        ),
      ),
      repeat(7, (i) =>
        line("M-88 " + (48 + i * 14) + "h" + (125 + t * 56), K, 2),
      ),
    ) +
    "</svg>"
  );
}
export function LabGiayDoScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(125, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabGiayDoSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-giay-do-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>63 / {en ? "Paper" : "Giấy Dó"}</small>
        <label>
          <span>{en ? "Weight" : "Định lượng"}</span>
          <output>{value} gsm</output>
          <input
            type="range"
            aria-label={en ? "Weight" : "Định lượng"}
            min={40}
            max={180}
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
