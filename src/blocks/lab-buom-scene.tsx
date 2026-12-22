import React from "react";
import { useOptic } from "./optic-frame";

export function LabBuomSceneArt(v = 61, motion = true, specimen = 0) {
  // The wing folds at x=0 in its local frame, BEFORE the reflection.
  const span = 0.53 + Math.max(0, Math.min(v, 100)) * 0.0047;
  const painted = `
    <path d="M0 6Q65 -32 148 2Q183 35 155 68Q164 96 134 108Q135 134 103 135Q85 180 100 203Q69 192 66 144Q27 155 24 111Q10 111 0 6Z" fill="url(#hind)"/>
    <path d="M4 20Q84 -6 150 26M4 20Q103 19 153 69M4 20Q93 43 134 108M4 20Q58 53 102 132M4 20Q45 61 65 142M4 20Q21 71 24 110" fill="none" stroke-width="2"/>
    <path d="M8 11Q33 -58 132 -137C252 -234 229 -116 198 -54Q201 -34 176 -21Q174 -1 148 1Q127 24 89 15Q37 2 8 26Z" fill="url(#fore)"/>
    <path d="M7 11Q76 -60 139 -131Q259 -224 185 -60Q176 -40 143 -20Q132 4 95 0Q42 -8 7 11Z" fill="url(#sun)" stroke-width="2"/>
    <path d="M5 13Q121 -34 113 -77L177 -148M113 -77L88 -89M110 -64L202 -123M93 -40L201 -89M65 -17L184 -55M52 -10L145 -20M27 2L105 2" stroke-width="2.7" fill="none"/>
    <path d="M117 -121Q158 -147 210 -151L205 -112Q186 -124 176 -87Q148 -79 144 -58Z" fill="#2d1426" stroke="none"/>
    <g fill="#fff6cf" stroke="none">${[
      [147, -121, 5],
      [166, -132, 7],
      [188, -141, 5],
      [170, -108, 9],
      [155, -93, 4],
      [209, -100, 3],
      [198, -69, 4],
      [179, -37, 4],
      [153, -13, 5],
      [125, 6, 4],
      [97, 6, 3],
      [148, 57, 4],
      [125, 99, 5],
      [94, 122, 3],
      [47, 127, 4],
      [30, 102, 3],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join("")}</g>
    <circle cx="97" cy="85" r="27" fill="#fcd894"/><circle cx="97" cy="85" r="18" fill="#34162b"/><circle cx="92" cy="81" r="7" fill="#93efec" stroke="none"/>
`;
  const blue = `<path d="M3 5Q135 -54 164 19C235 138 71 205 19 95Q2 57 3 5Z" fill="url(#hind)"/>
   <path d="M3 12C22 -92 202 -208 220 -87Q235 14 119 24L2 18Z" fill="url(#sun)" stroke-width="14"/>
   <path d="M3 10Q66 -80 179 -121M3 10Q120 -49 214 -81M3 10L199 -14M6 26L164 49M6 26L155 101M6 26L115 139M6 26L47 121" fill="none" stroke-width="3"/>
   <path d="M31 79C76 146 161 128 164 54M189 -113Q235 -21 133 13" fill="none" stroke="#fff0ce" stroke-width="8" stroke-dasharray="5 12"/>
   <path d="M4 14Q112 -142 199 -98Q177 -137 123 -106Q38 -59 4 14" fill="#34152e"/>`;
  const lime = `<path d="M0 2Q95 -55 158 16Q144 85 119 94L108 121L93 110Q6 135 0 9Z" fill="url(#hind)"/>
   <path d="M3 12C64 -118 161 -86 210 -164Q196 -95 222 -82Q219 -6 161 13Q108 30 3 12Z" fill="url(#sun)"/>
   <path d="M5 13Q115 -28 205 -150M55 -10L91 -59M110 -48L114 -73M132 -68L196 -61M69 -15L194 -12M5 14Q40 53 108 113M42 53L44 93M63 71L133 52" stroke-width="2" fill="none"/>
   <circle cx="139" cy="-36" r="11" fill="#fff1ae"/><circle cx="81" cy="65" r="7" fill="#fff1ae"/>`;
  const wing = `<g transform="scale(${span} 1)"><g class="wing">${specimen === 1 ? blue : specimen === 2 ? lime : painted}</g></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" stroke="#311325" stroke-width="6" stroke-linejoin="round">
  <defs>
    <radialGradient id="sun" cx="0" cy="1" r="1.1"><stop stop-color="#ffefd3"/><stop offset=".37" stop-color="#ffac46"/><stop offset=".77" stop-color="#f85448"/><stop offset="1" stop-color="#aa3762"/></radialGradient>
    <radialGradient id="hind" cx=".38" cy=".12" r=".68"><stop stop-color="#ffce74"/><stop offset=".57" stop-color="#ff5850"/><stop offset=".9" stop-color="#942748"/><stop offset="1" stop-color="#34162b"/></radialGradient>
    <linearGradient id="fore"><stop stop-color="#fff1aa"/><stop offset=".55" stop-color="#631934"/><stop offset="1" stop-color="#251631"/></linearGradient>
  </defs>
  ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.wing{transform-box:view-box;transform-origin:0px 0px;animation:lab-buom-scene 3.6s ease-in-out infinite}@keyframes lab-buom-scene{0%,34%,57%,100%{transform:scaleX(1)}20%{transform:scaleX(.55)}46%{transform:scaleX(.75)}80%{transform:scaleX(.91)}}}</style>" : ""}
  <g stroke="#ffcd83" stroke-width="2" fill="none"><path d="M0 -27Q-12 -90 -44 -105M0 -27Q12 -90 44 -105"/><circle cx="-44" cy="-105" r="3"/><circle cx="44" cy="-105" r="3"/></g>
  ${wing}<g transform="scale(-1 1)">${wing}</g>
  <g fill="#351827" stroke="#fcbb74" stroke-width="1.4"><path d="M-8 8Q-10 77 0 94Q10 77 8 8Z"/><ellipse cy="-2" rx="11" ry="29"/><circle cy="-35" r="8"/><path d="M-7 34H7M-6 49H6M-5 63H5"/></g></svg>`;
}
export function LabBuomScene({
  locale = "vi",
  motion = true,
  specimen = 0,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  specimen?: number;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(61, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabBuomSceneArt(frame, playing, specimen)),
    [frame, playing, specimen],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-buom-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>75 / {en ? "Butterfly" : "Lột Xác"}</small>
        <label>
          <span>{en ? "Wingspan" : "Sải cánh"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Wingspan" : "Sải cánh"}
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
