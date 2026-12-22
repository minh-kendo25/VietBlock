import React from "react";
import { group, rect, circle, repeat, animate, useOptic } from "./optic-frame";

export function LabHuongSomSceneArt(v = 61, motion = true) {
  const t = (v - 0) / 100;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-huong-som-scene " +
      2.5 +
      "s ease-in-out infinite}@keyframes lab-huong-som-scene{0%{translate:-18px;opacity:0}24%{opacity:1}100%{translate:43px -21px;opacity:0}}}</style>"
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
      rect(-108, -65, 216, 254, 45, F, A, 5),
      rect(-37, -138, 74, 73, 11, A),
      rect(-58, -157, 116, 29, 9, H),
      circle(0, 56, 58, D),
      repeat(10 + t * 22, (i) =>
        animate(
          circle(61 + i * 4, -150 + S(i * 5) * i * 2, (i % 5) + 1, A),
          i * 0.17,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabHuongSomScene({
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
      encodeURIComponent(LabHuongSomSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-huong-som-scene vb-optic"
      data-mode="4"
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
        <small>55 / {en ? "Perfume" : "Hương Sớm"}</small>
        <label>
          <span>{en ? "Mist" : "Màn sương"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Mist" : "Màn sương"}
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
