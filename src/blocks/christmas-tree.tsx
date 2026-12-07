import React, { useId, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

export interface ChristmasTreeProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

const messages = {
  vi: {
    title: "Thắp sáng đêm Noel",
    description: "Dây đèn lấp lánh giữa tán thông, tuyết rơi quanh những hộp quà.",
    lighting: "Màu đèn cây thông",
    modes: ["Ánh vàng", "Đa sắc"],
    art: "Cây thông Noel phủ tuyết, quấn dây đèn và đặt cạnh các hộp quà.",
  },
  en: {
    title: "Light up Christmas",
    description: "String lights twinkle in the evergreen branches as snow falls around the gifts.",
    lighting: "Christmas tree lighting",
    modes: ["Warm lights", "Multicolor"],
    art: "A snow-dusted Christmas tree wrapped in lights beside wrapped gifts.",
  },
};

const lightingModes = ["amber", "festive"] as const;
const forestColors = ["#102d26", "#173b30", "#214c3b", "#2d5d48", "#3b7359", "#548770", "#7ba38b", "#c4d7c6"];
const turn = Math.PI * 2;
const center = 334;
const coordinate = (value: number) => Math.round(value * 10) / 10;

function pineGeometry() {
  let seed = 2819;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const boughs = forestColors.slice(0, 6).map((): string[] => []);
  const needles = forestColors.map((): string[] => []);
  const frost: string[] = [];
  function line(shade: number, x: number, y: number, toX: number, toY: number) {
    const path = needles[Math.max(0, Math.min(needles.length - 1, shade))];
    path.push(`M${coordinate(x)} ${coordinate(y)}l${coordinate(toX - x)} ${coordinate(toY - y)}`);
  }

  for (let level = 0; level < 27; level++) {
    const height = level / 26;
    const tierY = 101 + height * 435;
    const skirt = Math.cos(height * turn * 5.65);
    const spread = (14 + Math.pow(height, 1.045) * 181) * (1 + skirt * .055);
    for (let arm = 0; arm < 8; arm++) {
      const angle = (arm + level * .37) * turn / 8;
      const depth = Math.sin(angle);
      const reach = Math.cos(angle) * spread * (.87 + random() * .18);
      const branchRise = spread * (.12 + depth * .18) + random() * 8 - 1;
      const rootX = center + Math.sin(level * .48) * 4.5;
      const shade = Math.max(0, Math.min(5, Math.round(2.25 + depth * 1.75 - reach / spread * .9)));
      const needleSpan = 5 + height * 12 + random() * 5;

      // Broad overlapping boughs give the thinner needle strokes a shaded volume.
      boughs[shade].push(
        `M${coordinate(rootX)} ${coordinate(tierY)}q${coordinate(reach * .52)} ${coordinate(-needleSpan)} ${coordinate(reach)} ${coordinate(branchRise)}q${coordinate(reach * -.22)} ${coordinate(needleSpan * .36)} ${coordinate(reach * -.44)} ${coordinate(needleSpan * .4)}q${coordinate(reach * -.34)} ${coordinate(needleSpan * .44)} ${coordinate(reach * -.56)} ${coordinate(-branchRise - needleSpan * .4)}Z`,
      );
      line(Math.max(0, shade - 1), rootX, tierY, rootX + reach, tierY + branchRise);

      for (let twig = 1; twig <= 7; twig++) {
        const along = twig / 7.6;
        const x = rootX + reach * along;
        const y = tierY + branchRise * along - Math.sin(along * Math.PI) * needleSpan * .33;
        const fanned = (6 + random() * 13) * (.64 + height * .55) * (1 - along * .47);
        const twigX = x + (reach * .2 + (twig % 2 ? -5 : 5)) * (.67 + random() * .42);
        const twigY = y - fanned * (twig % 2 ? .96 : -.48);
        line(shade, x, y, twigX, twigY);
        for (let needle = 1; needle <= 4; needle++) {
          const f = needle / 4;
          const needleX = x + (twigX - x) * f;
          const needleY = y + (twigY - y) * f;
          const length = (2.5 + random() * 7.5) * (.68 + height * .65);
          const tone = shade + (random() > .75 ? 2 : 1);
          line(tone, needleX, needleY, needleX + reach * .026 - length * .48, needleY - length);
          line(tone, needleX, needleY, needleX + reach * .036 + length * .46, needleY + length * .45);
          if (depth > .15 && random() > .89) {
            line(7, needleX, needleY, needleX - length * .48, needleY - length * .9);
          }
        }
      }

      if (level > 1 && depth >= .08 && Math.abs(reach) > spread * .6 && random() > .32) {
        const x = coordinate(rootX + reach * .68);
        const y = coordinate(tierY + branchRise * .68 - needleSpan * .52);
        frost.push(`M${x} ${y}q${coordinate(reach * .16)} -3 ${coordinate(reach * .3)} ${coordinate(branchRise * .22 + 3)}`);
      }
    }
  }

  return {
    boughs: boughs.map((paths) => paths.join("")),
    needles: needles.map((paths) => paths.join("")),
    frost: frost.join(""),
  };
}

const pine = pineGeometry();
const swags = [
  { y: 168, width: 32, drop: 12 },
  { y: 225, width: 56, drop: 18 },
  { y: 283, width: 82, drop: 25 },
  { y: 342, width: 107, drop: 28 },
  { y: 404, width: 137, drop: 35 },
  { y: 463, width: 166, drop: 45 },
  { y: 517, width: 183, drop: 47 },
];
const ornaments = [
  [344, 178, 8], [305, 260, 9], [386, 257, 10], [375, 331, 12], [280, 355, 10],
  [231, 395, 8], [416, 419, 12], [339, 455, 13], [260, 482, 12], [453, 483, 11],
  [194, 514, 9], [388, 541, 12],
];

function Gift({ x, y, width, height, body, ribbon }: {
  x: number;
  y: number;
  width: number;
  height: number;
  body: string;
  ribbon: string;
}) {
  const middle = width / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={middle + 7} cy={height - 1} rx={middle + 19} ry="6.5" fill="#0b2119" opacity=".34" />
      <path d={`M0 0 ${width} 0 ${width + 18} -11 18 -11Z`} fill={body} />
      <path d={`M0 0 ${width} 0 ${width + 18} -11 18 -11Z`} fill="#fff5da" opacity=".12" />
      <path d={`M0 0h${width}v${height}H0Z`} fill={body} />
      <path d={`M${width} 0l18-11v${height}l-18 11Z`} fill="#0d1815" opacity=".7" />
      <path d={`M0 ${height}h${width}V3H0Z`} fill="#080f0c" opacity=".23" />
      <path d={`M${middle - 4} ${height}V0l18-11h8L${middle + 4} 0v${height}Z`} fill={ribbon} />
      <path d={`M${middle} -4c-34-11-13-23 0 0 13-24 32-12 0 0Z`} fill="none" stroke={ribbon} strokeWidth="2.3" />
      <path d={`M0 1h${width}l18-11`} fill="none" stroke="#ffeece" opacity=".24" />
    </g>
  );
}

