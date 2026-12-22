import React from "react";
import { useOptic } from "./optic-frame";

export function LabTrenMaySceneArt(v = 5490, motion = true, stop = 0) {
  const t = Math.min(1, Math.max(0, v / 9000));
  const [sky, day, sun, haze, peaks] = [
    ["#2247a2", "#99dbff", "#fff4a1", "#ffeece", "#305b91"],
    ["#414495", "#ff895f", "#fff79e", "#ffc0a0", "#813f65"],
    ["#0d1949", "#5436ad", "#ffe7ce", "#da8ad2", "#231c52"],
  ][stop] ?? ["#2247a2", "#99dbff", "#fff4a1", "#ffeece", "#305b91"];
  const terrain = Array.from({ length: 6 }, (_, j) => {
    const edges = Array.from(
      { length: 55 },
      (_, i) =>
        "L" +
        (i * 10 - 20) +
        " " +
        (148 +
          j * 31 +
          t * 134 +
          23 * Math.cos(i * 0.4 + j * 8) +
          13 * Math.sin(i * 0.93 + j) +
          8 * Math.cos(i * 14)),
    ).join("");
    return (
      '<path fill="' +
      peaks +
      '" opacity="' +
      (0.13 + j * 0.085) +
      '" d="M-20 510' +
      edges +
      'V510Z"/>'
    );
  }).join("");
  const clouds = Array.from({ length: 27 }, (_, i) => {
    const x = ((i * 127) % 590) - 10,
      y = 155 + ((i * 151) % 259) + 90 * t;
    return (
      '<path transform="translate(' +
      x +
      " " +
      y +
      ")scale(" +
      (0.3 + (i % 6) * 0.21) +
      ')" opacity="' +
      (0.15 + (i % 5) * 0.15) +
      '" d="M-77 12Q-36 11 -31 0Q-25 -8 -13 -4C4 -36 36 -17 37 -3Q55 -7 60 6L98 12Z"/>'
    );
  }).join("");
  return `<svg viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".43" stop-color="${day}"/><stop offset=".62" stop-color="${haze}"/><stop offset="1" stop-color="${day}"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="${sun}"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>
 <linearGradient id="wing" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset=".42" stop-color="#e4edf1"/><stop offset=".46" stop-color="#95a9bc"/><stop offset="1" stop-color="#384463"/></linearGradient>
 <linearGradient id="rim" x2=".22" y2="1"><stop stop-color="#fefeff"/><stop offset=".25" stop-color="#a9b6bd"/><stop offset=".79" stop-color="#929ca1"/><stop offset="1" stop-color="white"/></linearGradient>
 <clipPath id="port"><rect x="81" y="28" width="318" height="424" rx="151"/></clipPath>
 </defs>
 ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.c{animation:pass 24s linear infinite}@keyframes pass{to{transform:translateX(-590px)}}}</style>" : ""}
 <rect x="56" y="4" width="368" height="472" rx="174" fill="url(#rim)" stroke="#fff" stroke-width="3"/>
 <rect x="71" y="17" width="338" height="446" rx="157" fill="#303747" stroke="#9aa4b2" stroke-width="6"/>
 <g clip-path="url(#port)">
 <path fill="url(#sky)" d="M0 0H480V480H0Z"/>
 <circle cx="182" cy="${105 + stop * 29}" r="122" fill="url(#halo)"/>
 <circle cx="182" cy="${105 + stop * 29}" r="36" fill="${sun}"/>
 ${terrain}
 <g fill="#fff9f2" class="c"><g id="band">${clouds}</g><use href="#band" x="590"/></g>
 <g transform="translate(0 ${36 - t * 52})">
 <path fill="#29394e" d="M25 370L305 236L338 229L63 428Z"/>
 <path d="M32 291L299 207L343 230L46 411Z" fill="url(#wing)"/>
 <path d="M290 211L345 129L363 126L343 230L317 235Z" fill="#f7522a"/>
 <path d="M314 189L354 163L351 182L303 207Z" fill="#ffdfae"/>
 <path d="M40 314L299 220M80 373L319 231M147 256L174 306M215 235L235 272" fill="none" stroke="#5a7392" stroke-width="1.2"/>
 <path d="M44 386L324 235" stroke="#fff7d7" stroke-width="2"/>
 </g>
 <path d="M66 446V66L235 0L96 475Z" fill="#fff" opacity=".1"/>
 <rect x="81" y="28" width="318" height="424" rx="151" fill="none" stroke="#031d3a" opacity=".13" stroke-width="17"/>
 </g></svg>`;
}
export function LabTrenMayScene({
  locale = "vi",
  motion = true,
  stop = 0,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  stop?: number;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(5490, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabTrenMaySceneArt(frame, playing, stop)),
    [frame, playing, stop],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-tren-may-scene vb-optic"
      data-mode="4"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>40 / {en ? "Flight" : "Trên Mây"}</small>
        <label>
          <span>{en ? "Altitude" : "Độ cao"}</span>
          <output>{value} m</output>
          <input
            type="range"
            aria-label={en ? "Altitude" : "Độ cao"}
            min={0}
            max={9000}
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
