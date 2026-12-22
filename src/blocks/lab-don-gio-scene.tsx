import React from "react";
import {
  group,
  repeat,
  line,
  samplePath,
  shape,
  animate,
  circle,
  useOptic,
} from "./optic-frame";

export function LabDonGioSceneArt(v = 15, motion = true) {
  const t = (v - 0) / 25;
  const [K, I, A, H] = ["#062736", "#d5fbff", "#36e1ed", "#ffc271"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-don-gio-scene " +
      (6.8 - 6 * t) +
      "s linear infinite}@keyframes lab-don-gio-scene{to{rotate:120deg}}}</style>"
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
      repeat(11, (i, u) =>
        line(
          samplePath((x) => [x * 424 - 212, 121 * S(x * 5) * u + i * 19 - 90]),
          F,
          3,
        ),
      ),
      shape("M-14 191L-6 -36H6L14 191Z", A),
      group(
        "translate(0 -36)",
        animate(
          repeat(3, (i) =>
            group(
              "rotate(" + i * 120 + ")",
              shape("M0 0Q-44 -33 0 -171L13 -66Z", W, A, 2),
            ),
          ),
        ),
        circle(0, 0, 19, H),
      ),
    ) +
    "</svg>"
  );
}
export function LabDonGioScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(15, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabDonGioSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-don-gio-scene vb-optic"
      data-mode="3"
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
        <small>24 / {en ? "Wind farm" : "Đón Gió"}</small>
        <label>
          <span>{en ? "Wind speed" : "Vận tốc"}</span>
          <output>{value} m/s</output>
          <input
            type="range"
            aria-label={en ? "Wind speed" : "Vận tốc"}
            min={0}
            max={25}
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
