export type RiverScene = "dawn" | "market" | "dusk";

type Point = readonly [x: number, y: number, z: number];
type Surface = { points: Point[]; tone: Tone };
type Boat = { x: number; z: number; heading: number; size: number };

const palettes = {
  dawn: {
    skyTop: "#82a7a8", skyHaze: "#f1d8a4", haze: "#a9b6a1", sun: "#fff2bc", waterNear: "#25665e",
    waterFar: "#8da597", leaf: "#415e3a", leafLight: "#779052", grass: "#758d50", grassLight: "#98a76d",
    soil: "#674d37", soilLight: "#a4874d", trunk: "#826345", wood: "#422d25", woodLight: "#b77a49",
    tarp: "#ce9c66", fruit: "#d8a84d", glint: "#e6d99b",
  },
  market: {
    skyTop: "#82b0be", skyHaze: "#f2ddaa", haze: "#a4bbab", sun: "#fff2b7", waterNear: "#397a75",
    waterFar: "#a3b7a4", leaf: "#3d623e", leafLight: "#779756", grass: "#779851", grassLight: "#a1ad6a",
    soil: "#74543a", soilLight: "#af9058", trunk: "#846142", wood: "#513427", woodLight: "#be864c",
    tarp: "#d5945a", fruit: "#edbd52", glint: "#f5e5bd",
  },
  dusk: {
    skyTop: "#6c8290", skyHaze: "#e3ab80", haze: "#b1a296", sun: "#fade9c", waterNear: "#2f5568",
    waterFar: "#ad8882", leaf: "#344b40", leafLight: "#647452", grass: "#5e7352", grassLight: "#828765",
    soil: "#584135", soilLight: "#977256", trunk: "#704d40", wood: "#402d2b", woodLight: "#a56b48",
    tarp: "#b36f4e", fruit: "#c28c50", glint: "#ffcb9b",
  },
} as const;

type Tone = Exclude<keyof typeof palettes.dawn, "skyTop" | "skyHaze" | "haze" | "sun" | "waterNear" | "waterFar" | "glint">;
type Palette = Record<keyof typeof palettes.dawn, string>;

const boatScenes: Record<RiverScene, Boat[]> = {
  dawn: [{ x: 1.15, z: 6.9, heading: 0.60, size: 1.17 }, { x: -1.5, z: 25, heading: -0.2, size: 0.72 }],
  market: [{ x: 1.46, z: 6.7, heading: 0.66, size: 1.23 }, { x: -1.85, z: 17, heading: 0.24, size: 0.91 }, { x: 0.36, z: 26, heading: -0.2, size: 0.67 }],
  dusk: [{ x: 0.65, z: 9.7, heading: -0.47, size: 1.12 }, { x: 1.47, z: 34, heading: 0.21, size: 0.65 }],
};

const depths = [-5, -2, 1, 4, 7, 10, 13, 17, 21, 25, 30, 35, 41, 48, 56, 65, 77, 90, 107, 129, 155, 185, 220, 270];

function channel(z: number) {
  return Math.sin(z * 0.096) * 2.15 + Math.sin(z * 0.038 + 0.5) * 2.35 - 0.9;
}

function bank(z: number, side: number) {
  const width = 4.95 + Math.max(z, 0) * 0.027;
  return channel(z) + side * (width + 0.38 * Math.sin(z * 0.225 + side));
}

function random(index: number) {
  const value = Math.sin(index * 117.214) * 43758.5453;
  return value - Math.floor(value);
}

function landMesh() {
  const surfaces: Surface[] = [];
  for (const side of [-1, 1]) {
    for (let i = 1; i < depths.length; i++) {
      const from = depths[i - 1], to = depths[i];
      const previous = bank(from, side), next = bank(to, side);
      const rimA = 0.51 + 0.23 * Math.sin(from * 0.19 + side);
      const rimB = 0.51 + 0.23 * Math.sin(to * 0.19 + side);
      const footA: Point = [previous, 0, from], footB: Point = [next, 0, to];
      const lipA: Point = [previous + side * 0.66, rimA, from];
      const lipB: Point = [next + side * 0.66, rimB, to];
      const grassA: Point = [previous + side * 4.5, 0.62, from];
      const grassB: Point = [next + side * 4.5, 0.62, to];
      surfaces.push(
        { points: [footA, footB, lipB, lipA], tone: side === 1 ? "soil" : "soilLight" },
        { points: [lipA, lipB, grassB, grassA], tone: "grass" },
        { points: [grassA, grassB, [next + side * (25 + to * 0.36), 1.12, to], [previous + side * (25 + from * 0.36), 1.12, from]], tone: "grass" },
      );
    }
  }
  return surfaces;
}

