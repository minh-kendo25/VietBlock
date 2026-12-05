import { dongSonBirdFillRule, dongSonBirdPath } from "./dong-son-bird";

export type DrumMotif = "sun" | "birds" | "bands";

const turn = Math.PI * 2;
const plateSize = 960;
const plateRadius = 442;
const faceDepth = 0.07;
const edgeSteps = 96;
const drumProfile = [
  { radius: 0.77, z: -0.57, tone: 0.92 },
  { radius: 0.83, z: -0.49, tone: 0.56 },
  { radius: 0.82, z: -0.45, tone: 0.84 },
  { radius: 0.75, z: -0.39, tone: 0.46 },
  { radius: 0.77, z: -0.31, tone: 0.63 },
  { radius: 0.89, z: -0.16, tone: 0.72 },
  { radius: 0.95, z: -0.045, tone: 0.64 },
  { radius: 1.015, z: 0.025, tone: 1.24 },
  { radius: 1.0, z: faceDepth, tone: 1.13 },
];

const perimeter = Array.from({ length: edgeSteps + 1 }, (_, index) => {
  const angle = index * turn / edgeSteps;
  return [Math.cos(angle), Math.sin(angle)] as const;
});

function polar(angle: number, radius: number) {
  return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
}

function drawCircle(ctx: CanvasRenderingContext2D, radius: number) {
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, turn);
}

function doubleLine(ctx: CanvasRenderingContext2D, radius: number, weight = 1) {
  drawCircle(ctx, radius);
  ctx.strokeStyle = "#241612ae";
  ctx.lineWidth = weight * 2.7;
  ctx.stroke();
  drawCircle(ctx, radius - 0.95);
  ctx.strokeStyle = "#edbf78c2";
  ctx.lineWidth = weight;
  ctx.stroke();
}

function raisedMetal(ctx: CanvasRenderingContext2D, path: Path2D, fill: string | CanvasGradient) {
  ctx.save();
  ctx.translate(0.95, 1.35);
  ctx.fillStyle = "#2b170e";
  ctx.fill(path, "evenodd");
  ctx.restore();
  ctx.fillStyle = fill;
  ctx.fill(path, "evenodd");
}

function paintEngraving(ctx: CanvasRenderingContext2D) {
  const sun = new Path2D();
  for (let i = 0; i < 28; i++) {
    const point = polar(i * turn / 28 - Math.PI / 2, i % 2 ? 43 : 108);
    if (i === 0) sun.moveTo(...point);
    else sun.lineTo(...point);
  }
  sun.closePath();
  const sunMetal = ctx.createLinearGradient(-55, -95, 70, 110);
  sunMetal.addColorStop(0, "#ffe0a0");
  sunMetal.addColorStop(0.48, "#c99456");
  sunMetal.addColorStop(1, "#90592f");
  raisedMetal(ctx, sun, sunMetal);
  ctx.strokeStyle = "#f3bf77b5";
  ctx.lineWidth = 1.45;
  ctx.stroke(sun);
  doubleLine(ctx, 24, 1.25);
  doubleLine(ctx, 18, 0.8);

  for (const radius of [116, 124, 146, 155, 182, 189, 207, 218, 232, 326, 336, 355, 366, 388, 397, 421, 429, 436, 441]) {
    doubleLine(ctx, radius, radius >= 421 || radius === 326 || radius === 232 ? 1.9 : 1.05);
  }

  const angularBands = [
    { count: 36, start: 126, end: 143, step: 3.6 },
    { count: 54, start: 158, end: 180, step: 4.8 },
    { count: 110, start: 370, end: 384, step: 4.0 },
  ];
  for (const { count, start, end, step } of angularBands) {
    const pattern = new Path2D();
    for (let index = 0; index < count; index++) {
      const angle = index * turn / count;
      const mid = Math.PI / count;
      pattern.moveTo(...polar(angle, start));
      pattern.lineTo(...polar(angle + mid * 0.34, end));
      pattern.lineTo(...polar(angle + mid * 0.98, end - step));
      pattern.lineTo(...polar(angle + mid * 1.43, start + step));
      pattern.lineTo(...polar(angle + mid * 2, start));
    }
    ctx.lineWidth = 3.0;
    ctx.strokeStyle = "#352016bb";
    ctx.stroke(pattern);
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = "#e9b978c9";
    ctx.stroke(pattern);
  }

  for (const { count, radius, dot } of [
    { count: 58, radius: 198, dot: 2.45 },
    { count: 87, radius: 345, dot: 3.1 },
    { count: 102, radius: 408, dot: 3.2 },
  ]) {
    for (let index = 0; index < count; index++) {
      const angle = index * turn / count;
      const [x, y] = polar(angle, radius);
      ctx.beginPath();
      ctx.arc(x, y, dot, 0, turn);
      ctx.strokeStyle = "#362518ce";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = "#d9ae71dc";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      if (index % 3 === 0) {
        ctx.fillStyle = "#d9ae71d0";
        ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
      }
    }
  }

  const bird = new Path2D(dongSonBirdPath);
  const birdMetal = ctx.createLinearGradient(0, -42, 0, 43);
  birdMetal.addColorStop(0, "#f2c88c");
  birdMetal.addColorStop(0.5, "#c7945a");
  birdMetal.addColorStop(1, "#c09b65");
  for (let index = 0; index < 9; index++) {
    const angle = (index + 0.2) * turn / 9;
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, -279);
    ctx.scale(0.88, 0.88);
    ctx.save();
    ctx.translate(1.5, 1.8);
    ctx.fillStyle = "#241610";
    ctx.fill(bird, dongSonBirdFillRule);
    ctx.restore();
    ctx.fillStyle = birdMetal;
    ctx.fill(bird, dongSonBirdFillRule);
    ctx.strokeStyle = "#f3ce8ba6";
    ctx.lineWidth = 1;
    ctx.stroke(bird);
    ctx.restore();
  }

  const scoring = new Path2D();
  for (let index = 0; index < 159; index++) {
    const angle = index * turn / 159;
    scoring.moveTo(...polar(angle, 401));
    scoring.lineTo(...polar(angle + 0.002, 404));
    scoring.moveTo(...polar(angle, 413));
    scoring.lineTo(...polar(angle + 0.002, 418));
  }
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = "#f4c78ca8";
  ctx.stroke(scoring);
}

