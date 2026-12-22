import React from "react";
import { group, repeat, animate, shape, line, useOptic } from "./optic-frame";

export function LabDuongNetSceneArt(v = 60, motion = true) {
  const t = (v - 5) / 90;
  const [K, I, A, H] = ["#511832", "#fff4d5", "#ffab65", "#ff7090"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-duong-net-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-duong-net-scene{34%{scale:1 .72;translate:0 15px}}}</style>"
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
      repeat(12, (i, u) =>
        group(
          "translate(" + (-188 + i * 20) + " " + (85 - i * 18) + ")",
          animate(
            shape(
              "M0 0L87 " + (-51 - t * 100) + "L150 55L67 104Z",
              i % 2 ? F : H,
              A,
              2,
            ),
            u * 2,
          ),
          line("M0 0L67 104L150 55", A, 2),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabDuongNetScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(60, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDuongNetSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-duong-net-scene vb-optic"
      data-mode="2"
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
        <small>08 / {en ? "Folded roof" : "Nếp Gấp"}</small>
        <label>
          <span>{en ? "Roof opening" : "Độ mở mái"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Roof opening" : "Độ mở mái"}
            min={5}
            max={95}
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
