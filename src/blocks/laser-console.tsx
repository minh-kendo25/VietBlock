import React, { useId, useState } from "react";

const programs = [
  {
    id: "fan",
    vi: "Xòe quạt",
    en: "Fan",
    primary: "#7fdfff",
    secondary: "#fbb0ff",
  },
  {
    id: "cross",
    vi: "Đan chéo",
    en: "Cross",
    primary: "#ff91c4",
    secondary: "#ffd097",
  },
  {
    id: "tunnel",
    vi: "Đường hầm",
    en: "Tunnel",
    primary: "#9bffe2",
    secondary: "#c4b4ff",
  },
] as const;

type Program = (typeof programs)[number];
type Point = readonly [x: number, y: number];

const leftProjector: Point = [300, 251];
const rightProjector: Point = [580, 251];
const fanTargets: readonly Point[] = [
  [26, 111],
  [48, 66],
  [109, 25],
  [180, 2],
  [253, -6],
  [330, -8],
  [405, -6],
  [480, 3],
];
const crossTargets: ReadonlyArray<readonly [from: Point, to: Point]> = [
  [[274, 70], [651, 320]],
  [[315, 70], [738, 314]],
  [[359, 70], [808, 278]],
  [[606, 70], [229, 320]],
  [[565, 70], [142, 314]],
  [[521, 70], [72, 278]],
];
const roomPillars = [64, 121, 179, 230, 650, 701, 759, 816];
const floorPicks = [70, 166, 256, 350, 440, 530, 624, 714, 810];
const hazeGrain = Array.from({ length: 128 }, (_, i) => ({
  x: 32 + ((i * 149 + i * i * 7) % 816),
  y: 21 + ((i * 47 + i * i * 31) % 321),
  radius: i % 9 === 0 ? 1.3 : 0.65,
  alpha: 0.12 + (i % 7) * 0.047,
}));

function BeamCone({
  from,
  to,
  spread,
}: {
  from: Point;
  to: Point;
  spread: number;
}) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const widthX = (-dy / length) * spread;
  const widthY = (dx / length) * spread;

  return (
    <g>
      <polygon
        points={`${from[0]},${from[1]} ${to[0] - widthX},${to[1] - widthY} ${to[0] + widthX},${to[1] + widthY}`}
        fill="currentColor"
        opacity=".13"
      />
      <path
        d={`M${from[0]} ${from[1]}L${to[0]} ${to[1]}`}
        stroke="currentColor"
        strokeWidth="1.5"
        opacity=".88"
      />
      <path
        d={`M${from[0]} ${from[1]}L${to[0] + widthX * 0.45} ${to[1] + widthY * 0.45}`}
        stroke="currentColor"
        strokeWidth=".7"
        opacity=".5"
      />
    </g>
  );
}

function FanBeams() {
  return (
    <>
      <g className="vb-laser-channel-a">
        {fanTargets.map((target) => (
          <BeamCone key={target[0]} from={leftProjector} to={target} spread={22} />
        ))}
      </g>
      <g className="vb-laser-channel-b">
        {fanTargets.map(([x, y]) => (
          <BeamCone key={x} from={rightProjector} to={[880 - x, y]} spread={22} />
        ))}
      </g>
    </>
  );
}

function CrossBeams() {
  return crossTargets.map(([from, to], index) => (
    <g
      key={from[0]}
      className={index < 3 ? "vb-laser-channel-a" : "vb-laser-channel-b"}
    >
      <BeamCone from={from} to={to} spread={30} />
      <circle cx={from[0]} cy={from[1]} r="4" fill="currentColor" />
      <ellipse cx={to[0]} cy={to[1]} rx="23" ry="5" fill="currentColor" opacity=".28" />
    </g>
  ));
}

