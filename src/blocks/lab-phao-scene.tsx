import React from "react";
import { useOptic } from "./optic-frame";

// Each fan follows the same physical trajectory in its still and animated frames.
export function LabPhaoSceneArt(
  v = 65,
  motion = true,
  tint = "#f65420",
  score?: number[],
) {
  const primary = /^#[0-9a-f]{6}$/i.test(tint) ? tint : "#f65420";
  const reach = Math.max(0.1, Math.min(v / 100, 1));
  const hue = [primary, "#94ddff", "#ffedbd"];
  const cues = score ?? [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0];
  const centers = [
    [-46, -74],
    [99, -74],
    [119, 15],
    [-94, 22],
    [-138, 63],
    [18, 22],
  ];
  const burst = (color: string, column: number, row: number) => {
    const [x, y] = centers[column];
    const size =
      (column === 0 ? 137 : column === 4 ? 65 : 92) * (0.28 + 0.72 * reach);
    const delay = column * 0.8 + row * 0.12 - 4.8;
    const tracks = Array.from({ length: column === 0 ? 42 : 30 }, (_, i) => {
      const angle = i * 2.39996;
      const r = size * (0.58 + 0.42 * Math.abs(Math.sin(i * 177.2)));
      const dx = Math.cos(angle) * r,
        dy = Math.sin(angle) * r;
      const curve = [dx * 0.55, dy * 0.57 - 14, dx, dy + r * 0.19]
        .map((x) => x.toFixed(2))
        .join(" ");
      const trail = "M0 0 Q" + curve;
      return (
        '<path d="' +
        trail +
        '" pathLength="100" stroke="' +
        (i % 6 ? color : "#fff") +
        '" stroke-width="' +
        (i % 3 ? 1.5 : 2.8) +
        '"/>'
      );
    }).join("");
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')" style="--launch:' +
      delay.toFixed(2) +
      's"><path class="rocket" pathLength="100" d="M' +
      -x * 0.38 +
      " " +
      (193 - y) +
      ' Q-27 70 0 0" stroke="' +
      color +
      '" stroke-width="2" stroke-dasharray="2 6" opacity=".4"/><circle class="flash" r="' +
      size +
      '" fill="url(#h' +
      row +
      ')" /><g class="trails">' +
      tracks +
      '</g><circle r="4" fill="#fff" class="spark"/></g>'
    );
  };
  const style = motion
    ? `<style>@media(prefers-reduced-motion:no-preference){
  .rocket,.trails path,.flash,.spark{animation:vb-rise 4.8s linear infinite;animation-delay:var(--launch)}
  .trails path{animation-name:vb-comet}
  .flash,.spark{animation-name:vb-ignite}
  @keyframes vb-rise{0%{stroke-dasharray:12 110;stroke-dashoffset:14;opacity:0}5%{opacity:1}14%,100%{stroke-dasharray:12 110;stroke-dashoffset:-101;opacity:0}}
  @keyframes vb-comet{0%,11%{stroke-dasharray:0 110;opacity:0}12%{opacity:1}18%{stroke-dasharray:49 110;stroke-dashoffset:0}27%{stroke-dasharray:18 110;stroke-dashoffset:-67;opacity:1}46%,100%{stroke-dasharray:1 110;stroke-dashoffset:-100;opacity:0}}
  @keyframes vb-ignite{0%,10%,48%,100%{opacity:0}13%{opacity:1}30%{opacity:.28}}
  }</style>`
    : "";
  const gradients = hue
    .map(
      (color, i) =>
        '<radialGradient id="h' +
        i +
        '"><stop stop-color="' +
        color +
        '" stop-opacity=".64"/><stop offset="1" stop-color="' +
        color +
        '" stop-opacity="0"/></radialGradient>',
    )
    .join("");
  const stars = Array.from(
    { length: 105 },
    (_, i) =>
      '<circle fill="#fff" opacity="' +
      (0.18 + (i % 6) * 0.08) +
      '" cx="' +
      (((i * 173) % 445) - 221) +
      '" cy="' +
      (((i * i * 23) % 382) - 212) +
      '" r="' +
      (i % 4 === 0 ? 1.4 : 0.7) +
      '"/>',
  ).join("");
  const skyline = Array.from({ length: 29 }, (_, i) => {
    const h = 9 + Math.abs(Math.round(40 * Math.sin(i * 121)));
    return (
      '<g transform="translate(' +
      (i * 15 - 215) +
      " " +
      (184 - h) +
      ')"><rect width="15" height="' +
      h +
      '" fill="#090e22"/><path stroke="' +
      hue[i % 3] +
      '" stroke-width="2" stroke-dasharray="2 5" d="M4 3v' +
      (h - 5) +
      "M10 6v" +
      (h - 7) +
      '"/></g>'
    );
  }).join("");
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" fill="none" stroke-linecap="round"><defs>' +
    gradients +
    "</defs>" +
    style +
    stars +
    cues
      .slice(0, 18)
      .map((active, i) =>
        active ? burst(hue[Math.floor(i / 6)], i % 6, Math.floor(i / 6)) : "",
      )
      .join("") +
    skyline +
    '<path d="M-224 184H224M-195 193H195M-167 201H167M-97 210H97" stroke="' +
    primary +
    '" opacity=".62" stroke-dasharray="32 8 9 4"/></svg>'
  );
}
export function LabPhaoScene({
  locale = "vi",
  motion = true,
  tint,
  score,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  tint?: string;
  score?: number[];
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(65, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabPhaoSceneArt(frame, playing, tint, score)),
    [frame, playing, tint, score],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-phao-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>64 / {en ? "Fireworks" : "Pháo Hoa"}</small>
        <label>
          <span>{en ? "Spread" : "Độ bung"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Spread" : "Độ bung"}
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
