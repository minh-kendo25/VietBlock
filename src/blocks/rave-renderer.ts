export type RaveShape = "braid" | "tides" | "shards";

type Point = { x: number; y: number; z: number };
const turn = Math.PI * 2;
const strandCount = 3;
const angularLoop = [
  { x: 0, y: -0.79 },
  { x: 0.49, y: -0.33 },
  { x: 0.76, y: 0.48 },
  { x: 0, y: 0.63 },
  { x: -0.76, y: 0.48 },
  { x: -0.49, y: -0.33 },
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Each of the three strands takes a different phase through the same cable.
// At screen-space crossings their depths alternate over and under.
export function weavePoint(
  shape: RaveShape,
  strand: number,
  t: number,
  time: number,
): Point {
  const turns = shape === "braid" ? 2 : 3;
  const phase = turn * (turns * t + strand / strandCount) - time * 0.75;
  const across = Math.cos(phase) * (shape === "tides" ? 0.23 : 0.17);
  const z = Math.sin(phase) * 0.37;
  if (shape === "tides") {
    return {
      x: 1.76 * t - 0.88,
      y: 0.29 * Math.sin(turn * (t - 0.06)) + across + 0.16 * (t - 0.5),
      z,
    };
  }

  if (shape === "shards") {
    const progress = t * angularLoop.length;
    const index = Math.floor(progress) % angularLoop.length;
    const start = angularLoop[index];
    const end = angularLoop[(index + 1) % angularLoop.length];
    const x = mix(start.x, end.x, progress % 1);
    const y = mix(start.y, end.y, progress % 1);
    const stretch = 1 + across * 1.85;
    return { x: x * stretch, y: y * stretch, z };
  }

  const orbit = turn * (t - 0.3);
  const x = Math.cos(orbit) * (0.68 + across);
  const y = Math.sin(orbit) * (0.51 + across);
  return { x: x - y * 0.38, y: y + x * 0.27, z };
}

function litGlaze(
  ctx: CanvasRenderingContext2D,
  color: string,
  edge: string,
  a: Point,
  b: Point,
) {
  const glaze = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
  glaze.addColorStop(0, edge);
  glaze.addColorStop(0.15, color);
  glaze.addColorStop(0.47, "#182329");
  glaze.addColorStop(0.69, color);
  glaze.addColorStop(0.83, "#fff5eb");
  glaze.addColorStop(1, color);
  return glaze;
}

export function createRaveRenderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return false;
    const scale = Math.min(window.devicePixelRatio || 1, 1.65, 920 / w);
    if (w === width && h === height && scale === dpr) return true;
    width = w;
    height = h;
    dpr = scale;
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    return true;
  }

  function draw(
    shape: RaveShape,
    palette: readonly [string, string, string],
    time: number,
    progress: number,
  ) {
    if (!width || !height) return;
    const context = ctx!;
    // The angular loop needs room for its tallest peak as the strands trade depth.
    const size = shape === "shards"
      ? Math.min(width * 0.385, height * 0.42)
      : Math.min(width * 0.44, height * 0.54);
    const project = (point: Point): Point => {
      const lens = size / (1 - point.z * 0.24);
      return {
        x: width * 0.53 + point.x * lens,
        y: height * 0.5 + point.y * lens,
        z: point.z,
      };
    };
    const wrap = (t: number) => shape === "tides" ? clamp(t) : (t + 1) % 1;
    const segments = Array.from({ length: strandCount }, (_, lane) => {
      const lead = clamp(progress * 1.23 - lane * 0.115);
      const extent = 0.08 + 0.92 * (lead * (2 - lead));
      const count = Math.max(8, Math.ceil(108 * extent));
      const width = lane === 1 ? 0.051 : 0.055;
      const colors = [palette[lane], palette[(lane + 1) % strandCount]] as const;
      const points = Array.from({ length: count + 1 }, (_, index) => {
        const t = (index / count) * extent;
        const center = weavePoint(shape, lane, t, time);
        const a = weavePoint(shape, lane, wrap(t - 0.006), time);
        const b = weavePoint(shape, lane, wrap(t + 0.006), time);
        const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const nx = (a.y - b.y) / length;
        const ny = (b.x - a.x) / length;
        // The loose end bends outward until it threads into the next crossing.
        const loose = (1 - lead) * Math.exp((t - extent) * 19);
        center.x += nx * loose * 0.19;
        center.y += ny * loose * 0.19;
        center.z += loose * 0.14;
        const taper = shape !== "tides" && lead === 1
          ? 1
          : 0.48 + 0.52 * Math.min(1, (extent - t) * 22);
        const breadth = width * taper;
        const twist = Math.cos(turn * (t * 3 + lane / strandCount) - time);
        const z = breadth * twist;
        const left = project({
          x: center.x - nx * breadth,
          y: center.y - ny * breadth,
          z: center.z - z,
        });
        const right = project({
          x: center.x + nx * breadth,
          y: center.y + ny * breadth,
          z: center.z + z,
        });
        return { left, right, z: center.z };
      });
      return points.slice(1).map((end, index) => ({
        start: points[index],
        end,
        depth: (end.z + points[index].z) / 2,
        colors,
      }));
    }).flat().sort((a, b) => a.depth - b.depth);

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineJoin = "round";
    context.lineWidth = 0.7;
    for (const { start, end, depth, colors } of segments) {
      const { left: a, right: b } = start;
      context.globalAlpha = 0.72 + clamp((depth + 0.37) / 0.74) * 0.28;
      context.fillStyle = context.strokeStyle = litGlaze(context, ...colors, a, b);
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.lineTo(end.right.x, end.right.y);
      context.lineTo(end.left.x, end.left.y);
      context.closePath();
      context.fill();
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  return { resize, draw };
}
