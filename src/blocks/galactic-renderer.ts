const TAU = Math.PI * 2;
const DISC_ANGLE = -0.37;
const DISC_TILT = 0.56;
const X_TILT = Math.cos(DISC_ANGLE);
const Y_TILT = Math.sin(DISC_ANGLE);

const dustColors = ["#a8b3ff", "#e2ddff", "#fec6bf", "#fbe2b7", "#afdbff"];
const cloudColors = ["#575899", "#9a6799", "#6c7bc8"];
const flareColors = ["#b7c6ff", "#fff3d6", "#f4b7d7"];

type Size = {
  width: number;
  height: number;
  x: number;
  y: number;
  radius: number;
};
type Particle = {
  radius: number;
  azimuth: number;
  haloAzimuth: number;
  haloWidth: number;
  height: number;
  size: number;
  scatterAngle: number;
  scatterSpeed: number;
  scatterStrength: number;
  dx: number;
  dy: number;
};

export type GalacticFrame = {
  time: number;
  delta: number;
  halo: number;
  gathered: number;
  moving: boolean;
  pointer: { x: number; y: number } | null;
  pulse: number;
};

function seeded(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function discX(x: number, y: number) {
  return x * X_TILT - y * DISC_TILT * Y_TILT;
}

function discY(x: number, y: number) {
  return x * Y_TILT + y * DISC_TILT * X_TILT;
}

function spiralAngle(arm: number, radius: number) {
  return (arm * TAU) / 3 + 4.3 * Math.log(1 + 3.1 * radius);
}

function makeParticles(preview: boolean) {
  const random = seeded(891101);
  const scatterRandom = seeded(386071);
  const layers: Particle[][] = dustColors.flatMap(() => [[], [], []]);
  const flares: Particle[][] = flareColors.map(() => []);
  const count = preview ? 1000 : 2280;
  for (let index = 0; index < count; index++) {
    const scatter = random() + random() + random() - 1.5;
    const broad = index % 9 === 0;
    const radius = 0.05 + random() ** 1.53 * 0.98;
    const luminous = random();
    const star = {
      radius,
      azimuth: spiralAngle(index % 3, radius) + scatter * (broad ? 2.7 : 0.57),
      haloAzimuth: random() * TAU,
      haloWidth: 0.63 + random() * 0.33 + scatter * 0.08,
      height: scatter * (broad ? 0.14 : 0.035),
      size: luminous ** 3.1,
      scatterAngle: scatterRandom() * TAU,
      scatterSpeed: (1.8 + scatterRandom() * 5) * (index % 2 ? -1 : 1),
      scatterStrength: 0.24 + scatterRandom() * 0.76,
      dx: 0,
      dy: 0,
    };
    const group = index % dustColors.length;
    layers[group * 3 + (broad ? 0 : luminous > 0.77 ? 2 : 1)].push(star);
    if (luminous > 0.982) flares[index % flares.length].push(star);
  }
  return { layers, flares };
}

function glow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  opacity: number,
) {
  if (radius <= 0 || opacity < 0.002) return;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.2, color + "96");
  gradient.addColorStop(0.57, color + "36");
  gradient.addColorStop(1, color + "00");
  ctx.globalAlpha = opacity;
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalAlpha = 1;
}

function paintSky(ctx: CanvasRenderingContext2D, layout: Size) {
  const { width, height, x, y, radius } = layout;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#070a15";
  ctx.fillRect(0, 0, width, height);
  glow(ctx, x, y, radius * 1.58, "#282047", 0.78);
  glow(ctx, width * 0.92, height * 0.11, radius * 1.25, "#152652", 0.62);
  glow(ctx, width * 0.31, height * 0.99, radius * 1.54, "#281c43", 0.65);
  glow(ctx, x + radius * 0.55, y + radius * 0.55, radius, "#292044", 0.35);

  const random = seeded(273678);
  const density = Math.round(Math.min(1600, 500 + (width * height) / 1550));
  for (let index = 0; index < density; index++) {
    const starX = random() * width;
    const starY = random() * height;
    const magnitude = random();
    const bright = magnitude > 0.989;
    const size = bright ? 0.95 + random() * 0.55 : 0.31 + magnitude ** 4 * 0.68;
    const color =
      index % 8 === 0 ? "#ffe1c6" : index % 13 === 0 ? "#edc3e5" : "#cad7fc";
    if (bright) glow(ctx, starX, starY, 5 + random() * 9, color, 0.37);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.05 + magnitude ** 2 * 0.64;
    ctx.beginPath();
    ctx.arc(starX, starY, size, 0, TAU);
    ctx.fill();
    if (bright) {
      ctx.globalAlpha = 0.31;
      ctx.fillRect(starX - 3.2, starY - 0.31, 6.4, 0.62);
      ctx.fillRect(starX - 0.31, starY - 3.2, 0.62, 6.4);
    }
  }
  ctx.globalAlpha = 1;
}