function palms() {
  const foliage: Surface[] = [];
  for (const side of [-1, 1]) {
    for (let n = 0; n < 20; n++) {
      const seed = 40 * (side + 1) + n;
      const z = 2.4 + n * 3.05 + random(seed + 0.18) * 2.2;
      const x = bank(z, side) + side * (0.9 + 3.0 * random(seed + 0.73));
      const scale = 0.58 + random(seed + 0.39) * 0.59;
      const lean = (random(seed + 2.9) - 0.5) * 0.75;
      const crownY = 0.65 + 2.72 * scale;
      const crownX = x + lean;
      foliage.push(
        { points: [[x - 0.10, 0.53, z], [x + 0.1, 0.53, z], [x + lean * 0.38 + 0.063, crownY * 0.60, z], [x + lean * 0.38 - 0.054, crownY * 0.60, z]], tone: "trunk" },
        { points: [[x + lean * 0.38 - 0.054, crownY * 0.60, z], [x + lean * 0.38 + 0.063, crownY * 0.60, z], [crownX + 0.035, crownY, z + 0.10], [crownX - 0.038, crownY, z + 0.10]], tone: "woodLight" },
      );
      for (let frond = 0; frond < 6; frond++) {
        const angle = frond * Math.PI / 3 + random(seed + 3.8) * Math.PI * 2;
        const length = (0.93 + random(seed + frond * 0.183) * 0.56) * scale;
        const direction = Math.cos(angle), along = Math.sin(angle);
        const root: Point = [crownX, crownY, z + 0.10];
        const cusp: Point = [crownX + direction * length * 0.50, crownY + length * 0.25, z + along * length * 0.50];
        const edge: Point = [crownX + direction * length * 0.58 - along * 0.14 * scale, crownY + 0.02, z + along * length * 0.58 + direction * 0.14 * scale];
        const tip: Point = [crownX + direction * length, crownY - length * 0.16, z + along * length];
        foliage.push(
          { points: [root, cusp, tip, edge], tone: frond % 2 ? "leaf" : "leafLight" },
          { points: [root, edge, tip], tone: "leaf" },
        );
      }
      if (n % 3 !== 0) continue;
      for (let frond = 0; frond < 5; frond++) {
        const offset = (frond - 2) * 0.22;
        const baseX = bank(z + 0.92, side) + side * 0.65;
        foliage.push({
          points: [[baseX, 0.23, z + 0.92], [baseX + offset * 0.83 - 0.13, 0.61, z + 1.05], [baseX + offset * 2.1, 1.16 - Math.abs(offset) * 0.50, z + 1.11], [baseX + offset * 0.97 + 0.13, 0.66, z + 1.04]],
          tone: frond % 2 ? "leaf" : "leafLight",
        });
      }
    }
  }
  return foliage;
}

function riverHouse(): Surface[] {
  const z = 29, x = bank(z, 1) + 2.1;
  const v = (a: number, b: number, c: number): Point => [x + a, b, z + c];
  return [
    { points: [v(-1.2, 0.66, -0.9), v(-1.1, 0.66, -0.9), v(-1.1, 1.12, -0.9), v(-1.2, 1.12, -0.9)], tone: "wood" },
    { points: [v(1.01, 0.66, -0.9), v(1.12, 0.66, -0.9), v(1.12, 1.12, -0.9), v(1.01, 1.12, -0.9)], tone: "wood" },
    { points: [v(-1.21, 1.07, -0.93), v(1.18, 1.07, -0.93), v(1.18, 2.18, -0.93), v(-1.21, 2.18, -0.93)], tone: "woodLight" },
    { points: [v(-1.21, 1.07, -0.93), v(-1.21, 1.07, 0.81), v(-1.21, 2.18, 0.81), v(-1.21, 2.18, -0.93)], tone: "trunk" },
    { points: [v(-1.49, 2.09, -1.16), v(1.44, 2.09, -1.16), v(1.44, 2.75, 0.06), v(-1.49, 2.75, 0.06)], tone: "tarp" },
    { points: [v(-1.49, 2.75, 0.06), v(1.44, 2.75, 0.06), v(1.44, 2.12, 1.01), v(-1.49, 2.12, 1.01)], tone: "soil" },
    { points: [v(-0.55, 1.07, -0.947), v(0.02, 1.07, -0.947), v(0.02, 1.93, -0.947), v(-0.55, 1.93, -0.947)], tone: "wood" },
  ];
}