function TunnelBeams() {
  return (
    <>
      {[0.29, 0.38, 0.50, 0.65, 0.80, 0.98, 1.21, 1.49].map((scale, index) => (
        <g
          key={scale}
          className={index % 2 ? "vb-laser-channel-a" : "vb-laser-channel-b"}
          transform={`translate(440 ${157 + index * 6}) scale(${scale})`}
          opacity={0.37 + index * 0.08}
          fill="none"
          stroke="currentColor"
        >
          <path d="M-134 43L-164 -18 -123 -70 123 -70 164 -18 134 43 0 76Z" strokeWidth="2" />
          <path d="M-125 40L-154 -17 -116 -63 116 -63 154 -17 125 40 0 69Z" strokeWidth=".65" />
        </g>
      ))}
      <g className="vb-laser-channel-b">
        <BeamCone from={[440, 168]} to={[72, 314]} spread={29} />
        <BeamCone from={[440, 168]} to={[808, 314]} spread={29} />
      </g>
    </>
  );
}

function StageDrawing({ program }: { program: Program["id"] }) {
  const id = useId();
  const glow = `${id}-glow`;
  const haze = `${id}-haze`;
  const portal = `${id}-portal`;
  const deck = `${id}-deck`;
  const air = `${id}-air`;
  const floor = `${id}-floor`;
  return (
    <svg
      className="vb-laser-stage-art"
      viewBox="0 0 880 365"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={air} cx="50%" cy="72%" r="70%">
          <stop offset="0" stopColor="#242335" />
          <stop offset=".46" stopColor="#101119" />
          <stop offset="1" stopColor="#080910" />
        </radialGradient>
        <linearGradient id={floor} x2="0" y2="1">
          <stop offset="0" stopColor="#212137" />
          <stop offset="1" stopColor="#0b0c13" />
        </linearGradient>
        <linearGradient id={deck} x2="0" y2="1">
          <stop offset="0" stopColor="#363449" />
          <stop offset=".6" stopColor="#1b1b2b" />
          <stop offset="1" stopColor="#101018" />
        </linearGradient>
        <radialGradient id={portal}>
          <stop offset="0" stopColor="var(--laser-a)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--laser-b)" stopOpacity="0" />
        </radialGradient>
        <filter id={glow} x="-25%" y="-45%" width="150%" height="190%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="bloom" />
          <feMerge>
            <feMergeNode in="bloom" />
            <feMergeNode in="bloom" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={haze} x="-35%" y="-80%" width="170%" height="260%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <rect width="880" height="365" fill={`url(#${air})`} />
      <path d="M0 86L214 112 666 112 880 86V258L666 221H214L0 258Z" fill="#10111b" />
      <path d="M0 258L214 221H666L880 258V365H0Z" fill={`url(#${floor})`} />
      <g fill="none" stroke="#5e5a76" strokeOpacity=".37">
        {roomPillars.map((x) => {
          const end = 440 + (x - 440) * 0.81;
          return <path key={x} d={`M${x} 32L${end} 99V230L${x} 262`} />;
        })}
        {floorPicks.map((x) => (
          <path key={x} d={`M${440 + (x - 440) * 0.67} 232L${440 + (x - 440) * 1.56} 365`} />
        ))}
        <path d="M123 248H757M59 269H821M0 291H880M0 322H880M0 357H880" />
      </g>

      <path d="M243 221V164A197 106 0 0 1 637 164V221" fill="#11121e" stroke="#34344a" strokeWidth="18" />
      <path d="M259 223V166A181 97 0 0 1 621 166V223" fill="#13131f" stroke="#77708e" strokeOpacity=".52" strokeWidth="2" />
      <path d="M282 222V172A158 82 0 0 1 598 172V222" fill={`url(#${portal})`} fillOpacity=".29" stroke="#333348" strokeWidth="2" />
      <path d="M210 51H670L649 80H231Z" fill="#181923" stroke="#444154" />
      <path d="M231 80L252 53 277 80 305 53 331 80 360 53 386 80 413 53 440 80 467 53 494 80 520 53 549 80 575 53 603 80 628 53 649 80" fill="none" stroke="#777189" strokeOpacity=".55" />

      <path d="M202 259L241 222H639L678 259V279L640 294H240L202 279Z" fill={`url(#${deck})`} stroke="#4a485d" />
      <path d="M202 259H678M240 294V270H640V294" fill="none" stroke="#74708a" strokeOpacity=".58" />
      <path d="M360 225H520L544 241H336Z" fill="#292839" stroke="#66617c" />
      <path d="M284 253L291 240H308L315 253ZM565 253L572 240H589L596 253Z" fill="#222231" stroke="#736b85" />
      <g className="vb-laser-grain" fill="#e9e1ff">
        {hazeGrain.map(({ x, y, radius, alpha }, i) => (
          <circle key={i} cx={x} cy={y} r={radius} opacity={alpha} />
        ))}
      </g>
      <g className="vb-laser-lit">
        <g className="vb-laser-haze" filter={`url(#${haze})`}>
          <ellipse cx="373" cy="239" rx="214" ry="38" fill="var(--laser-a)" opacity=".18" />
          <ellipse cx="548" cy="210" rx="181" ry="54" fill="var(--laser-b)" opacity=".19" />
          <ellipse cx="440" cy="305" rx="220" ry="24" fill="var(--laser-b)" opacity=".16" />
        </g>
        <g filter={`url(#${glow})`}>
          <g className="vb-laser-cue" key={program}>
            {program === "fan" && <FanBeams />}
            {program === "cross" && <CrossBeams />}
            {program === "tunnel" && <TunnelBeams />}
          </g>
          <path d="M260 219V166A180 97 0 0 1 620 166V219" fill="none" stroke="var(--laser-b)" strokeWidth="1.8" opacity=".77" />
          <path d="M208 261H672M243 279H635" fill="none" stroke="var(--laser-a)" strokeWidth="1.5" opacity=".7" />
          <circle cx={leftProjector[0]} cy={leftProjector[1]} r="3.2" fill="var(--laser-a)" />
          <circle cx={rightProjector[0]} cy={rightProjector[1]} r="3.2" fill="var(--laser-b)" />
        </g>
      </g>
    </svg>
  );
}

