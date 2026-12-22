import React from "react";
import { group, repeat, animate, line, circle, useOptic } from "./optic-frame";

export function LabVetDemSceneArt(v = 19, motion = true) {
  const t = (v - 1) / 29;
  const [K, I, A, H] = ["#102653", "#e2f7ff", "#50e8ff", "#ff716b"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-vet-dem-scene " +
      3.66 +
      "s ease-in-out infinite}@keyframes lab-vet-dem-scene{0%{stroke-dasharray:432 120;stroke-dashoffset:0}100%{stroke-dasharray:432 120;stroke-dashoffset:-552}}}</style>"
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
      repeat(26, (i, u) =>
        animate(
          line(
            "M-215 " +
              (192 - i * 7) +
              "C191 " +
              -250 * t +
              " -132 -41 210 " +
              (i * 7 - 188),
            i % 3 ? F : H,
            3,
          ),
          u * 1.9,
        ),
      ),
      repeat(9, (i) => circle(S(i * 5) * 175, C(i) * 153, (i % 3) + 1, W)),
    ) +
    "</svg>"
  );
}
export function LabVetDemScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(19, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabVetDemSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-vet-dem-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>50 / {en ? "Light trails" : "Vệt Đêm"}</small>
        <label>
          <span>{en ? "Shutter" : "Màn trập"}</span>
          <output>{value} s</output>
          <input
            type="range"
            aria-label={en ? "Shutter" : "Màn trập"}
            min={1}
            max={30}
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