function lowPlants(): Surface[] {
  const plants: Surface[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 28; i++) {
      const seed = i + 34 * side;
      const z = 1 + i * 3.46 + random(seed + 1.23) * 3.0;
      const x = bank(z, side) + side * (1.05 + random(seed + 0.427) * 2.6);
      for (let blade = 0; blade < 3; blade++) {
        const dx = (blade - 1) * 0.12;
        const height = 0.13 + random(seed + blade * 0.129) * 0.29;
        plants.push({
          points: [[x - 0.13, 0.63, z], [x + dx * 3.1, 0.63 + height, z - 0.22 + dx], [x + 0.11, 0.63, z]],
          tone: blade % 2 ? "grassLight" : "leafLight",
        });
      }
    }
    for (let i = 0; i < 22; i++) {
      const z = 57 + i * 5.8;
      const x = bank(z, side) + side * (2.6 + random(i + side * 0.18) * 4.8);
      const canopy = 0.67 + random(i + side * 0.81) * 0.65;
      plants.push({
        points: [[x - 1.48, 0.59, z], [x - 1.23, canopy + 0.98, z], [x + 0.18, canopy + 1.43, z], [x + 1.48, canopy + 0.55, z], [x + 1.53, 0.59, z]],
        tone: i % 2 ? "leaf" : "leafLight",
      });
    }
  }
  return plants;
}

const landscape = [...landMesh(), ...palms(), ...lowPlants(), ...riverHouse()];

function boatMesh(boat: Boat, elapsed: number, market: boolean, index: number) {
  const z = boat.z + Math.sin(elapsed * 0.16 + index * 1.2) * 0.70;
  const x = channel(z) + boat.x + Math.sin(elapsed * 0.21 + index) * 0.22;
  const tilt = Math.sin(elapsed * 1.45 + index * 2.1) * 0.038;
  const bob = Math.sin(elapsed * 1.3 + index * 1.4) * 0.04;
  const sin = Math.sin(boat.heading), cos = Math.cos(boat.heading);
  const v = (lx: number, y: number, lz: number): Point => [
    x + (lx * cos + lz * sin) * boat.size,
    (y + tilt * lz) * boat.size + bob,
    z + (lz * cos - lx * sin) * boat.size,
  ];
  const rim = [v(0, 0.5, -2.25), v(-0.55, 0.32, -0.75), v(-0.55, 0.29, 0.74), v(-0.30, 0.31, 1.60), v(0.30, 0.31, 1.60), v(0.55, 0.29, 0.74), v(0.55, 0.32, -0.75)];
  const bottom = [v(0, 0.13, -1.94), v(-0.37, 0.03, -0.71), v(-0.36, 0.04, 0.64), v(-0.21, 0.07, 1.47), v(0.21, 0.07, 1.47), v(0.36, 0.04, 0.64), v(0.37, 0.03, -0.71)];
  const faces: Surface[] = rim.map((point, i) => {
    const next = (i + 1) % rim.length;
    return { points: [point, rim[next], bottom[next], bottom[i]], tone: i > 3 ? "woodLight" : "wood" };
  });
  faces.push({ points: rim, tone: "wood" });
  for (const seat of [-0.79, 0.61, 1.19]) {
    faces.push({ points: [v(-0.39, 0.34, seat), v(0.39, 0.34, seat), v(0.39, 0.34, seat + 0.11), v(-0.39, 0.34, seat + 0.11)], tone: "woodLight" });
  }
  const coverFront = -0.64, coverBack = 0.49;
  const profile = [[-0.45, 0.37], [-0.31, 0.75], [0, 0.87], [0.31, 0.75], [0.45, 0.37]] as const;
  for (let i = 1; i < profile.length; i++) {
    const [a, b] = profile[i - 1], [c, d] = profile[i];
    faces.push({ points: [v(a, b, coverFront), v(c, d, coverFront), v(c, d, coverBack), v(a, b, coverBack)], tone: i === 2 || i === 3 ? "tarp" : "trunk" });
  }
  if (market) {
    faces.push(
      { points: [v(0.27, 0.34, -1.33), v(0.32, 0.34, -1.33), v(0.42, 2.18, -1.45), v(0.38, 2.18, -1.45)], tone: "wood" },
      { points: [v(0.41, 1.88, -1.45), v(0.55, 1.77, -1.45), v(0.51, 1.58, -1.45), v(0.33, 1.58, -1.45), v(0.27, 1.75, -1.45)], tone: "fruit" },
    );
    for (let i = 0; i < 4; i++) {
      const offset = -0.34 + i * 0.18;
      faces.push({ points: [v(offset, 0.36, -0.89), v(offset + 0.115, 0.53, -0.96), v(offset + 0.16, 0.37, -1.12)], tone: i % 2 ? "fruit" : "leafLight" });
    }
  }

  return { faces, rim, x, z, heading: boat.heading };
}