function TreeArt({ label, preview }: { label: string; preview: boolean }) {
  const id = useId();
  const base = `${id}-pine`;
  const halo = `${id}-halo`;
  const star = `${id}-star`;
  const glass = `${id}-glass`;
  const snowLight = `${id}-snow-light`;
  const floor = `${id}-floor`;

  return (
    <svg className="vb-christmas-tree-art" viewBox="0 0 650 695" role={preview ? undefined : "img"} aria-label={preview ? undefined : label} aria-hidden={preview || undefined}>
      <defs>
        <linearGradient id={base} x1="12%" x2="88%" y2="86%">
          <stop stopColor="#629477" />
          <stop offset=".4" stopColor="#315d48" />
          <stop offset=".75" stopColor="#1c4034" />
          <stop offset="1" stopColor="#123128" />
        </linearGradient>
        <radialGradient id={halo}>
          <stop stopColor="#e7ae67" stopOpacity=".31" />
          <stop offset=".43" stopColor="#ba9759" stopOpacity=".1" />
          <stop offset="1" stopColor="#9ab49a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={star} x1="0%" x2="100%" y2="100%">
          <stop stopColor="#fff6ca" />
          <stop offset=".48" stopColor="#ffcf79" />
          <stop offset="1" stopColor="#a8622c" />
        </linearGradient>
        <radialGradient id={glass} cx="32%" cy="24%" r="77%">
          <stop stopColor="#fff7dd" stopOpacity=".92" />
          <stop offset=".24" stopColor="#f5dbab" stopOpacity=".37" />
          <stop offset=".61" stopColor="#f3d9a1" stopOpacity="0" />
          <stop offset="1" stopColor="#15241d" stopOpacity=".66" />
        </radialGradient>
        <linearGradient id={snowLight} x2="100%" y2="100%">
          <stop stopColor="#e0ecdc" stopOpacity=".78" />
          <stop offset="1" stopColor="#a6bfad" stopOpacity=".29" />
        </linearGradient>
        <radialGradient id={floor}>
          <stop stopColor="#ccae7c" stopOpacity=".49" />
          <stop offset=".68" stopColor="#9c9579" stopOpacity=".16" />
          <stop offset="1" stopColor="#9c9579" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="334" cy="315" r="315" fill={`url(#${halo})`} />
      <g className="vb-christmas-tree-arch" fill="none" stroke="currentColor">
        <path d="M117 584V259a217 217 0 0 1 434 0v325M138 584V259a196 196 0 0 1 392 0v325" />
        <path d="M102 584h465M334 45v538M122 263h423" strokeDasharray="3 8" />
        <path d="M100 259h34m400 0h35M117 568h25m386 0h25" />
      </g>
      <ellipse cx="336" cy="625" rx="295" ry="40" fill={`url(#${floor})`} />
      <path d="M102 621c74 9 103-9 179-9 95 0 120 16 272 5M146 633c72 2 112-5 145-4m87 6c67-1 94 7 155-2" fill="none" stroke="#d6d6b4" strokeOpacity=".23" />
      <path d="M320 542h27l6 74h-39Z" fill="#403529" />
      <path d="M329 540l-5 64m17-72 6 68" stroke="#995b36" strokeWidth="2" opacity=".6" />

      <path
        d="M334 86C321 134 297 159 284 198Q269 234 255 244L262 236Q243 283 217 311Q209 323 201 329L221 320Q190 366 164 399L187 393Q143 444 132 467L153 463Q129 497 125 537C156 565 193 568 220 562Q258 581 290 571Q325 593 360 580Q394 593 431 567Q463 580 492 559Q522 566 538 547Q556 538 533 512L547 516Q523 492 504 461L518 470Q489 433 477 406L490 413Q468 390 447 347L463 360Q435 326 420 293L431 300Q406 265 392 231L401 239Q379 203 370 174Q346 138 334 86Z"
        fill={`url(#${base})`}
      />
      {pine.boughs.map((path, index) => (
        <path key={forestColors[index]} d={path} fill={forestColors[index]} fillOpacity=".68" />
      ))}
      {pine.needles.map((path, index) => (
        <path key={forestColors[index]} d={path} fill="none" stroke={forestColors[index]} strokeWidth={index === 7 ? 1.1 : 1.88 - index * .115} strokeOpacity={index === 7 ? .79 : .9} strokeLinecap="round" />
      ))}
      <path d={pine.frost} fill="none" stroke={`url(#${snowLight})`} strokeWidth="1.65" strokeLinecap="round" />

      {swags.map(({ y, width, drop }, row) => (
        <g key={y}>
          <path
            d={`M${center - width} ${y} Q${center - width * .15} ${y + drop * 2.5} ${center + width} ${y - 3}`}
            fill="none" stroke="#d0aa69" strokeWidth="1.3" strokeOpacity=".77"
          />
          {Array.from({ length: row + 7 }, (_, index) => {
            const t = index / (row + 6);
            const x = center + width * (t * 2 - 1.0 - .3 * t * (1 - t));
            const bulbY = y + t * (1 - t) * drop * 5 - 3 * t;
            const color = (row * 3 + index) % 5;
            const duration = 4.8 + ((row * 11 + index * 7) % 17) * .22;
            const phase = ((row * 47 + index * 29) % 100) / 100;
            const glowStyle = { animationDuration: duration + "s", animationDelay: -phase * duration + "s" };
            return (
              <g key={index} className="vb-christmas-tree-bulb" data-tone={color}>
                <circle cx={x} cy={bulbY} r={row > 3 ? 2.4 : 1.9} opacity=".8" />
                <g className="vb-christmas-tree-glow" style={glowStyle}>
                  <circle cx={x} cy={bulbY} r={row > 3 ? 12 : 9} opacity=".18" />
                  <circle cx={x} cy={bulbY} r={row > 3 ? 6.8 : 4.8} opacity=".4" />
                  <circle cx={x - .4} cy={bulbY - .4} r="1.25" fill="#fff6dc" />
                </g>
              </g>
            );
          })}
        </g>
      ))}

      {ornaments.map(([x, y, r], index) => (
        <g key={x} data-tone={index % 5} className="vb-christmas-tree-bauble">
          <path d={`M${x} ${y - r}v-10`} stroke="#c89d62" strokeWidth="1" />
          <rect x={x - r * .25} y={y - r - 3} width={r * .5} height="4" rx="1" fill="#c89d62" />
          <circle cx={x} cy={y} r={r} className="vb-christmas-tree-bauble-color" />
          <circle cx={x} cy={y} r={r} fill={`url(#${glass})`} stroke="#f2d0a2" strokeOpacity=".41" />
          {index % 2 === 1 && (
            <path d={`M${x - r * .94} ${y - r * .08}q${r * .72} ${r * .65} ${r * 1.83} ${r * .21}`} stroke="#fae5bc" strokeWidth="1.15" strokeOpacity=".53" fill="none" />
          )}
          <path d={`M${x - r * .55} ${y - r * .39}q${r * .19} ${-r * .31} ${r * .49} ${-r * .37}`} stroke="#fff3cf" strokeWidth="1.3" strokeOpacity=".8" fill="none" />
        </g>
      ))}

      <g className="vb-christmas-tree-star">
        <circle cx="334" cy="73" r="72" fill={`url(#${halo})`} />
        <path d="m334 34 9 26 30 1-23 18 7 28-23-17-24 17 8-28-24-18 30-1Z" fill={`url(#${star})`} stroke="#f9db9b" strokeWidth="1.4" />
        <path d="M334 34v39l39-12-39 12 23 34-23-34-24 34 24-34-40-12 40 12Z" fill="#fff0b3" opacity=".58" />
        <path d="m334 52 1 17 13 4-13 1-1 16-2-16-12-1 12-4Z" fill="#fff9e7" />
      </g>

      <Gift x={166} y={584} width={67} height={49} body="#843f3a" ribbon="#e8b574" />
      <Gift x={234} y={601} width={79} height={43} body="#2d6253" ribbon="#e4bb79" />
      <Gift x={396} y={572} width={65} height={54} body="#824338" ribbon="#ecc584" />
      <Gift x={452} y={599} width={61} height={37} body="#b39467" ribbon="#5f5e43" />
      <Gift x={347} y={615} width={64} height={33} body="#8d6d4f" ribbon="#edc988" />
    </svg>
  );
}

