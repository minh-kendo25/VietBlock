import React from "react";
import { useOptic, Inspector } from "./optic-frame";

// Bell, oral arms and trailing filaments share the same local water current.
export function LabSuaBienSceneArt(v = 65, motion = true) {
  const light = Math.max(0.1, Math.min(1, v / 100));
  const seq = (n: number, fn: (i: number) => string) =>
    Array.from({ length: n }, (_, i) => fn(i)).join("");
  const point = (n: number) => n.toFixed(1);
  const sin = Math.sin;
  const filaments = seq(36, (i) => {
    const x = (i - 17.5) * 7.4;
    const len = 139 + 65 * sin(i * 49) + 33 * sin(i * 3);
    const bend = 34 * sin(i * 2.6);
    return `<path d="M${point(x)} -40 q${point(bend)} 42 ${point(bend * 0.6)} 80 t${point(28 * sin(i))} ${point(len - 80)}" stroke="${i % 4 ? "#87faff" : "#ffc7eb"}" stroke-width="${0.45 + (i % 3) * 0.33}" opacity="${0.17 + light * 0.52}"/>`;
  });
  const arms = seq(6, (i) => {
    const x = (i - 2.5) * 22;
    const len = 127 + 40 * sin(22 * i);
    return `<g transform="translate(${x} -42)">${seq(7, (j) => {
      let d = "M0 0";
      for (let k = 1; k <= 28; k++) {
        const t = k / 28,
          amplitude = 13 * (1 - t);
        d +=
          "L" +
          point(
            12 * sin(10 * t + i) +
              amplitude * (sin(47 * t + i + j * 0.2) + 0.72 * sin(73 * t + j)),
          ) +
          " " +
          point(len * t);
      }
      return (
        '<path d="' +
        d +
        '" stroke="' +
        (j % 3 ? "#c0fdff" : "#6ea2fa") +
        '" stroke-width="' +
        (j % 2 ? 1.1 : 2.3) +
        '" opacity="' +
        (0.11 + light * 0.19) +
        '"/>'
      );
    })}</g>`;
  });
  const ribs = seq(34, (i) => {
    const a = (i - 16.5) / 16.5;
    return `<path d="M0 -185C${point(a * 84)} -179 ${point(a * 162)} -137 ${point(a * 151)} ${point(-32 - a * a * 28)}" fill="none" stroke="#b4feff" stroke-width="${i % 4 ? 0.48 : 1.45}" opacity="${0.14 + light * (i % 4 ? 0.28 : 0.66)}"/>`;
  });
  const flecks = seq(410, (i) => {
    const u = sin(i * 47.16),
      y = ((i * 121) % 419) / 419;
    return `<circle cx="${point(u * 148 * Math.sqrt(1 - (1 - y) ** 2))}" cy="${point(-182 + y * 131)}" r="${point(0.4 + (i % 7) * 0.15)}" opacity="${point(0.26 + light * 0.59)}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480">
 <defs>
 <radialGradient id="dome" cx=".48" cy=".87" r=".85"><stop stop-color="#ffb7ea" stop-opacity="${light}"/><stop offset=".28" stop-color="#927bff" stop-opacity=".43"/><stop offset=".57" stop-color="#38c8ff" stop-opacity=".25"/><stop offset=".86" stop-color="#57eeff" stop-opacity=".66"/><stop offset="1" stop-color="#eaffff"/></radialGradient>
 <radialGradient id="rim"><stop stop-color="#ffb6ed"/><stop offset=".59" stop-color="#9688ff" stop-opacity=".7"/><stop offset=".98" stop-color="#7beaff" stop-opacity=".45"/><stop offset="1" stop-color="white"/></radialGradient>
 <radialGradient id="corona"><stop stop-color="#5efffa" stop-opacity=".88"/><stop offset="1" stop-color="#2881ff" stop-opacity="0"/></radialGradient>
 </defs>
 ${motion ? "<style>@media(prefers-reduced-motion:no-preference){.drift{animation:lab-sua-bien-scene 5s ease-in-out infinite}.tendrils{transform-origin:0 -40px;animation:vb-current 5s ease-in-out infinite}.bell{transform-origin:0 -40px;animation:vb-pump 5s ease-in-out infinite}@keyframes lab-sua-bien-scene{0%,100%{transform:translate(0,8px)}34%{transform:translate(0,-9px)}}@keyframes vb-current{0%,100%{transform:skewX(6deg)}54%{transform:skewX(-8deg) scaleY(1.09)}}@keyframes vb-pump{0%,100%{transform:scale(1,.96)}26%{transform:scale(.89,1.09)}62%{transform:scale(1.02,.97)}}}</style>" : ""}
 <g transform="rotate(-24)"><g class="drift">
 <ellipse cy="-82" rx="202" ry="155" fill="url(#corona)" opacity="${light * 0.7}"/>
 <g class="tendrils" fill="none" stroke-linecap="round">${filaments}${arms}</g>
 <g class="bell">
 <path d="M-151 -58C-155 -139 -88 -185 0 -185S155 -139 151 -58Q20 3 -151 -58Z" fill="url(#dome)" stroke="#b8fbff" stroke-width="1.5"/>
 ${ribs}<g fill="#fff">${flecks}</g>
 <ellipse cy="-55" rx="151" ry="26" fill="url(#rim)" opacity="${0.48 + 0.5 * light}"/>
 ${seq(32, (i) => `<path d="M${i * 9.35 - 150} ${point(-61 + 23 * sin((Math.PI * i) / 32))}q5 ${point(12 + 4 * sin(i))} 11 1" fill="none" stroke="${i % 3 ? "#e6ffff" : "#ffbeee"}" stroke-width="${i % 3 ? 2 : 3}"/>`)}
 ${seq(9, (i) => `<ellipse cx="${(i - 4) * 25}" cy="${point(-56 + sin(i) * 4)}" rx="9" ry="4" fill="white" opacity="${light}"/>`)}
 </g></g></g></svg>`;
}
export function LabSuaBienScene({
  locale = "vi",
  motion = true,
}: {
  locale?: "vi" | "en";
  motion?: boolean;
}) {
  const en = locale === "en";
  const { panel, value, frame, adjust, live, setLive, playing, canPlay } =
    useOptic(65, motion);
  const uri = React.useMemo(
    () =>
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(LabSuaBienSceneArt(frame, playing)),
    [frame, playing],
  );
  return (
    <section
      ref={panel}
      className="vb-root vb-lab-sua-bien-scene vb-optic"
      data-mode="1"
      style={
        {
          "--night": "#031637",
          "--beam": "#77eeff",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <Inspector src={uri} />
      <div className="vb-pane">
        <small>02 / {en ? "Jellyfish" : "Trôi"}</small>
        <label>
          <span>{en ? "Glow" : "Phát quang"}</span>
          <output>{value} %</output>
          <input
            type="range"
            aria-label={en ? "Glow" : "Phát quang"}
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
