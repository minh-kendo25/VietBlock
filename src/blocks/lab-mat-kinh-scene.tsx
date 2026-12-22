import React from "react";
import {
  group,
  repeat,
  circle,
  animate,
  line,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabMatKinhSceneArt(v = 173, motion = true) {
  const t = (v - 100) / 120;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-mat-kinh-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-mat-kinh-scene{42%{translate:12px 0;opacity:.12}}}</style>"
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
      repeat(2, (i) =>
        group(
          "translate(" + (i ? 107 : -107) + " 0)",
          circle(0, 0, 97, F, A, 13),
          repeat(5, (j) =>
            animate(
              line(
                "M" + (-50 + 19 * j) + " 52l" + (20 + t * 42) + " -109",
                W,
                4,
              ),
              j * 0.15,
            ),
          ),
        ),
      ),
      line("M-203 -31H-231M231 -31H203M-12 0Q0 -15 12 0", A, 14),
    ) +
    "</svg>"
  );
}
export function LabMatKinhScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(173, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabMatKinhSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-mat-kinh-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>05 / {en ? "Lenses" : "Trong Veo"}</small>
        <label>
          <span>{en ? "Zoom" : "Độ phóng đại"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Zoom" : "Độ phóng đại"}
            min={100}
            max={220}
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
