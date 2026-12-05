import { dongSonBirdFillRule, dongSonBirdPath } from "./dong-son-bird";

export type DrumMotif = "sun" | "birds" | "bands";

const turn = Math.PI * 2;
const plateSize = 960;
const plateRadius = 442;
const bevelRadius = 457;
const flightPeriod = 16;
const highlightRings = { sun: [112, 124], birds: [232, 326], bands: [366, 388, 421] };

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
let cachedBirds: HTMLCanvasElement | undefined;

function createLayer() {
  const layer = document.createElement("canvas");
  layer.width = layer.height = plateSize;
  const ctx = layer.getContext("2d");
  if (!ctx) return undefined;
  ctx.translate(plateSize / 2, plateSize / 2);
  return { layer, ctx };
}

function paintBevel(ctx: CanvasRenderingContext2D) {
  const metal = ctx.createLinearGradient(-380, -400, 350, 425);
  metal.addColorStop(0, "#ecd59f");
  metal.addColorStop(0.26, "#b3824f");
  metal.addColorStop(0.5, "#513022");
  metal.addColorStop(0.71, "#8f6845");
  metal.addColorStop(1, "#3b271d");
  drawCircle(ctx, bevelRadius);
  ctx.fillStyle = metal;
  ctx.fill();

  const bevel = ctx.createRadialGradient(0, 0, plateRadius, 0, 0, bevelRadius);
  bevel.addColorStop(0, "#1c110bed");
  bevel.addColorStop(0.19, "#21120c76");
  bevel.addColorStop(0.32, "#fdd19a52");
  bevel.addColorStop(0.69, "#e7b98608");
  bevel.addColorStop(0.88, "#05030366");
  bevel.addColorStop(0.95, "#fecea86e");
  bevel.addColorStop(1, "#160e07c8");
  ctx.fillStyle = bevel;
  ctx.fill();
}

function bronzePlate() {
  if (cachedPlate) return cachedPlate;
  const surface = createLayer();
  if (!surface) return undefined;
  const { layer, ctx } = surface;
  paintBevel(ctx);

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

  cachedPlate = layer;
  return layer;
}

function bronzeBirds() {
  if (cachedBirds) return cachedBirds;
  const surface = createLayer();
  if (!surface) return undefined;
  const { layer, ctx } = surface;
  const bird = new Path2D(dongSonBirdPath);

  for (let index = 0; index < 9; index++) {
    ctx.save();
    ctx.rotate((index + 0.2) * turn / 9);
    ctx.translate(0, -279);
    ctx.scale(-0.88, 0.88);

    const metal = ctx.createLinearGradient(0, -42, 0, 43);
    metal.addColorStop(0, "#ffe3a9");
    metal.addColorStop(0.56, "#e3ad6c");
    metal.addColorStop(1, "#b98252");
    raisedMetal(ctx, bird, metal);
    ctx.strokeStyle = "#f5d39cb8";
    ctx.lineWidth = 1;
    ctx.stroke(bird);
    ctx.restore();
  }

  cachedBirds = layer;
  return layer;
}

export function createDongSonDrumRenderer(canvas: HTMLCanvasElement) {
  const drawing = canvas.getContext("2d");
  if (!drawing) return undefined;
  const plate = bronzePlate();
  const birds = bronzeBirds();
  if (!plate || !birds) return undefined;
  const ctx = drawing;
  let width = 1;
  let height = 1;
  let ratio = 1;

  function resize(nextWidth: number, nextHeight: number, pixelRatio: number) {
    width = Math.max(nextWidth, 1);
    height = Math.max(nextHeight, 1);
    ratio = Math.min(pixelRatio, 1650 / Math.max(width, height));
    const pixelsWide = Math.max(1, Math.round(width * ratio));
    const pixelsHigh = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
    if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
  }

  const draw = (time: number, motif: DrumMotif) => {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const scale = Math.min(width, height) * 0.457 / plateRadius;
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.drawImage(plate, -plateSize / 2, -plateSize / 2);

    ctx.strokeStyle = "#ffd89987";
    ctx.lineWidth = 2.1;
    for (const radius of highlightRings[motif]) {
      drawCircle(ctx, radius);
      ctx.stroke();
    }

    ctx.rotate(-(time % flightPeriod) * turn / flightPeriod);
    ctx.drawImage(birds, -plateSize / 2, -plateSize / 2);
  };

  return { resize, draw };
}
