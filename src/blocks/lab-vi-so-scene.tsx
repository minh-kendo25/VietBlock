import React from "react";
import { useOptic } from "./optic-frame";

export function LabViSoSceneArt(v = 7, motion = true, locked = false) {
  const angle = Math.max(-32, Math.min(32, v));
  const lines = Array.from(
    { length: 53 },
    (_, i) =>
      '<path d="M-40 ' +
      (i * 7 - 16) +
      "Q111 " +
      (15 - i * 3) +
      " 228 " +
      (110 + i * 4) +
      "T490 " +
      (85 + i * 1.5) +
      '"/>',
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480">
 <defs>
 <linearGradient id="foil" x1="0" y1=".1" x2="1" y2=".9"><stop stop-color="#fafee3"/><stop offset=".16" stop-color="#91f2e4"/><stop offset=".31" stop-color="#8deaff"/><stop offset=".58" stop-color="#f5c5ff"/><stop offset=".79" stop-color="#fff693"/><stop offset="1" stop-color="#a9fcad"/></linearGradient>
 <linearGradient id="rim" x2="0" y2="1"><stop stop-color="white"/><stop offset=".7" stop-color="#7c9dbd"/><stop offset="1" stop-color="#092a45"/></linearGradient>
 <linearGradient id="shine"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".49" stop-color="#fff" stop-opacity=".86"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <clipPath id="crop"><rect width="402" height="252" rx="22"/></clipPath>
 </defs>
 ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.shim{animation:glint 6s cubic-bezier(.16,.7,.49,.98) infinite}@keyframes glint{0%,35%{transform:translateX(-260px)}75%,100%{transform:translateX(540px)}}}</style>" : ""}
 <g transform="translate(39 114) rotate(${angle * 0.39 - 14} 201 126)">
 <rect y="5" width="402" height="252" rx="22" fill="url(#rim)"/>
 <g clip-path="url(#crop)">
 <rect width="402" height="252" fill="${locked ? "#aeb9c5" : "url(#foil)"}"/>
 <g fill="none" stroke="#131f35" stroke-width=".72" opacity=".44">${lines}</g>
 <g transform="translate(${angle * 6 + 136} -5)skewX(-19)"><rect width="125" height="285" fill="url(#shine)"/><rect class="shim" x="-10" width="43" height="285" fill="url(#shine)"/></g>
 <g fill="#111e32">
 <path d="M24 28H34L43 48L52 28H62L48 58H38ZM62 28H72L81 48L90 28H100L86 58H76Z"/>
 <g transform="translate(28 100)" stroke="#726549" stroke-width="1.5"><rect width="51" height="41" rx="9" fill="#fae2a9"/><path fill="none" d="M0 14H16V0M0 27H16V41M51 14H35V0M51 27H35V41M16 14H35V27H16Z"/></g>
 <path d="M89 113q6 7 0 14M95 108q9 12 0 24M102 104q12 16 0 32" stroke="#182339" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <text x="28" y="220" font-family="monospace" font-size="20" letter-spacing="3">•••• 0912</text>
 <text x="370" y="47" text-anchor="end" font-family="sans-serif" font-size="13" font-weight="bold" letter-spacing="2">${locked ? "LOCKED" : "VIRTUAL"}</text>
 <circle cx="336" cy="209" r="18"/><circle cx="355" cy="209" r="18" fill="none" stroke="#111e32" stroke-width="3"/>
 </g></g>
 <rect width="402" height="252" fill="none" stroke="white" stroke-width="2" rx="22"/>
 </g></svg>`;
}
export function LabViSoScene({
  locale = "vi",
  motion = true,
  locked = false,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
  locked?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(7, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabViSoSceneArt(frame, playing, locked)),
    [frame, playing, locked],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-vi-so-scene vb-optic"
      data-mode="2"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <img src={uri} alt="" loading="lazy" width="360" height="360" />
      <div className="vb-pane">
        <small>18 / {en ? "Wallet" : "Ví Mây"}</small>
        <label>
          <span>{en ? "Reflection" : "Phản chiếu"}</span>
          <output>{value} °</output>
          <input
            type="range"
            aria-label={en ? "Reflection" : "Phản chiếu"}
            min={-32}
            max={32}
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
