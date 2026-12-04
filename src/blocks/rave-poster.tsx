import React, { useEffect, useRef, useState } from "react";

const lineup = [
  {
    name: "LUMA",
    time: "21:30",
    sound: "Acid house",
    color: "#d8ff50",
    second: "#52ffdb",
    shape: "braid",
  },
  {
    name: "NEON TIDE",
    time: "23:00",
    sound: "Melodic techno",
    color: "#ff8bec",
    second: "#b0a3ff",
    shape: "tides",
  },
  {
    name: "VOID MODE",
    time: "00:30",
    sound: "Industrial",
    color: "#ff9a51",
    second: "#fff382",
    shape: "shards",
  },
] as const;

type Act = (typeof lineup)[number];
type Point = { x: number; y: number; z: number };
type Ribbon = {
  at: (progress: number) => Point;
  width: number;
  closed?: boolean;
};
const turn = Math.PI * 2;
const folds = [
  { x: -0.72, y: 0.65, z: -0.16 },
  { x: -0.37, y: -0.69, z: 0.18 },
  { x: 0.24, y: -0.12, z: 0.42 },
  { x: -0.05, y: 0.44, z: -0.39 },
  { x: 0.77, y: -0.55, z: -0.02 },
];

const sculptures: Record<Act["shape"], Ribbon[]> = {
  braid: [
    {
      width: 0.22,
      closed: true,
      at(progress) {
        const t = progress * turn;
        const r = 0.63 + 0.2 * Math.cos(3 * t);
        return {
          x: r * Math.cos(2 * t + 0.52),
          y: r * Math.sin(2 * t + 0.52) * 0.88,
          z: 0.43 * Math.sin(3 * t),
        };
      },
    },
  ],
  tides: [-1, 0, 1].map((lane) => ({
    width: lane === 0 ? 0.16 : 0.2,
    at(progress) {
      const x = progress * 1.78 - 0.89;
      const t = progress * turn + lane * 0.98;
      return {
        x,
        y: lane * 0.36 + Math.sin(t) * 0.29 + x * 0.1,
        z: 0.37 * Math.cos(t),
      };
    },
  })),
  shards: [-1, 1].map((side) => ({
    width: side < 0 ? 0.2 : 0.17,
    at(progress) {
      const segment = progress * (folds.length - 1);
      const index = Math.min(folds.length - 2, Math.floor(segment));
      const t = segment - index;
      const a = folds[index];
      const b = folds[index + 1];
      return {
        x: side * (a.x + (b.x - a.x) * t) * 0.82 + side * 0.12,
        y: a.y + (b.y - a.y) * t + side * 0.1,
        z: side * (a.z + (b.z - a.z) * t),
      };
    },
  })),
};