function paintClouds(
  ctx: CanvasRenderingContext2D,
  extent: number,
  halo: boolean,
) {
  const random = seeded(76332);
  const cx = extent / 2;
  ctx.clearRect(0, 0, extent, extent);
  ctx.globalCompositeOperation = "lighter";
  // Broad glows light the arms. Hundreds of smaller filaments add dust lanes
  // without putting gradient creation in the animation loop.
  for (let arm = 0; arm < 3; arm++) {
    const color = cloudColors[arm];
    for (let index = 0; index < 120; index++) {
      const r = halo ? 0.6 + random() * 0.35 : 0.045 + (index / 119) * 0.91;
      const spread = (random() - 0.5) * (index % 5 === 0 ? 0.69 : 0.3);
      const phi = halo
        ? (index * TAU) / 120 + (arm * TAU) / 3
        : spiralAngle(arm, r) + spread;
      const px = cx + Math.cos(phi) * r;
      const py = cx + Math.sin(phi) * r;
      const reach = (index % 5 === 0 ? 0.13 : 0.036) + random() * 0.075;
      glow(ctx, px, py, reach, color, (1 - r * 0.67) * (halo ? 0.085 : 0.22));
      if (index % 11 === 0 && !halo) {
        const shimmer = arm % 2 === 0 ? "#df9cc4" : "#acb2ec";
        glow(ctx, px, py, reach * 0.37, shimmer, 0.39 - r * 0.19);
      }
    }
  }
  ctx.globalCompositeOperation = "source-over";
}

function layerCanvas() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  return context ? { canvas, context } : null;
}

