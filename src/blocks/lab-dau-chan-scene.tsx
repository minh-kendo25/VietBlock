import React from "react";
import { group, repeat, animate, circle, useOptic } from "./optic-frame";

export function LabDauChanSceneArt(v = 42, motion = true) {
  const t = (v - 15) / 45;
  const [K, I, A, H] = ["#093945", "#fffff2", "#4cd3ac", "#efbb7c"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-dau-chan-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-dau-chan-scene{0%,100%{opacity:.12}33%,74%{opacity:1}}}</style>"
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
      repeat(6, (i) =>
        group(
          "translate(" +
            (i % 2 ? 1 : -1) * (23 + t * 64) +
            " " +
            (i * 69 - 165) +
            ") scale(.48)",
          animate(
            group(
              "",
              circle(0, 10, 56, F),
              repeat(4, (j) => circle(j * 46 - 69, -53 + 21 * C(j * 2), 19, A)),
            ),
            i * 0.38,
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabDauChanScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(42, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDauChanSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-dau-chan-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>59 / {en ? "Dog walk" : "Dấu Chân"}</small>
        <label>
          <span>{en ? "Step" : "Độ dài bước"}</span>
          <output>{value} cm</output>
          <input
            type="range"
            aria-label={en ? "Step" : "Độ dài bước"}
            min={15}
            max={60}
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
