import React from "react";
import { useOptic, Inspector } from "./optic-frame";
export function LabLangKinhSceneArt(
  v = 47,
  motion = true,
  light = "#6eceff",
  gel = "#8edffc",
) {
  const color = (hex: string) =>
    /^#[a-f0-9]{6}$/i.test(hex) ? hex : "#ffffff";
  const dy = Math.min(30, Math.max(-30, v - 40));
  const shades = [
    "#ff2d3b",
    "#ff870a",
    "#ffe037",
    "#86ff59",
    "#21ffbd",
    "#35eaff",
    "#3c56ff",
    "#983bff",
  ];
  const rays = shades
    .map(
      (c, i) =>
        `<path d="M61 -4L300 ${dy * 2 - 35 + i * 26}v29Z" fill="${c}"/>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke-linejoin="round">
 <defs>
 <linearGradient id="pane" x1="0" y1=".45" x2=".95" y2=".17"><stop stop-color="#badaff"/><stop offset=".04" stop-color="#fcfdfe"/><stop offset=".11" stop-color="#4260a4"/><stop offset=".29" stop-color="#0c1023"/><stop offset=".55" stop-color="${color(gel)}" stop-opacity=".23"/><stop offset=".88" stop-color="#191f39"/><stop offset=".97" stop-color="#9effff"/><stop offset="1" stop-color="white"/></linearGradient>
 <linearGradient id="edge"><stop stop-color="white"/><stop offset=".1" stop-color="#2743e4"/><stop offset=".42" stop-color="#da54ff"/><stop offset=".8" stop-color="#ffb461"/><stop offset=".88" stop-color="#0b0d21"/><stop offset="1" stop-color="white"/></linearGradient>
 <filter id="glow" filterUnits="userSpaceOnUse" x="-325" y="-230" width="650" height="460"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.ray{animation:pulse 2.9s linear infinite}@keyframes pulse{to{stroke-dashoffset:-390}}}</style>" : ""}
 <g transform="translate(0 6) scale(.815)"><path d="M-123 92L-2 -126L32 -117L146 87L108 103Z" fill="url(#pane)" stroke="#dbefff" stroke-width="1.7"/>
 <path d="M-123 92L108 103L146 87L-75 71Z" fill="url(#edge)" stroke="#fff"/>
 <path d="M-2 -126L32 -117L146 87L108 103Z" fill="url(#edge)" opacity=".8" stroke="white"/>
 <path d="M-110 86L-2 -110L97 95Z" stroke="url(#edge)" stroke-width="3" fill="none"/>
 <path d="M-300 ${dy * 3}L-68 -6L61 -4" stroke="${color(light)}" fill="none" stroke-width="13" filter="url(#glow)"/>
 <path d="M-300 ${dy * 3}L-68 -6L61 -4" stroke="${color(light)}" fill="none" stroke-width="4"/>
 <path class="ray" d="M-300 ${dy * 3}L-68 -6L61 -4" stroke="white" fill="none" stroke-width="2" stroke-dasharray="55 10 300 25"/>
 <g filter="url(#glow)">${rays}</g><g opacity=".83">${rays}</g>
 <path d="M-68 -6L61 -4L115 27Z" fill="${color(gel)}" opacity=".56"/>
 <circle cx="61" cy="-4" r="15" fill="white" filter="url(#glow)"/><path d="M60 -33L63 -6L87 -3L63 -2L60 25L58 -2L37 -4L58 -6Z" fill="white"/></g></svg>`;
}
export function LabLangKinhScene({
  locale = "vi",
  motion = true,
  light = "#6eceff",
  gel = "#8edffc",
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  light?: string;
  gel?: string;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(47, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabLangKinhSceneArt(frame, playing, light, gel)),
    [frame, playing, light, gel],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-lang-kinh-scene vb-optic"
      data-mode="3"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>04 / {en ? "Prism" : "Phổ Sắc"}</small>
        <label>
          <span>{en ? "Angle" : "Góc tới"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Angle" : "Góc tới"}
            min={10}
            max={70}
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
