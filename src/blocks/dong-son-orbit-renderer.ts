type Point = { x: number; y: number; z: number };
type Ink = 0 | 1 | 2 | 3;
type Mark = Point & { ink: Ink; phase: number; seed: number; lane: number };
type Pixel = { x: number; y: number; depth: number; scale: number };
type Outline = readonly (readonly [number, number])[];

const TAU = Math.PI * 2;
const thickness = 0.29;
const cameraDistance = 4.9;
const colors = ["#ffbb65", "#fff1b4", "#e48a57", "#a9ddba"] as const;
const glows = ["#ffab54", "#ffdc87", "#fe8b49", "#8dd2a7"] as const;

const bird: Outline = [
  [-0.14, 0.034], [-0.05, -0.018], [-0.042, -0.047], [-0.139, -0.118],
  [-0.042, -0.10], [0.025, -0.059], [0.071, -0.049], [0.095, -0.032],
  [0.174, -0.037], [0.111, -0.009], [0.087, -0.006], [0.039, 0.042],
  [-0.066, 0.073], [-0.115, 0.1], [-0.093, 0.046],
];
const plumage: Outline = [
  [-0.105, -0.092], [-0.027, -0.056], [0.032, -0.014], [-0.057, 0.046],
];
const sun: Outline = Array.from({ length: 28 }, (_, index) => {
  const angle = (index / 28) * TAU - Math.PI / 2;
  const radius = index % 2 ? 0.08 : 0.255;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius];
});

function range(min: number, max: number, value: number) {
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

function smooth(min: number, max: number, value: number) {
  const t = range(min, max, value);
  return t * t * (3 - 2 * t);
}

export function dongSonGathering(time: number) {
  const phase = time % 12.8;
  return smooth(1.02, 3.95, phase) * (1 - smooth(9.3, 11.65, phase));
}

function orbitPoint(angle: number, radius: number, lift = 0): Point {
  const x = Math.cos(angle) * radius;
  const breadth = Math.sin(angle) * radius;
  const y = breadth * 0.26 + lift;
  return { x: x * 0.913 + y * 0.408, y: y * 0.913 - x * 0.408, z: breadth * 0.93 };
}

function birdPoint(x: number, y: number, index: number): Point {
  const angle = (index * TAU) / 9;
  const tx = x * 0.84;
  const ty = y * 0.84 - 0.55;
  return {
    x: tx * Math.cos(angle) - ty * Math.sin(angle),
    y: tx * Math.sin(angle) + ty * Math.cos(angle),
    z: 0.018,
  };
}

function pattern() {
  const marks: Mark[] = [];
  let randomState = 82041;
  function noise() {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    return randomState / 2 ** 32;
  }
  function add(x: number, y: number, z: number, ink: Ink) {
    const u = noise();
    marks.push({
      x, y, z, ink,
      phase: noise() * TAU,
      seed: noise(),
      lane: (u - 0.5) * 0.39,
    });
  }
  function ring(radius: number, count: number, ink: Ink, z = 0) {
    for (let index = 0; index < count; index++) {
      const angle = (index / count) * TAU;
      add(Math.cos(angle) * radius, Math.sin(angle) * radius, z, ink);
    }
  }
  function trace(outline: Outline, map: (x: number, y: number) => Point, ink: Ink, closed = true) {
    for (let index = 1; index <= outline.length - Number(!closed); index++) {
      const [x0, y0] = outline[index - 1];
      const [x1, y1] = outline[index % outline.length];
      const steps = Math.max(2, Math.round(Math.hypot(x0 - x1, y0 - y1) * 92));
      for (let step = 0; step < steps; step++) {
        const fraction = step / steps;
        const point = map(x0 + (x1 - x0) * fraction, y0 + (y1 - y0) * fraction);
        add(point.x, point.y, point.z, ink);
      }
    }
  }

  ring(1.015, 176, 0);
  ring(0.993, 140, 2);
  ring(0.949, 118, 0);
  ring(0.92, 114, 2);
  ring(0.819, 102, 0);
  ring(0.759, 104, 1);
  ring(0.704, 112, 0);
  ring(0.429, 82, 0);
  ring(0.344, 72, 0);
  ring(0.302, 62, 2);
  ring(0.078, 35, 1);
  ring(1.006, 112, 2, -thickness);
  ring(1.009, 106, 2, -0.17);
  for (let i = 0; i < 126; i++) {
    const angle = (i / 126) * TAU;
    add(Math.cos(angle) * 0.877, Math.sin(angle) * 0.877, 0.012, i % 3 === 0 ? 3 : 0);
    const angle2 = angle + Math.PI / 126;
    const radius = i % 2 ? 0.846 : 0.861;
    add(Math.cos(angle2) * radius, Math.sin(angle2) * radius, 0.012, 2);
  }
  trace(sun, (x, y) => ({ x, y, z: 0.022 }), 1);
  for (let index = 0; index < 9; index++) {
    const place = (x: number, y: number) => birdPoint(x, y, index);
    trace(bird, place, 1);
    trace(plumage, place, 0, false);
  }
  return marks;
}

function makeGlow(color: string) {
  const sprite = document.createElement("canvas");
  sprite.width = 32;
  sprite.height = 32;
  const context = sprite.getContext("2d");
  if (!context) return sprite;
  const glow = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, color + "dd");
  glow.addColorStop(0.22, color + "73");
  glow.addColorStop(0.52, color + "29");
  glow.addColorStop(1, color + "00");
  context.fillStyle = glow;
  context.fillRect(0, 0, 32, 32);
  return sprite;
}

