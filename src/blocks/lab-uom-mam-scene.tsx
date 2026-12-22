import React from "react";
import {
  group,
  ellipse,
  line,
  repeat,
  animate,
  shape,
  useOptic,
} from "./optic-frame";

export function LabUomMamSceneArt(v = 17, motion = true) {
  const t = (v - 1) / 27;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-uom-mam-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-uom-mam-scene{24%{scale:.26 .51;translate:0 12px}}}</style>"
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
      ellipse(0, 131, 174, 42, H),
      line("M0 136Q-23 63 0 " + (66 - t * 212), A, 9),
      repeat(2 + 6 * t, (i) =>
        group(
          "translate(0 " +
            (86 - i * 31) +
            ") scale(" +
            (i % 2 ? -1 : 1) +
            " 1)",
          animate(
            shape("M0 0Q28 -84 129 -63Q75 22 0 0", i % 3 ? F : A),
            i * 0.24,
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabUomMamScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(17, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabUomMamSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-uom-mam-scene vb-optic"
      data-mode="0"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>26 / {en ? "Sprout" : "Ươm Mầm"}</small>
        <label>
          <span>{en ? "Growth day" : "Ngày ươm"}</span>
          <output>{value} d</output>
          <input
            type="range"
            aria-label={en ? "Growth day" : "Ngày ươm"}
            min={1}
            max={28}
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