const snow = Array.from({ length: 44 }, (_, index) => {
  const nearby = index % 9 === 0;
  const distance = (index * 7 % 13) / 12;
  const duration = (nearby ? 8.5 : 13) + distance * 8;
  return {
    left: ((index * 67 % 103) - 1) + "%",
    "--tree-snow-y": (4 + (index * 23 % 89)) + "%",
    "--tree-snow-drift": ((index * 19 % 27) - 13) * (nearby ? 1 : .56) + "vw",
    "--tree-snow-size": ((nearby ? 3.9 : 1.25) + distance * (nearby ? 1.6 : 2.25)) + "px",
    "--tree-snow-opacity": (nearby ? .61 : .48) + distance * .36,
    "--tree-snow-duration": duration + "s",
    "--tree-snow-delay": -((index * 37 % 101) / 101) * duration + "s",
  } as React.CSSProperties;
});
const previewSnow = snow.filter((_, index) => index % 3 === 0);

export function ChristmasTree({ locale = "vi", preview = false }: ChristmasTreeProps) {
  const [lights, setLights] = useState<(typeof lightingModes)[number]>("amber");
  const motion = useMotionEnabled() && !preview;
  const text = messages[locale];

  return (
    <section className="vb-root vb-christmas-tree" lang={locale} data-preview={preview} data-lights={lights} data-animate={motion}>
      <div className="vb-christmas-tree-snow" aria-hidden="true">
        {(preview ? previewSnow : snow).map((flake) => <span key={flake.left} style={flake} />)}
      </div>
      <div className="vb-christmas-tree-copy">
        <h2>{text.title}</h2>
        {!preview && (
          <>
            <p>{text.description}</p>
            <div className="vb-christmas-tree-lighting" role="group" aria-label={text.lighting}>
              {lightingModes.map((mode, index) => (
                <button key={mode} type="button" aria-pressed={mode === lights} onClick={() => setLights(mode)}>
                  {text.modes[index]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <TreeArt label={text.art} preview={preview} />
    </section>
  );
}
