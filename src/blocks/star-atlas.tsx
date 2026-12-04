import React, { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

type Locale = "vi" | "en";
type Formation = "auto" | "gather" | "release";
type Point = readonly [number, number];
type Star = readonly [number, number, string?];
type Chart = {
  name: Record<Locale, string>;
  stars: readonly Star[];
  connections: ReadonlyArray<readonly [number, number]>;
};

const charts: readonly Chart[] = [
  {
    name: { vi: "Thiên Nga", en: "Cygnus" },
    stars: [
      [0.75, 0.13, "Deneb"],
      [0.55, 0.42, "Sadr"],
      [0.19, 0.88, "Albireo"],
      [0.29, 0.22, "Delta Cygni"],
      [0.72, 0.63, "Gienah"],
      [0.89, 0.76],
      [0.13, 0.15],
    ],
    connections: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
      [4, 5],
      [3, 6],
    ],
  },
  {
    name: { vi: "Thiên Hậu", en: "Cassiopeia" },
    stars: [
      [0.05, 0.43, "Caph"],
      [0.29, 0.69, "Schedar"],
      [0.43, 0.36, "Navi"],
      [0.66, 0.52, "Ruchbah"],
      [0.88, 0.16, "Segin"],
    ],
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    name: { vi: "Thợ Săn", en: "Orion" },
    stars: [
      [0.18, 0.18, "Betelgeuse"],
      [0.73, 0.12, "Bellatrix"],
      [0.55, 0.43, "Mintaka"],
      [0.47, 0.48, "Alnilam"],
      [0.39, 0.53, "Alnitak"],
      [0.65, 0.91, "Rigel"],
      [0.24, 0.82, "Saiph"],
      [0.43, 0.07],
      [0.5, 0.64],
    ],
    connections: [
      [0, 7],
      [7, 1],
      [0, 4],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [3, 8],
    ],
  },
];

const tau = Math.PI * 2;
const starColors = ["#e0d7fe", "#f9d5aa", "#a9cafe"];

function seeded(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
}

function mix(a: number, b: number, blend: number) {
  return a + (b - a) * blend;
}

function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function hash(x: number, y: number) {
  let n = Math.imul(x, 0x1b873593) ^ Math.imul(y, 0x85ebca77);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae3d);
  return ((n ^ (n >>> 16)) >>> 0) / 0xffffffff;
}

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const u = ease(x - ix);
  const v = ease(y - iy);
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), u),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), u),
    v,
  );
}

function cloud(x: number, y: number) {
  return (
    noise(x, y) * 0.53 +
    noise(x * 2.07 + 13, y * 2.07 - 7) * 0.25 +
    noise(x * 4.24 - 6, y * 4.24) * 0.14 +
    noise(x * 9.31, y * 9.31 + 24) * 0.08
  );
}

type View = {
  width: number;
  height: number;
  compact: boolean;
  thumbnail: boolean;
  centerX: number;
  centerY: number;
  size: number;
};

function viewFor(width: number, height: number, thumbnail: boolean): View {
  const compact = !thumbnail && (width < 660 || height > width * 1.22);
  return {
    width,
    height,
    compact,
    thumbnail,
    centerX: width * (thumbnail ? 0.49 : compact ? 0.5 : 0.7),
    centerY: height * (thumbnail ? 0.45 : compact ? 0.34 : 0.48),
    size: Math.min(
      width * (thumbnail ? 0.69 : compact ? 0.78 : 0.46),
      height * (thumbnail ? 0.89 : compact ? 0.43 : 0.77),
    ),
  };
}

function milkyWay(x: number, compact: boolean) {
  return (
    (compact ? 0.54 : 0.72) -
    x * (compact ? 0.51 : 0.66) +
    0.13 * Math.sin(x * Math.PI)
  );
}

