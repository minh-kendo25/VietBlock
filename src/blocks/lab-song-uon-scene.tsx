import React from "react";
import {
  group,
  repeat,
  animate,
  line,
  samplePath,
  useOptic,
} from "./optic-frame";

export function LabSongUonSceneArt(v = 156, motion = true) {
  const t = (v - 10) / 240;
  const [K, I, A, H] = ["#251544", "#ffebfe", "#f586db", "#96ffd0"],
    W = "#fff8e8",
    D = "#ffffff52",
    N = "none",
    F = "url(#glass)";
  const S = Math.sin,
    C = Math.cos;
  const style = motion
    ? "<style>@media(prefers-reduced-motion:no-preference){.fx{transform-origin:center;transform-box:fill-box;animation:lab-song-uon-scene " +
      4.53 +
      "s ease-in-out infinite}@keyframes lab-song-uon-scene{0%{stroke-dasharray:91 4;stroke-dashoffset:0}100%{stroke-dasharray:91 4;stroke-dashoffset:-190}}}</style>"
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
      repeat(11, (i) =>
        animate(
          line(
            samplePath((x) => [
              S(x * 9) * 89 + (i - 5) * (3 + t * 7),
              394 * x - 197,
            ]),
            i % 2 ? A : F,
            7,
          ),
          i * 0.25,
        ),
      ),
    ) +
    "</svg>"
  );
}
export function LabSongUonScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(156, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabSongUonSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-song-uon-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>53 / {en ? "River" : "Sông Uốn"}</small>
        <label>
          <span>{en ? "Length" : "Chiều dài"}</span>
          <output>{value} km</output>
          <input
            type="range"
            aria-label={en ? "Length" : "Chiều dài"}
            min={10}
            max={250}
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