function drawSculpture(canvas: HTMLCanvasElement, act: Act) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return false;
  const context = canvas.getContext("2d");
  if (!context) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75, 960 / width);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  const size = Math.min(width * 0.47, height * 0.53);
  const project = ({ x, y, z }: Point) => {
    const lens = size / (1 - z * 0.26);
    return { x: width * 0.52 + x * lens, y: height * 0.5 + y * lens };
  };
  const paths = sculptures[act.shape];
  const segments = paths.flatMap((ribbon, lane) => {
    const count = act.shape === "shards" ? 80 : 112;
    const points = Array.from({ length: count + 1 }, (_, index) => {
      const t = index / count;
      const center = ribbon.at(t);
      const a = ribbon.at(ribbon.closed ? (t - 1 / count + 1) % 1 : Math.max(0, t - 1 / count));
      const b = ribbon.at(ribbon.closed ? (t + 1 / count) % 1 : Math.min(1, t + 1 / count));
      const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const twist = Math.sin(t * turn * (act.shape === "braid" ? 2 : 1) + lane * 1.4);
      const breadth = (ribbon.width / 2) * (0.67 + 0.33 * Math.abs(twist));
      const nx = ((a.y - b.y) / length) * breadth;
      const ny = ((b.x - a.x) / length) * breadth;
      const nz = twist * breadth * 0.95;
      const left = project({ x: center.x - nx, y: center.y - ny, z: center.z - nz });
      const right = project({ x: center.x + nx, y: center.y + ny, z: center.z + nz });
      return { center, left, right, twist };
    });
    return points.slice(1).map((end, index) => ({
      start: points[index],
      end,
      depth: (end.center.z + points[index].center.z) / 2,
      lane,
      index,
    }));
  }).sort((a, b) => a.depth - b.depth);

  context.lineJoin = "round";
  context.lineCap = "round";
  for (const { start, end, depth, lane, index } of segments) {
    const { left: a, right: b } = start;
    const { left: c, right: d } = end;
    const near = Math.min(1, 0.54 + depth * 0.9 + start.twist * 0.12);
    const color = lane % 2 ? act.second : act.color;
    const glaze = context.createLinearGradient(a.x, a.y, b.x, b.y);
    glaze.addColorStop(0, act.second);
    glaze.addColorStop(0.14, color);
    glaze.addColorStop(0.4, "#142524");
    glaze.addColorStop(0.68, color);
    glaze.addColorStop(0.85, "#fff5e4");
    glaze.addColorStop(1, color);
    context.globalAlpha = 0.38 + 0.62 * near;
    context.fillStyle = glaze;
    context.strokeStyle = glaze;
    context.lineWidth = 0.55;
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.lineTo(d.x, d.y);
    context.lineTo(c.x, c.y);
    context.closePath();
    context.fill();
    context.stroke();
    context.globalAlpha = 0.1 + 0.16 * near;
    context.strokeStyle = index % 3 === 0 ? "#fff9df" : "#101615";
    context.lineWidth = 0.85;
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.stroke();
  }
  context.globalAlpha = 1;
  return true;
}

function RaveSculpture({ act }: { act: Act }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    function paint() {
      if (canvas && drawSculpture(canvas, act)) canvas.dataset.ready = "true";
    }
    paint();
    if (typeof ResizeObserver === "undefined") return;
    const resize = new ResizeObserver(paint);
    resize.observe(canvas);
    return () => resize.disconnect();
  }, [act]);

  return (
    <div className="vb-rave-sculpture" aria-hidden="true">
      <div className="vb-rave-sculpture-orbit" />
      <canvas className="vb-rave-ribbons" ref={ref} />
      <div className="vb-rave-coil">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export interface RavePosterProps {
  locale?: "vi" | "en";
}

export function RavePoster({ locale = "vi" }: RavePosterProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const act = lineup[selected];

  return (
    <section
      className="vb-root vb-edm vb-rave-poster"
      lang={locale}
      data-shape={act.shape}
      style={
        {
          "--rave-light": act.color,
          "--rave-edge": act.second,
        } as React.CSSProperties
      }
    >
      <header className="vb-rave-top">
        <p>{en ? "Warehouse electronic night" : "Đêm nhạc điện tử trong nhà kho"}</p>
        <time dateTime="2027-06-12">12.06.27 · ĐÀ NẴNG</time>
      </header>
      <div className="vb-rave-main">
        <div className="vb-rave-type">
          <h2 lang="en">
            AFTER<span>IMAGE</span>
          </h2>
          <div className="vb-rave-set" aria-live="polite">
            <time>{act.time}</time>
            <b>{act.name}</b>
            <span>{act.sound}</span>
          </div>
        </div>
        <RaveSculpture key={act.shape} act={act} />
      </div>
      <div
        className="vb-rave-lineup"
        role="group"
        aria-label={en ? "Select an artist" : "Chọn nghệ sĩ"}
      >
        {lineup.map((artist, index) => (
          <button
            key={artist.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>{artist.name}</span>
            <time>{artist.time}</time>
          </button>
        ))}
      </div>
    </section>
  );
}