export interface DongSonOrbitFrame {
  time: number;
  amount: number;
  yaw: number;
  pitch: number;
  moving: boolean;
}

export function createDongSonOrbitRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return null;
  const ctx = context;
  const particles = pattern();
  const sprites = glows.map(makeGlow);
  const unitCircle = Array.from({ length: 97 }, (_, index) => {
    const angle = index * TAU / 96;
    return { x: Math.cos(angle), y: Math.sin(angle) };
  });
  let width = 0;
  let height = 0;

  function resize(nextWidth: number, nextHeight: number) {
    width = nextWidth;
    height = nextHeight;
    const density = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
  }

  function draw({ time, amount, yaw, pitch, moving }: DongSonOrbitFrame) {
    if (!width || !height) return;
    const radius = Math.min(width * 0.305, height * 0.41);
    const centerX = width * 0.5;
    const centerY = height * 0.50;
    const xTurn = -0.34 + pitch + (moving ? Math.sin(time * 0.72) * 0.045 : 0);
    const yTurn = -0.32 + yaw + (moving ? Math.sin(time * 0.64) * 0.11 : 0);
    const sx = Math.sin(xTurn);
    const cx = Math.cos(xTurn);
    const sy = Math.sin(yTurn);
    const cy = Math.cos(yTurn);

    function project(x: number, y: number, z: number): Pixel {
      const turnedY = y * cx - z * sx;
      const turnedZ = y * sx + z * cx;
      const turnedX = x * cy + turnedZ * sy;
      const depth = turnedZ * cy - x * sy;
      const scale = cameraDistance / (cameraDistance - depth);
      return { x: centerX + turnedX * radius * scale, y: centerY + turnedY * radius * scale, depth, scale };
    }

    function outline(points: readonly Pixel[], closed = true) {
      if (points.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
      if (closed) ctx.closePath();
    }

    function circle(size: number, depth: number) {
      return unitCircle.map(({ x, y }) => project(x * size, y * size, depth));
    }

    function strokeRing(size: number, depth: number, color: string, lineWidth: number) {
      outline(circle(size, depth));
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    function drawOrbit(front: boolean) {
      for (const band of [1.34, 1.47]) {
        ctx.beginPath();
        let start = true;
        for (let sample = 0; sample <= 120; sample++) {
          const point = orbitPoint((sample / 120) * TAU, band);
          const p = project(point.x, point.y, point.z);
          if ((p.depth >= 0) !== front) {
            start = true;
          } else if (start) {
            ctx.moveTo(p.x, p.y);
            start = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.lineWidth = band === 1.34 ? 1 : 0.65;
        ctx.strokeStyle = front ? "#ffd38583" : "#94ad8f60";
        ctx.globalAlpha = (front ? 0.69 : 0.43) * (1 - amount * 0.66);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawBody() {
      const material = smooth(0.58, 0.97, amount);
      if (material === 0) return;
      ctx.globalAlpha = material;
      const front = circle(1.016, 0);
      const back = circle(1.012, -thickness);
      const faces = front.slice(0, -1).map((point, i) => ({
        points: [point, front[i + 1], back[i + 1], back[i]],
        depth: (point.depth + front[i + 1].depth + back[i + 1].depth + back[i].depth) / 4,
        light: Math.round(22 + 35 * (Math.cos(i / 96 * TAU - 2.22) + 1) / 2),
      }));
      faces.sort((a, b) => a.depth - b.depth);
      for (const face of faces) {
        const light = face.light;
        outline(face.points);
        ctx.fillStyle = `rgb(${light + 29} ${light + 8} ${light - 6})`;
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      strokeRing(1.012, -thickness, "#7f4b32", 1.7);
      strokeRing(1.015, -0.16, "#b37a48", 2.2);
      outline(front);
      const faceGradient = ctx.createRadialGradient(
        centerX - radius * 0.39, centerY - radius * 0.50, radius * 0.08,
        centerX + radius * 0.15, centerY + radius * 0.16, radius * 1.41,
      );
      faceGradient.addColorStop(0, "#895f38");
      faceGradient.addColorStop(0.34, "#5b3b24");
      faceGradient.addColorStop(0.67, "#392a1d");
      faceGradient.addColorStop(1, "#172b24");
      ctx.fillStyle = faceGradient;
      ctx.fill();
      ctx.strokeStyle = "#ebbc83";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (const size of [0.987, 0.958, 0.927, 0.819, 0.76, 0.705, 0.43, 0.344, 0.3]) {
        strokeRing(size, 0.003, "#100d0ab8", 3.4);
        strokeRing(size, 0.007, "#a5784ca5", 0.8);
      }
      outline(sun.map(([x, y]) => project(x, y, 0.023)));
      ctx.fillStyle = "#b48542";
      ctx.fill();
      ctx.strokeStyle = "#fcd796b3";
      ctx.lineWidth = 1.15;
      ctx.stroke();

      for (let index = 0; index < 9; index++) {
        outline(bird.map(([x, y]) => {
          const point = birdPoint(x, y, index);
          return project(point.x, point.y, point.z);
        }));
        ctx.fillStyle = "#c799559f";
        ctx.fill();
        ctx.strokeStyle = "#fecf8c69";
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    ctx.clearRect(0, 0, width, height);
    const aura = ctx.createRadialGradient(centerX, centerY, radius * 0.1, centerX, centerY, radius * 1.65);
    aura.addColorStop(0, "#b8793f3c");
    aura.addColorStop(0.52, "#98602c17");
    aura.addColorStop(1, "#b8793f00");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    for (let index = 0; index < 58; index++) {
      const x = ((index * 51.91) % 99) * width / 99;
      const y = ((index * 34.63 + 16) % 97) * height / 97;
      ctx.globalAlpha = (index % 5 === 0 ? 0.36 : 0.18) * (moving ? 0.8 + Math.sin(time + index) * 0.2 : 1);
      ctx.fillStyle = index % 3 === 0 ? colors[3] : colors[0];
      ctx.fillRect(x, y, index % 9 === 0 ? 1.6 : 1, 1);
    }
    ctx.globalAlpha = 1;
    drawOrbit(false);
    drawBody();
    drawOrbit(true);

    const motionPhase = time * 0.73;
    const intensities = [0.79, 0.92, 0.64, 0.79];
    for (let index = 0; index < particles.length; index++) {
      const particle = particles[index];
      const progress = smooth(particle.seed * 0.24, 0.74 + particle.seed * 0.26, amount);
      const angle = particle.phase + motionPhase * (0.73 + particle.seed * 0.61);
      const lift = Math.sin(particle.phase * 3 + time * 1.62) * (0.08 + particle.seed * 0.10);
      const orbit = orbitPoint(angle, 1.36 + particle.lane + Math.sin(angle * 3) * 0.085, lift);
      const back = 1 - progress;
      const depth = orbit.z * back + particle.z * progress + Math.sin(progress * Math.PI) * (particle.seed - 0.56) * 0.61;
      const point = project(
        orbit.x * back + particle.x * progress,
        orbit.y * back + particle.y * progress,
        depth,
      );
      // Hide rear wall sparks once their bronze surface has taken shape.
      if (amount > 0.88 && particle.z < -0.01 && point.depth < -0.26) continue;
      const size = (0.76 + particle.seed * 0.79) * point.scale * Math.max(0.7, radius / 138);
      const shine = moving ? 0.76 + Math.sin(time * 2.1 + particle.phase) * 0.23 : 0.94;
      const strength = intensities[particle.ink] * shine * (point.depth < -0.12 ? 0.74 : 1);
      if (index % 13 === 0) {
        ctx.globalAlpha = strength * (back * 0.62 + 0.28);
        const spread = size * (5.6 + back * 2);
        ctx.drawImage(sprites[particle.ink], point.x - spread / 2, point.y - spread / 2, spread, spread);
      }
      ctx.globalAlpha = strength;
      ctx.fillStyle = colors[particle.ink];
      ctx.fillRect(point.x - size / 2, point.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }

  return { resize, draw };
}