let cachedPlate: HTMLCanvasElement | undefined;

function bronzePlate(): HTMLCanvasElement | undefined {
  if (cachedPlate) return cachedPlate;
  const plate = document.createElement("canvas");
  plate.width = plate.height = plateSize;
  const ctx = plate.getContext("2d");
  if (!ctx) return undefined;
  ctx.translate(plateSize / 2, plateSize / 2);

  ctx.save();
  drawCircle(ctx, plateRadius);
  ctx.clip();
  const metal = ctx.createLinearGradient(-390, -420, 330, 420);
  metal.addColorStop(0, "#ce9c65");
  metal.addColorStop(0.25, "#a57544");
  metal.addColorStop(0.57, "#775034");
  metal.addColorStop(0.83, "#63432d");
  metal.addColorStop(1, "#4e3727");
  ctx.fillStyle = metal;
  ctx.fillRect(-plateRadius, -plateRadius, plateRadius * 2, plateRadius * 2);

  for (const [x, y, radius, tone] of [
    [-206, 180, 274, "#385a4b94"],
    [223, 230, 321, "#29483dd6"],
    [240, -178, 193, "#38645b6c"],
    [-262, -247, 232, "#f1bd795f"],
    [-201, 17, 202, "#d5844a29"],
  ] as const) {
    const tint = ctx.createRadialGradient(x, y, 1, x, y, radius);
    tint.addColorStop(0, tone);
    tint.addColorStop(1, "transparent");
    ctx.fillStyle = tint;
    ctx.fillRect(-plateRadius, -plateRadius, plateRadius * 2, plateRadius * 2);
  }

  let seed = 7183;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let index = 0; index < 10000; index++) {
    const [x, y] = polar(random() * turn, Math.sqrt(random()) * plateRadius);
    const size = 0.35 + random() ** 2 * 1.9;
    ctx.fillStyle = index & 1 ? "#eed2a8" : "#2c1b15";
    ctx.globalAlpha = random() * 0.22;
    ctx.fillRect(x, y, size, size * 0.68);
  }
  ctx.globalAlpha = 1;

  for (let index = 0; index < 220; index++) {
    const angle = random() * turn;
    const radius = 37 + random() * 402;
    ctx.beginPath();
    ctx.arc(0, 0, radius, angle, angle + 0.027 + random() * 0.30);
    ctx.strokeStyle = index & 1 ? "#f3c27c21" : "#402a1c2b";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  paintEngraving(ctx);
  ctx.restore();

  cachedPlate = plate;
  return plate;
}

type Projected = readonly [x: number, y: number, depth: number];