type Projected = { x: number; y: number; depth: number };

function camera(width: number, height: number, view: number) {
  const yaw = view - 0.045;
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const pitch = 0.36, sinPitch = Math.sin(pitch), cosPitch = Math.cos(pitch);
  const focal = height * 0.94;
  const projected = ([x, y, z]: Point): Projected => {
    const forward = (z + 8.0) * cos + x * sin;
    const lateral = x * cos - (z + 8.0) * sin;
    const adjustedY = y - 8.8;
    const depth = forward * cosPitch - adjustedY * sinPitch;
    return {
      x: width * 0.52 + focal * lateral / Math.max(0.8, depth),
      y: height * 0.51 - focal * (adjustedY * cosPitch + forward * sinPitch) / Math.max(0.8, depth),
      depth,
    };
  };
  return { projected, horizon: height * 0.51 - focal * Math.tan(pitch) };
}

function mix(from: string, to: string, t: number) {
  const a = Number.parseInt(from.slice(1), 16), b = Number.parseInt(to.slice(1), 16);
  const blend = (shift: number) => Math.round(((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t);
  return "rgb(" + blend(16) + "," + blend(8) + "," + blend(0) + ")";
}

type Ripples = { x: number; z: number; span: number; intensity: number }[];
const ripples: Ripples = Array.from({ length: 116 }, (_, i) => ({
  x: random(i + 0.535) * 1.72 - 0.86,
  z: -4 + Math.pow(random(i + 0.283), 1.8) * 94,
  span: 0.18 + random(i + 0.373) * 0.84,
  intensity: 0.65 + random(i + 0.515) * 0.35,
}));

export function paintRiverScene(context: CanvasRenderingContext2D, width: number, height: number, scene: RiverScene, elapsed: number, view: number) {
  const palette: Palette = palettes[scene];
  const { projected, horizon } = camera(width, height, view);
  const glowX = width * (scene === "dusk" ? 0.67 : 0.56) - view * height * 0.56;
  const glowY = horizon - height * (scene === "market" ? 0.11 : 0.037);
  const sky = context.createLinearGradient(0, 0, 0, horizon + 53);
  sky.addColorStop(0, palette.skyTop);
  sky.addColorStop(1, palette.skyHaze);
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);
  const radius = height * 0.038;
  const aura = context.createRadialGradient(glowX, glowY, radius * 0.35, glowX, glowY, height * 0.232);
  aura.addColorStop(0, palette.sun + "b0");
  aura.addColorStop(1, palette.sun + "00");
  context.fillStyle = aura;
  context.fillRect(0, 0, width, Math.max(horizon + 60, glowY + height * 0.2));
  context.beginPath();
  context.arc(glowX, glowY, radius, 0, Math.PI * 2);
  context.fillStyle = palette.sun;
  context.fill();

  const water = context.createLinearGradient(0, horizon, 0, height);
  water.addColorStop(0, palette.waterFar);
  water.addColorStop(1, palette.waterNear);
  context.fillStyle = water;
  context.fillRect(0, horizon + 1, width, height - horizon);

  function stroke(points: Point[], color: string, lineWidth: number, opacity: number) {
    const route = points.map(projected);
    context.beginPath();
    route.forEach((point, i) => i ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
    context.globalAlpha = opacity;
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.stroke();
    context.globalAlpha = 1;
  }

  for (const [i, ripple] of ripples.entries()) {
    const z = ripple.z + Math.sin(elapsed * 0.31 + i) * 0.32;
    const x = channel(z) + ripple.x * 4.6 + Math.sin(elapsed * 0.82 + i * 1.7) * 0.17;
    const length = ripple.span * (0.76 + 0.24 * Math.sin(elapsed * 1.04 + i));
    const glint = projected([x, 0, z]);
    const distance = Math.abs(glint.x - glowX) / width;
    const bright = distance < 0.1 + z * 0.0003;
    stroke([[x - length, 0.008, z], [x + length, 0.008, z]], bright ? palette.glint : palette.skyHaze,
      0.44 + Math.min(0.82, 8.6 / glint.depth), ripple.intensity * (bright ? 0.51 : 0.19));
  }

  for (let i = 0; i < 46; i++) {
    const z = 2.2 + i * i * 0.045;
    const screenX = projected([0, 0, z]).x;
    const unit = projected([1, 0, z]).x - screenX;
    const x = (glowX - screenX) / unit + (random(i + 0.14) - 0.5) * 1.88;
    const length = 0.13 + random(i + 0.64) * 0.57;
    const opacity = 0.12 + 0.3 * (1 - i / 46) * (0.55 + Math.sin(i * 1.16 + elapsed * 1.1) * 0.45);
    stroke([[x - length, 0.014, z], [x + length, 0.014, z]], palette.glint, 0.76, opacity);
  }

  const boats = boatScenes[scene].map((boat, i) => boatMesh(boat, elapsed, scene === "market", i));
  for (const boat of boats) {
    const { x, z, heading } = boat;
    const behind = Math.cos(heading) * 2.3, side = Math.sin(heading) * 2.3;
    stroke([[x - 1.25, 0.02, z - 2.72], [x - side, 0.02, z - behind], [x + 1.43, 0.02, z - 2.38]], palette.glint, 1.15, 0.37);
    stroke([[x - 1.82, 0.02, z - 3.4], [x - side * 1.1, 0.02, z - behind - 0.30], [x + 1.92, 0.02, z - 3.45]], palette.glint, 0.83, 0.22);
  }

  const tones = new Map<string, string>();
  const facets = [...landscape, ...boats.flatMap((boat) => boat.faces)].map(({ points, tone }) => {
    const projectedPoints = points.map(projected);
    const depth = projectedPoints.reduce((sum, p) => sum + p.depth, 0) / projectedPoints.length;
    return { projectedPoints, depth, tone };
  }).sort((a, b) => b.depth - a.depth);

  for (const { projectedPoints, depth, tone } of facets) {
    if (depth < 1.5) continue;
    const level = Math.max(0, Math.min(14, Math.round((depth - 21) * 0.14)));
    const key = tone + level;
    let color = tones.get(key);
    if (!color) {
      color = level === 0 ? palette[tone] : mix(palette[tone], palette.haze, level / 18);
      tones.set(key, color);
    }
    context.fillStyle = color;
    context.beginPath();
    projectedPoints.forEach((point, i) => i ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
    context.closePath();
    context.fill();
    if (tone === "grass" || tone === "soil" || tone === "soilLight") {
      context.strokeStyle = color;
      context.lineWidth = 0.45;
      context.stroke();
    }
  }

  for (const boat of boats) stroke(boat.rim, palette.woodLight, 0.9, 0.76);
  const mist = context.createLinearGradient(0, horizon - height * 0.06, 0, horizon + height * 0.17);
  mist.addColorStop(0, palette.skyHaze + "00");
  mist.addColorStop(0.36, palette.skyHaze + "52");
  mist.addColorStop(1, palette.skyHaze + "00");
  context.fillStyle = mist;
  context.fillRect(0, horizon - height * 0.06, width, height * 0.23);
  const shade = context.createLinearGradient(0, height * 0.73, 0, height);
  shade.addColorStop(0, "#112b2600");
  shade.addColorStop(1, "#112b2636");
  context.fillStyle = shade;
  context.fillRect(0, height * 0.73, width, height * 0.27);
}