function paintHaze(context: CanvasRenderingContext2D, view: View) {
  const { width, height, compact, thumbnail } = view;
  const maxWidth = thumbnail ? 330 : 590;
  const scale = Math.min(1, maxWidth / width, 450 / height);
  const pixelsX = Math.max(1, Math.round(width * scale));
  const pixelsY = Math.max(1, Math.round(height * scale));
  const layer = document.createElement("canvas");
  layer.width = pixelsX;
  layer.height = pixelsY;
  const buffer = layer.getContext("2d");
  if (!buffer) return;
  const field = buffer.createImageData(pixelsX, pixelsY);
  const data = field.data;
  const aspect = Math.max(0.6, Math.min(2.2, width / height));

  for (let y = 0; y < pixelsY; y++) {
    const ny = y / pixelsY;
    for (let x = 0; x < pixelsX; x++) {
      const nx = x / pixelsX;
      const px = nx * 4.8 * aspect + 11;
      const py = ny * 7.1 - 4;
      const mist = cloud(px, py);
      const fold = noise(px * 0.94 + 61, py * 1.18);
      const band = ny - milkyWay(nx, compact);
      const shifted = band + (fold - 0.5) * 0.155;
      const soft = Math.exp(-35 * shifted * shifted);
      const core = Math.exp(-151 * shifted * shifted);
      const split = Math.exp(-440 * (band + (mist - 0.59) * 0.13) ** 2);
      const depth = 0.52 + 0.69 * ease((nx - 0.11) * 1.36);
      const darkDust = 1 - 0.7 * split * ease((0.75 - mist) * 2);
      const light = core * ease((mist - 0.31) * 2.4) * darkDust * depth;
      const veil = soft * (0.15 + mist * mist * 0.9) * depth;
      const ember =
        Math.exp(-28 * ((nx - 0.72) ** 2 + (ny - 0.54) ** 2)) *
        Math.max(0, fold - 0.29);
      const dawn = Math.exp(-((nx - 0.55) ** 2 * 7 + (ny - 0.91) ** 2 * 87));
      const grain = (hash(x + 89, y - 33) - 0.5) * (3 + light * 22);
      const index = (y * pixelsX + x) * 4;
      data[index] =
        7 + veil * 62 + light * 117 + ember * 24 + dawn * 32 + grain;
      data[index + 1] =
        9 + veil * 48 + light * 91 + ember * 7 + dawn * 12 + grain;
      data[index + 2] =
        23 + veil * 104 + light * 107 + ember * 25 + dawn * 30 + grain;
      data[index + 3] = 255;
    }
  }
  buffer.putImageData(field, 0, 0);
  context.drawImage(layer, 0, 0, width, height);
}

function paintRidge(
  context: CanvasRenderingContext2D,
  view: View,
  front: boolean,
) {
  const { width, height, compact } = view;
  const base = compact ? 0.73 : 0.83;
  const scale = front ? 0.085 : 0.105;
  const rise = front ? 0.06 : 0;
  const fork = front ? 37 : 51;
  const wash = context.createLinearGradient(0, height * base, 0, height);
  wash.addColorStop(0, front ? "#0d101f" : "#252035");
  wash.addColorStop(1, front ? "#090b14" : "#111426");
  context.beginPath();
  context.moveTo(0, height);
  for (let index = 0; index <= 110; index++) {
    const x = index / 110;
    const n =
      noise(x * 9.5, fork) * 0.6 +
      noise(x * 25, fork + 8) * 0.28 +
      noise(x * 70, fork + 12) * 0.12;
    const y = base + rise - n * scale - 0.032 * Math.cos((x - 0.84) * tau);
    context.lineTo(x * width, y * height);
  }
  context.lineTo(width, height);
  context.closePath();
  context.fillStyle = wash;
  context.fill();
}

