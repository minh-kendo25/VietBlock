import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  useOptic,
  Inspector,
} from "./optic-frame";

export function LabRanSongSceneArt(v = 63, motion = true) {
  const t = (v - 5) / 95;
  const [K, I, A, H] = ["#24171a", "#ffd7bb", "#ffa678", "#ec5577"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-ran-song-scene " +
      3.08 +
      "s ease-in-out infinite}@keyframes lab-ran-song-scene{50%{scale:.91 1.07;opacity:.69}}}</style>"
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
      repeat(13, (i, u) =>
        group(
          "translate(" +
            (u * 290 - 145) +
            " 170) rotate(" +
            (u * 70 - 35) +
            ")",
          repeat(5, (j, h) =>
            animate(
              line(
                "M0 0V" +
                  (-70 - 160 * t) +
                  " M0 " +
                  (-40 - 70 * h) +
                  "q" +
                  (j % 2 ? -54 : 54) +
                  " -24 0 -67",
                i % 3 ? F : H,
                10 - j,
              ),
              u + j * 0.3,
            ),
          ),
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabRanSongScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(63, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabRanSongSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-ran-song-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>03 / {en ? "Reef" : "Rạn Sống"}</small>
        <label>
          <span>{en ? "Density" : "Mật độ"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Density" : "Mật độ"}
            min={5}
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