export function createGalacticRenderer(
  canvas: HTMLCanvasElement,
  preview: boolean,
) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const sky = layerCanvas();
  const nebula = layerCanvas();
  const ringClouds = layerCanvas();
  const nucleus = layerCanvas();
  if (!ctx || !sky || !nebula || !ringClouds || !nucleus) return null;

  const { layers, flares } = makeParticles(preview);
  const flareSprites = flareColors.map((color) => {
    const layer = layerCanvas();
    if (!layer) return null;
    layer.canvas.width = layer.canvas.height = 42;
    glow(layer.context, 21, 21, 21, color, 0.78);
    glow(layer.context, 21, 21, 9, "#f5ebff", 0.7);
    layer.context.fillStyle = "#fff5ef";
    layer.context.fillRect(20.5, 13, 1, 16);
    layer.context.fillRect(13, 20.5, 16, 1);
    return layer.canvas;
  });
  let layout: Size = { width: 0, height: 0, x: 0, y: 0, radius: 0 };
  let previousPointer: GalacticFrame["pointer"] = null;
  let scale = 1;
  const extent = 2.48;
  nucleus.canvas.width = nucleus.canvas.height = 256;
  glow(nucleus.context, 128, 128, 124, "#8f578c", 0.46);
  glow(nucleus.context, 125, 131, 70, "#f99d87", 0.58);
  glow(nucleus.context, 128, 128, 33, "#ffd6ae", 0.88);
  glow(nucleus.context, 128, 128, 15, "#fff4d7", 0.98);
  const coreTexture = nucleus.canvas;
  // A fixed normalized texture can be projected to different viewports.
  for (const [layer, halo] of [
    [nebula, false],
    [ringClouds, true],
  ] as const) {
    const pixels = preview ? 590 : 960;
    layer.canvas.width = layer.canvas.height = pixels;
    layer.context.setTransform(pixels / extent, 0, 0, pixels / extent, 0, 0);
    paintClouds(layer.context, extent, halo);
  }

  function resize(width: number, height: number) {
    width = Math.max(1, width);
    height = Math.max(1, height);
    const pixelScale = Math.min(
      preview ? 1 : 1.65,
      window.devicePixelRatio || 1,
      Math.sqrt(2_650_000 / (width * height)),
    );
    if (
      layout.width === width &&
      layout.height === height &&
      pixelScale === scale
    )
      return;
    previousPointer = null;
    const compact = width < 650;
    layout = {
      width,
      height,
      x: width * (preview ? 0.5 : compact ? 0.54 : 0.66),
      y: height * (preview ? 0.5 : compact ? 0.36 : 0.48),
      radius: Math.min(
        width * (preview ? 0.64 : compact ? 0.65 : 0.415),
        height * (preview ? 0.95 : 0.76),
      ),
    };
    scale = pixelScale;
    canvas.width = sky!.canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = sky!.canvas.height = Math.max(
      1,
      Math.round(height * scale),
    );
    sky!.context.setTransform(scale, 0, 0, scale, 0, 0);
    paintSky(sky!.context, layout);
  }

  function draw(frame: GalacticFrame) {
    const { time, delta, halo, gathered, moving, pointer, pulse } = frame;
    const { width, height, x, y, radius } = layout;
    if (!width || !height) return;
    const ctx2d = ctx!;
    const compactness = 1 - (0.21 + halo * 0.045) * gathered;
    const pulseActive = pulse > 0;
    const influenced = moving ? (pulseActive ? { x, y } : pointer) : null;
    const pointerRadius = Math.max(54, Math.min(98, radius * 0.21));
    const fieldRadius = pulseActive ? pointerRadius * 1.68 : pointerRadius;
    const fieldRadius2 = fieldRadius ** 2;
    const power = pointerRadius * (pulseActive ? pulse * 1.22 : 0.75);
    const mouseDx =
      !pulseActive && pointer && previousPointer
        ? previousPointer.x - pointer.x
        : 0;
    const mouseDy =
      !pulseActive && pointer && previousPointer
        ? previousPointer.y - pointer.y
        : 0;
    // Sweep over the path travelled since the previous frame, capped for fast jumps.
    const sweepScale = Math.min(
      1,
      pointerRadius * 0.72 / Math.max(1, Math.hypot(mouseDx, mouseDy)),
    );
    const sweepX = mouseDx * sweepScale;
    const sweepY = mouseDy * sweepScale;
    const sweepLength2 = sweepX * sweepX + sweepY * sweepY;
    previousPointer = moving ? pointer : null;
    const drift = time * 0.048;
    const easing = moving ? 1 - Math.exp(-delta * 13) : 1;
    const rejoin = moving ? 1 - Math.exp(-delta * 4.1) : 1;
    ctx2d.setTransform(scale, 0, 0, scale, 0, 0);
    ctx2d.drawImage(sky!.canvas, 0, 0, width, height);

    const dustScale = radius * compactness;
    const cloudSize = dustScale * extent;
    ctx2d.save();
    ctx2d.translate(x, y);
    ctx2d.rotate(DISC_ANGLE);
    ctx2d.scale(1, DISC_TILT);
    ctx2d.rotate(drift);
    ctx2d.globalCompositeOperation = "screen";
    if (halo < 0.995) {
      ctx2d.globalAlpha = 0.91 * (1 - halo);
      ctx2d.drawImage(
        nebula!.canvas,
        -cloudSize / 2,
        -cloudSize / 2,
        cloudSize,
        cloudSize,
      );
    }
    if (halo > 0.005) {
      ctx2d.globalAlpha = 0.92 * halo;
      ctx2d.drawImage(
        ringClouds!.canvas,
        -cloudSize / 2,
        -cloudSize / 2,
        cloudSize,
        cloudSize,
      );
    }
    ctx2d.restore();

    const core = (1 - halo * 0.81) * lerp(0.64, 1, gathered);
    ctx2d.globalAlpha = core;
    ctx2d.drawImage(
      coreTexture,
      x - radius / 2,
      y - radius / 2,
      radius,
      radius,
    );

    function project(particle: Particle, update: boolean) {
      const orbit = drift + (1 - particle.radius) * time * 0.024;
      const rotation = particle.azimuth + orbit;
      const ring = particle.haloAzimuth + drift * 0.94;
      const radiusOffset = 1 + (1 - gathered) * particle.height * 1.37;
      const starDistance = particle.radius * radiusOffset;
      const px = lerp(
        Math.cos(rotation) * starDistance,
        Math.cos(ring) * particle.haloWidth,
        halo,
      );
      const py = lerp(
        Math.sin(rotation) * starDistance,
        Math.sin(ring) * particle.haloWidth,
        halo,
      );
      const originX = x + discX(px, py) * dustScale;
      const originY =
        y +
        discY(px, py) * dustScale +
        particle.height * radius * (0.52 - gathered * 0.38);
      if (update) {
        let offsetX = 0;
        let offsetY = 0;
        let responds = false;
        if (influenced) {
          const localX = originX - influenced.x;
          const localY = originY - influenced.y;
          const along = sweepLength2
            ? Math.min(
                1,
                Math.max(0, (localX * sweepX + localY * sweepY) / sweepLength2),
              )
            : 0;
          const dx = localX - sweepX * along;
          const dy = localY - sweepY * along;
          const squared = dx * dx + dy * dy;
          if (squared < fieldRadius2) {
            const distance = Math.sqrt(squared);
            const near = 1 - distance / fieldRadius;
            const falloff = near * near * (3 - 2 * near);
            const angle = particle.scatterAngle + time * particle.scatterSpeed;
            const flutter = 0.78 + 0.22 * Math.sin(angle * 1.7);
            const strength = falloff * particle.scatterStrength;
            const push = strength * power * flutter;
            // Keep a slight outward bias, but let each grain take its own path.
            const outward = (pulseActive ? 0.45 : 0.28) / (distance + 10);
            offsetX =
              (Math.cos(angle) + dx * outward) * push -
              sweepX * strength * 0.28;
            offsetY =
              (Math.sin(angle) + dy * outward) * push -
              sweepY * strength * 0.28;
            responds = true;
          }
        }
        particle.dx = lerp(particle.dx, offsetX, responds ? easing : rejoin);
        particle.dy = lerp(particle.dy, offsetY, responds ? easing : rejoin);
      }
      return [originX + particle.dx, originY + particle.dy] as const;
    }

    // Layer back-to-front so pale foreground particles stay crisp over the dust.
    for (let depth = 0; depth < 3; depth++) {
      ctx2d.globalAlpha = [0.29, 0.58, 0.89][depth];
      for (let color = 0; color < dustColors.length; color++) {
        const stars = layers[color * 3 + depth];
        ctx2d.fillStyle = dustColors[color];
        ctx2d.beginPath();
        for (const star of stars) {
          const [px, py] = project(star, true);
          const lit =
            0.87 + Math.sin(time * 1.55 + star.haloAzimuth * 7) * 0.13;
          const point = (0.36 + star.size * 1.1 + depth * 0.12) * lit;
          const displacement2 = star.dx * star.dx + star.dy * star.dy;
          if (depth === 2 && displacement2 > 144) {
            const streak = Math.min(2.6, Math.sqrt(displacement2) * 0.045);
            const angle = Math.atan2(star.dy, star.dx);
            const length = point + streak;
            ctx2d.moveTo(
              px + Math.cos(angle) * length,
              py + Math.sin(angle) * length,
            );
            ctx2d.ellipse(px, py, length, point, angle, 0, TAU);
          } else {
            ctx2d.moveTo(px + point, py);
            ctx2d.arc(px, py, point, 0, TAU);
          }
        }
        ctx2d.fill();
      }
    }
    flares.forEach((stars, color) => {
      const sprite = flareSprites[color];
      if (!sprite) return;
      for (const star of stars) {
        const [px, py] = project(star, false);
        const gleam = Math.min(1, Math.hypot(star.dx, star.dy) / 65);
        const size =
          7 + star.haloWidth * (star.height > 0.016 ? 26 : 13) + gleam * 11;
        ctx2d.globalAlpha =
          0.45 +
          Math.sin(time * 1.35 + star.haloAzimuth * 13) * 0.19 +
          gleam * 0.27;
        ctx2d.drawImage(sprite, px - size / 2, py - size / 2, size, size);
      }
    });
    ctx2d.globalAlpha = 1;
  }

  return { resize, draw };
}