function paintSky(context: CanvasRenderingContext2D, view: View) {
  const { width, height, compact, thumbnail } = view;
  context.fillStyle = "#080a17";
  context.fillRect(0, 0, width, height);
  paintHaze(context, view);
  const random = seeded(15371);
  const count = Math.min(4900, Math.round(430 + (width * height) / 356));

  for (let index = 0; index < count; index++) {
    const nx = random();
    const ny =
      index % 5 < 3
        ? milkyWay(nx, compact) + (random() + random() + random() - 1.5) * 0.4
        : random();
    if (ny < 0 || ny > 1) continue;
    const x = nx * width;
    const y = ny * height;
    const brightness = random();
    const focus = Math.exp(-65 * (ny - milkyWay(nx, compact)) ** 2);
    const size = 0.3 + brightness ** 7 * (thumbnail ? 0.82 : 0.95);
    context.globalAlpha =
      (0.14 + focus * 0.23) * (0.23 + brightness ** 2 * 1.3);
    context.fillStyle = starColors[index % starColors.length];
    context.beginPath();
    context.arc(x, y, size, 0, tau);
    context.fill();
    if (brightness > 0.993) {
      const shine = thumbnail ? 2.5 : 4;
      context.globalAlpha *= 0.46;
      context.fillRect(x - shine, y - 0.23, shine * 2, 0.46);
      context.fillRect(x - 0.23, y - shine, 0.46, shine * 2);
    }
  }
  context.globalAlpha = 1;
  paintRidge(context, view, false);
  paintRidge(context, view, true);
}

function starPosition(star: Star, view: View): Point {
  return [
    view.centerX + (star[0] - 0.5) * view.size * 1.07,
    view.centerY + (star[1] - 0.5) * view.size * (view.thumbnail ? 0.78 : 0.91),
  ];
}

function paintChart(
  context: CanvasRenderingContext2D,
  chart: Chart,
  view: View,
  opacity: number,
) {
  if (opacity < 0.01) return;
  const points = chart.stars.map((star) => starPosition(star, view));
  context.globalAlpha = opacity * 0.82;
  context.strokeStyle = "#ddd2ee";
  context.lineWidth = view.thumbnail ? 0.7 : 0.8;
  context.beginPath();
  for (const [left, right] of chart.connections) {
    context.moveTo(...points[left]);
    context.lineTo(...points[right]);
  }
  context.stroke();

  points.forEach(([x, y], index) => {
    const featured = index === 0 || index === 2;
    const glowSize = (featured ? 15 : 9) * (view.thumbnail ? 0.76 : 1);
    const glow = context.createRadialGradient(x, y, 0, x, y, glowSize);
    glow.addColorStop(0, featured ? "#ffdeb3c7" : "#bbccfabb");
    glow.addColorStop(0.24, featured ? "#daade34f" : "#b1a6f745");
    glow.addColorStop(1, "#b6a3f500");
    context.globalAlpha = opacity * 0.9;
    context.fillStyle = glow;
    context.fillRect(x - glowSize, y - glowSize, glowSize * 2, glowSize * 2);
    context.fillStyle = featured ? "#fff2df" : "#e5eaff";
    const size = featured ? 1.85 : 1.3;
    context.beginPath();
    context.arc(x, y, size, 0, tau);
    context.fill();
    if (featured) {
      context.globalAlpha = opacity * 0.62;
      context.fillRect(x - glowSize * 0.61, y - 0.21, glowSize * 1.22, 0.42);
      context.fillRect(x - 0.21, y - glowSize * 0.61, 0.42, glowSize * 1.22);
    }

    const label = chart.stars[index][2];
    if (!label || view.thumbnail || (view.compact && index > 2)) return;
    context.font = '500 11px "Vietblocks Sans", Arial, sans-serif';
    const right = chart.stars[index][0] > 0.67;
    context.textAlign = right ? "right" : "left";
    context.lineWidth = 3;
    context.strokeStyle = "#0c0d1e";
    context.fillStyle = featured ? "#f4dfd0" : "#d7d7ed";
    context.globalAlpha = opacity;
    const labelX = x + (right ? -12 : 12);
    context.strokeText(label, labelX, y - 10);
    context.fillText(label, labelX, y - 10);
  });
  context.globalAlpha = 1;
}

type StarDust = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  point: number;
  progress: number;
};