export function createDongSonDrumRenderer(canvas: HTMLCanvasElement) {
  const drawing = canvas.getContext("2d");
  if (!drawing) return undefined;
  const plate = bronzePlate();
  if (!plate) return undefined;
  const ctx = drawing;
  const texture = plate;
  let width = 1;
  let height = 1;
  let ratio = 1;

  function resize(nextWidth: number, nextHeight: number, pixelRatio: number) {
    width = Math.max(nextWidth, 1);
    height = Math.max(nextHeight, 1);
    ratio = pixelRatio;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }

  function draw(time: number, motif: DrumMotif) {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const scale = Math.min(width, height) * 0.457;
    const centerX = width * 0.51;
    const centerY = height * 0.49;
    const pitch = -0.13 + Math.sin(time * 0.41) * 0.038;
    const yaw = 0.45 + Math.sin(time * 0.32) * 0.065;
    const roll = -0.12 + Math.sin(time * 0.21) * 0.032;
    const csY = Math.cos(yaw), snY = Math.sin(yaw);
    const csP = Math.cos(pitch), snP = Math.sin(pitch);
    const csR = Math.cos(roll), snR = Math.sin(roll);

    function project(x: number, y: number, z: number): Projected {
      const horizontal = x * csY + z * snY;
      const depth = -x * snY + z * csY;
      const vertical = y * csP + depth * snP;
      return [
        centerX + (horizontal * csR - vertical * snR) * scale,
        centerY + (horizontal * snR + vertical * csR) * scale,
        depth * csP - y * snP,
      ];
    }

    const rings = drumProfile.map(({ radius, z }) =>
      perimeter.map(([x, y]) => project(x * radius, y * radius, z))
    );
    const panels: { corners: Projected[]; depth: number; luma: number; patina: number }[] = [];
    for (let tier = 1; tier < rings.length; tier++) {
      for (let index = 0; index < edgeSteps; index++) {
        const a = rings[tier - 1][index];
        const b = rings[tier - 1][index + 1];
        const c = rings[tier][index + 1];
        const d = rings[tier][index];
        const winding = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
        if (winding < 0) continue;
        const [nx, ny] = perimeter[index];
        const lit = Math.max(0, -nx * 0.66 - ny * 0.47);
        const rough = 1 + Math.sin(index * 19.81 + tier * 2.36) * 0.033;
        const luma = (0.43 + lit * 0.69) * drumProfile[tier].tone * rough;
        panels.push({
          corners: [a, b, c, d],
          depth: (a[2] + b[2] + c[2] + d[2]) / 4,
          luma,
          patina: (Math.sin(index * 0.19 + tier * 0.7) + 1) * 0.5,
        });
      }
    }
    panels.sort((a, b) => a.depth - b.depth);

    for (const { corners, luma, patina } of panels) {
      ctx.beginPath();
      ctx.moveTo(corners[0][0], corners[0][1]);
      for (let index = 1; index < corners.length; index++) ctx.lineTo(corners[index][0], corners[index][1]);
      ctx.closePath();
      const color = `rgb(${Math.round(158 * luma - patina * 9)}, ${Math.round(99 * luma + patina * 7)}, ${Math.round(55 * luma + patina * 6)})`;
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.75;
      ctx.stroke();
      ctx.fill();
    }

    const center = project(0, 0, faceDepth);
    const x = project(1, 0, faceDepth);
    const y = project(0, 1, faceDepth);
    ctx.save();
    ctx.transform(
      (x[0] - center[0]) / plateRadius, (x[1] - center[1]) / plateRadius,
      (y[0] - center[0]) / plateRadius, (y[1] - center[1]) / plateRadius,
      center[0], center[1]
    );
    ctx.drawImage(texture, -plateSize / 2, -plateSize / 2);

    ctx.save();
    drawCircle(ctx, plateRadius - 2);
    ctx.clip();
    const shineX = -290 + Math.sin(time * 0.4) * 84;
    const shine = ctx.createRadialGradient(shineX, -250, 12, shineX, -250, 400);
    shine.addColorStop(0, "#f8d09135");
    shine.addColorStop(0.5, "#f4c88717");
    shine.addColorStop(1, "transparent");
    ctx.fillStyle = shine;
    ctx.fillRect(-plateRadius, -plateRadius, plateRadius * 2, plateRadius * 2);
    ctx.restore();

    const highlightRings = { sun: [112, 124], birds: [232, 326], bands: [366, 388, 421] };
    for (const radius of highlightRings[motif]) {
      drawCircle(ctx, radius);
      ctx.strokeStyle = "#ffd89987";
      ctx.lineWidth = 2.1;
      ctx.stroke();
    }
    ctx.restore();
  }

  return { resize, draw };
}
