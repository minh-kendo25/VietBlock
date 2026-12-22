import React from "react";
import { useOptic, Inspector } from "./optic-frame";

export function LabNhaKinhSceneArt(v = 51, motion = true) {
  const sun = Math.max(0, Math.min((v - 5) / 75, 1)),
    shadow = 72 - 120 * sun;
  const repeat = (n: number, fn: (i: number) => string) =>
    Array.from({ length: n }, (_, i) => fn(i)).join("");
  // One unit in the floor plan projects to (1,.46) or (-1,.46).
  function floor(y: number, x: number, w: number, d: number) {
    const face = (
      width: number,
      side: boolean,
    ) => `<g transform="matrix(${side ? -1 : 1} .46 0 1 ${side ? w : -d} ${side ? w * 0.46 : d * 0.46})">
      <rect width="${width}" height="69" fill="${side ? "#152024" : "url(#bay)"}"/>
      <path d="M0 58H${width}V69H0Z" fill="${side ? "#a44926" : "#fc5b18"}"/>
      ${repeat(Math.floor(width / 12), (i) => `<path d="M${5 + i * 12} 2v56" stroke="#0e2024" stroke-width="3"/><path d="M${6 + i * 12} 2v56" stroke="#fae4bd" stroke-width="1"/>`)}
      <rect width="${width}" height="8" fill="${side ? "#adad9f" : "#fffff6"}"/>
      <path class="gleam" d="M${width * sun * 0.6} 9h${width * 0.35}l-27 48h-${width * 0.35}Z" fill="#aff5ff" opacity=".35" stroke="none"/>
    </g>`;
    return `<g transform="translate(${x} ${y})"><g transform="matrix(1 .46 -1 .46 0 0)">
      <rect width="${w}" height="${d}" fill="#faf8e9"/>
      <rect x="9" y="9" width="${w - 18}" height="${d - 18}" fill="#d8d9d0"/>
      ${repeat(9, (i) => `<path d="M14 ${13 + i * 9}h${w - 28}" stroke-width=".5"/>`)}
      <rect x="39" y="25" width="61" height="53" fill="#172023"/>
      ${repeat(7, (i) => `<path d="M${42 + i * 9} 25v53" stroke="#fefbe8" stroke-width="2"/>`)}
      </g>${face(w, false)}${face(d, true)}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke="#111f24" stroke-width="1" stroke-linejoin="round">
    <defs><linearGradient id="bay" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fbffff"/><stop offset=".57" stop-color="#548991"/><stop offset="1" stop-color="#16313c"/></linearGradient></defs>
    ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.gleam{animation:sunbeam 6s ease-in-out infinite alternate}@keyframes sunbeam{to{transform:translateX(12px);opacity:.07}}}</style>" : ""}
    <g stroke-width=".7" fill="none"><path d="M-236 38L149 215M-230 75L117 235M230 60L-130 225M230 105L-43 231M-195 26V-173M193 49V-180" stroke-dasharray="4 4"/>
    <path d="M-186 -125H166M-180 -131v12M158 -131v12M-160 -120V71M148 -120V95"/></g>
    <circle cx="${-148 + sun * 300}" cy="${-130 - sun * 55}" r="41" fill="#ff550c" stroke="none"/>
    <path d="M-194 66L${shadow - 133} 15L${shadow + 136} 44L201 107L-6 202Z" stroke="none" fill="#17333c" opacity=".26"/>
    <path d="M-200 84L-9 -4L198 91L7 179Z" fill="#fbf6e0"/>
    ${floor(-39, -48, 205, 119)}${floor(-108, -3, 164, 153)}${floor(-167, -51, 209, 113)}
    <path d="M-205 -168V115M-212 -167h15M-212 114h15M-31 191L136 114M-31 184v14M136 107v14" fill="none" stroke-width=".8"/>
    <g stroke="none" fill="#10191b" font-family="monospace" font-size="10"><text x="-201" y="-78">+9.6</text><text x="76" y="166">12.80</text></g>
  </svg>`;
}
export function LabNhaKinhScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(51, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabNhaKinhSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-nha-kinh-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>07 / {en ? "Atrium" : "Nhà Trong"}</small>
        <label>
          <span>{en ? "Sun angle" : "Góc nắng"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Sun angle" : "Góc nắng"}
            min={5}
            max={80}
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