function makeDust(preview: boolean) {
  const random = seeded(92784);
  return starColors.map((): StarDust[] =>
    Array.from({ length: preview ? 48 : 135 }, () => ({
      x: random(),
      y: random(),
      radius: 0.4 + random() ** 3 * 1.25,
      phase: random() * tau,
      point: random(),
      progress: random(),
    })),
  );
}

function paintDust(
  context: CanvasRenderingContext2D,
  dust: StarDust[][],
  view: View,
  layers: ReadonlyArray<{ chart: Chart; weight: number }>,
  gathered: number,
  time: number,
) {
  const positions = layers.map(({ chart, weight }) => ({
    connections: chart.connections,
    stars: chart.stars.map((star) => starPosition(star, view)),
    weight,
  }));
  const { width, height, compact } = view;
  dust.forEach((group, colorIndex) => {
    context.fillStyle = starColors[colorIndex];
    context.globalAlpha = 0.34 + gathered * 0.24;
    context.beginPath();
    for (const spark of group) {
      const phase = spark.phase + time * 0.25;
      const spreadX = Math.cos(phase) * width * 0.035;
      const spreadY = Math.sin(phase) * height * 0.045;
      const freeX = spark.x * width + spreadX;
      const freeY =
        mix(milkyWay(spark.x, compact), spark.y * 0.91, 0.66) * height +
        spreadY;
      let tx = 0;
      let ty = 0;
      for (const { connections, stars, weight } of positions) {
        const [a, b] =
          connections[Math.floor(spark.point * connections.length)];
        tx += mix(stars[a][0], stars[b][0], spark.progress) * weight;
        ty += mix(stars[a][1], stars[b][1], spark.progress) * weight;
      }
      const trailed = gathered * (0.81 + spark.point * 0.15);
      const x = mix(freeX, tx, trailed);
      const y = mix(freeY, ty, trailed);
      const radius = spark.radius * (view.thumbnail ? 0.78 : 1);
      context.moveTo(x + radius, y);
      context.arc(x, y, radius, 0, tau);
    }
    context.fill();
  });
  context.globalAlpha = 1;
}

type AtlasSkyProps = {
  variant: number;
  formation: Formation;
  preview: boolean;
};

