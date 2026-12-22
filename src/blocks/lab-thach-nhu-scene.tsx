import React from "react";
import {
  group,
  animate,
  shape,
  repeat,
  circle,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabThachNhuSceneArt(v = 65, motion = true) {
  const t = (v - 10) / 90;
  const [K, I, A, H] = ["#223461", "#fffffa", "#83befc", "#ffac87"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-thach-nhu-scene " +
      4.82 +
      "s ease-in-out infinite}@keyframes lab-thach-nhu-scene{62%{opacity:.59;scale:.91 1}}}</style>"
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
      animate(shape("M0 -182L" + -220 * t + " 173H" + 220 * t + "Z", F)),
      repeat(12, (i, u) =>
        shape(
          "M" +
            (i * 34 - 204) +
            " -188l17 " +
            (45 + u * 80 + 48 * S(i)) +
            " 17 -" +
            (45 + u * 80 + 48 * S(i)) +
            "Z",
          A,
        ),
      ),
      circle(0, -169, 18, W),
    ) +
    "</svg>"
  );
}
export function LabThachNhuScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(65, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabThachNhuSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-thach-nhu-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>54 / {en ? "Karst" : "Thạch Nhũ"}</small>
        <label>
          <span>{en ? "Light cone" : "Vùng sáng"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Light cone" : "Vùng sáng"}
            min={10}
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