export interface LaserConsoleProps {
  locale?: "vi" | "en";
}

export function LaserConsole({ locale = "vi" }: LaserConsoleProps) {
  const en = locale === "en";
  const title = useId();
  const [active, setActive] = useState(0);
  const [power, setPower] = useState(76);
  const [blackout, setBlackout] = useState(false);
  const program = programs[active];
  const lit = !blackout && power > 0;

  return (
    <section
      className="vb-root vb-edm vb-laser"
      lang={locale}
      aria-labelledby={title}
      data-program={program.id}
      data-lit={lit}
      style={
        {
          "--laser-a": program.primary,
          "--laser-b": program.secondary,
          "--laser-power": lit ? power / 100 : 0,
        } as React.CSSProperties
      }
    >
      <header className="vb-laser-title">
        <h2 id={title}>{en ? "Laser console" : "Điều khiển laser"}</h2>
        <span className="vb-laser-status">
          {lit ? (en ? "Lights on" : "Đèn đang bật") : en ? "Lights off" : "Đèn tắt"}
        </span>
      </header>
      <div className="vb-laser-stage">
        <StageDrawing program={program.id} />
      </div>
      <div className="vb-laser-controls">
        <div className="vb-laser-cues">
          <span className="vb-laser-control-label" aria-hidden="true">
            {en ? "Beam pattern" : "Dáng tia"}
          </span>
          <div
            className="vb-laser-patterns"
            role="group"
            aria-label={en ? "Beam pattern" : "Dáng tia laser"}
          >
            {programs.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                {item[locale]}
              </button>
            ))}
          </div>
        </div>
        <label className="vb-laser-fader">
          <span className="vb-laser-control-label">{en ? "Intensity" : "Cường độ"}</span>
          <output>{power}%</output>
          <input
            type="range"
            aria-label={en ? "Intensity" : "Cường độ"}
            min="0"
            max="100"
            value={power}
            onChange={(event) => setPower(event.currentTarget.valueAsNumber)}
          />
        </label>
        <button
          type="button"
          className="vb-laser-blackout"
          aria-pressed={blackout}
          onClick={() => setBlackout((value) => !value)}
        >
          {en ? "Blackout" : "Tắt đèn"}
        </button>
      </div>
    </section>
  );
}