function AtlasSky({ variant, formation, preview }: AtlasSkyProps) {
  const motion = useMotionEnabled();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ variant, formation, motion });
  const requestPaint = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { variant, formation, motion };
    requestPaint.current();
  }, [variant, formation, motion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const target = canvas?.getContext("2d", { alpha: false });
    const sky = document.createElement("canvas");
    const buffer = sky.getContext("2d", { alpha: false });
    if (!host || !canvas || !target || !buffer) return;
    const dust = makeDust(preview);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = settings.current.variant;
    let appliedFormation = settings.current.formation;
    const weights = charts.map<number>((_, index) => (index === active ? 1 : 0));
    let startingWeights = weights.slice();
    let interpolation = 1;
    let gathered =
      preview || !settings.current.motion || reduce.matches ? 1 : 0.61;
    let visible = false;
    let view = viewFor(1, 1, preview);
    let pixelScale = 1;
    let frame = 0;
    let last = 0;
    let time = 0;

    function schedule() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      const moving = settings.current.motion && !reduce.matches && !preview;
      const delta = last ? Math.min((now - last) / 1000, 0.04) : 1 / 60;
      last = now;
      if (moving) time += delta;

      const { variant: selected, formation: action } = settings.current;
      const selectionChanged = active !== selected;
      if (selectionChanged) {
        startingWeights = weights.slice();
        active = selected;
        interpolation = 0;
      }
      if (moving) interpolation = Math.min(1, interpolation + delta * 1.16);
      else if (selectionChanged) interpolation = 1;
      const phase = time % 15;
      const automatic = phase < 8.5 || phase > 12.7 ? 1 : 0.11;
      const destination =
        action === "release"
          ? 0
          : preview || action === "gather"
            ? 1
            : moving
              ? automatic
              : gathered;
      if (moving)
        gathered = mix(gathered, destination, 1 - Math.exp(-delta * 1.8));
      else if (action !== appliedFormation) gathered = destination;
      appliedFormation = action;
      const visibility = ease((gathered - 0.44) / 0.46);
      const morph = ease(interpolation);
      const layers = charts.flatMap((chart, index) => {
        const weight = mix(
          startingWeights[index],
          index === active ? 1 : 0,
          morph,
        );
        weights[index] = weight;
        return weight > 0 ? [{ chart, weight }] : [];
      });

      target!.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      target!.drawImage(sky, 0, 0, view.width, view.height);
      paintDust(target!, dust, view, layers, gathered, time);
      for (const { chart, weight } of layers)
        paintChart(target!, chart, view, weight * visibility);
      if (moving) schedule();
      else last = 0;
    }

    function resize() {
      if (!visible || document.hidden) return;
      const width = Math.max(1, host!.clientWidth);
      const height = Math.max(1, host!.clientHeight);
      const scale = Math.min(
        preview ? 1 : 1.55,
        window.devicePixelRatio || 1,
        Math.sqrt(2_000_000 / (width * height)),
      );
      if (
        width === view.width &&
        height === view.height &&
        scale === pixelScale
      )
        return;
      view = viewFor(width, height, preview);
      pixelScale = scale;
      canvas!.width = sky.width = Math.max(1, Math.round(width * pixelScale));
      canvas!.height = sky.height = Math.max(
        1,
        Math.round(height * pixelScale),
      );
      buffer!.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      paintSky(buffer!, view);
      schedule();
    }

    function onVisibility() {
      if ((!visible || document.hidden) && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      last = 0;
      resize();
      schedule();
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onVisibility();
    });
    const resizeObserver = new ResizeObserver(resize);
    requestPaint.current = schedule;
    resizeObserver.observe(host);
    intersection.observe(host);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", onVisibility);
      requestPaint.current = () => {};
    };
  }, [preview]);

  return (
    <canvas className="vb-cosmos-canvas" ref={canvasRef} aria-hidden="true" />
  );
}

export interface StarAtlasProps {
  locale?: Locale;
  preview?: boolean;
}

export function StarAtlas({ locale = "vi", preview = false }: StarAtlasProps) {
  const en = locale === "en";
  const [variant, setVariant] = useState(0);
  const [formation, setFormation] = useState<Formation>("auto");
  const gathered = formation === "gather";
  const namedStars = charts[variant].stars.flatMap(([, , name]) => name ?? []);

  return (
    <section
      className="vb-root vb-cosmos vb-cosmos-atlas"
      data-preview={preview}
      lang={locale}
      aria-label={en ? "Interactive star atlas" : "Bản đồ sao tương tác"}
    >
      <AtlasSky variant={variant} formation={formation} preview={preview} />
      {!preview && (
        <div className="vb-cosmos-content">
          <h2>{en ? "Star atlas" : "Bản đồ sao"}</h2>
          <output className="vb-atlas-star-list">
            {charts[variant].name[locale]} · {namedStars.join(", ")}
          </output>
          <p>
            {en
              ? "Choose a constellation and watch the stars find their place."
              : "Chọn một chòm sao và xem các điểm sáng tìm về đúng vị trí."}
          </p>
          <div className="vb-cosmos-tools">
            <div
              className="vb-atlas-choices"
              role="group"
              aria-label={en ? "Constellation" : "Chòm sao"}
            >
              {charts.map(({ name }, index) => (
                <button
                  key={name.en}
                  type="button"
                  aria-pressed={index === variant}
                  onClick={() => {
                    setVariant(index);
                    setFormation("gather");
                  }}
                >
                  {name[locale]}
                </button>
              ))}
            </div>
            <button
              className="vb-cosmos-action"
              type="button"
              onClick={() => setFormation(gathered ? "release" : "gather")}
            >
              <span aria-hidden="true">✧</span>
              {gathered
                ? en
                  ? "Release stars"
                  : "Tản sao"
                : en
                  ? "Gather stars"
                  : "Tụ sao"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
