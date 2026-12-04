import React, { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

type Locale = "vi" | "en";
type Formation = "auto" | "gather" | "release";
type Point = readonly [number, number];
type Chart = {
  name: Record<Locale, string>;
  stars: ReadonlyArray<readonly [number, number, string?]>;
  connections: ReadonlyArray<readonly [number, number]>;
};

const charts: readonly Chart[] = [
  {
    name: { vi: "Thiên Nga", en: "Cygnus" },
    stars: [
      [0.73, 0.17, "Deneb"],
      [0.58, 0.39, "Sadr"],
      [0.25, 0.82, "Albireo"],
      [0.36, 0.12, "Delta Cygni"],
      [0.76, 0.58, "Gienah"],
      [0.91, 0.78],
      [0.18, 0.18],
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
      [0.08, 0.43, "Caph"],
      [0.3, 0.7, "Schedar"],
      [0.47, 0.38, "Navi"],
      [0.66, 0.59, "Ruchbah"],
      [0.87, 0.23, "Segin"],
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
      [0.16, 0.19, "Betelgeuse"],
      [0.71, 0.12, "Bellatrix"],
      [0.55, 0.45, "Mintaka"],
      [0.47, 0.49, "Alnilam"],
      [0.39, 0.53, "Alnitak"],
      [0.62, 0.87, "Rigel"],
      [0.25, 0.83, "Saiph"],
      [0.43, 0.09],
      [0.5, 0.65],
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
const angle = -0.38;
const cosAngle = Math.cos(angle);
const sinAngle = Math.sin(angle);

const atlasColors = ["#c1ddeb", "#d9edf1", "#f0d5ac"];
const galaxyColors = ["#a5adfc", "#fbdfc4", "#a1d7ff", "#eda5d7", "#dad2ff"];

function seeded(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function blend(a: number, b: number, factor: number) {
  return a + (b - a) * factor;
}

type Particle = {
  arm: number;
  distance: number;
  phase: number;
  deviation: number;
  size: number;
  loiterX: number;
  loiterY: number;
};

function makeParticles(seed: number, count: number, colors: readonly string[]) {
  const random = seeded(seed);
  const groups: Particle[][] = colors.map(() => []);
  for (let index = 0; index < count; index++) {
    const jitter = random() + random() + random() - 1.5;
    groups[index % groups.length].push({
      arm: ((index % 3) * tau) / 3,
      distance: random() ** 1.4,
      phase: random() * tau,
      deviation: jitter,
      size: random() ** 3,
      loiterX: random(),
      loiterY: random(),
    });
  }
  return groups;
}

type View = {
  width: number;
  height: number;
  x: number;
  y: number;
  radius: number;
  compact: boolean;
};

function viewFor(width: number, height: number, atlas: boolean): View {
  const compact = width < 650;
  return {
    width,
    height,
    compact,
    x: width * (compact ? 0.51 : atlas ? 0.68 : 0.66),
    y: height * (compact ? 0.33 : 0.49),
    radius: Math.min(
      width * (compact ? 0.43 : 0.36),
      height * (atlas ? 0.42 : 0.61),
    ),
  };
}

function glow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color + "cf");
  light.addColorStop(0.24, color + "69");
  light.addColorStop(0.6, color + "21");
  light.addColorStop(1, color + "00");
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function paintNebula(ctx: CanvasRenderingContext2D, view: View) {
  const random = seeded(901);
  const colors = ["#7450ab", "#ba6d9a", "#5166aa"];
  ctx.save();
  ctx.translate(view.x, view.y);
  ctx.rotate(angle);
  ctx.scale(1, 0.53);
  for (let arm = 0; arm < colors.length; arm++) {
    for (let index = 0; index < 21; index++) {
      const distance = 0.12 + index / 27;
      const twist = (arm * tau) / 3 + distance * 4.9;
      const radius = view.radius * distance;
      ctx.globalAlpha = (0.21 - distance * 0.13) * (0.8 + random() * 0.44);
      const bloom =
        view.radius * (0.125 + distance * 0.115) * (0.86 + random() * 0.28);
      glow(
        ctx,
        Math.cos(twist) * radius,
        Math.sin(twist) * radius,
        bloom,
        colors[arm],
      );
    }
  }
  ctx.restore();
}

function paintSky(ctx: CanvasRenderingContext2D, view: View, atlas: boolean) {
  const { width, height, x, y, radius } = view;
  const random = seeded(atlas ? 40963 : 14935);
  ctx.clearRect(0, 0, width, height);
  if (atlas) {
    glow(ctx, x, y, radius * 1.55, "#17334d");
    glow(
      ctx,
      width * 0.91,
      height * 0.16,
      Math.max(width * 0.31, 120),
      "#112c37",
    );
    glow(
      ctx,
      width * 0.22,
      height * 0.95,
      Math.max(width * 0.42, 120),
      "#17304b",
    );
  } else {
    glow(ctx, x, y, radius * 1.32, "#30245f");
    glow(ctx, width * 0.93, y - radius * 0.53, radius * 1.18, "#1e2969");
    glow(ctx, width * 0.41, height * 0.91, radius * 1.2, "#40234e");
    glow(ctx, x + radius * 0.42, y + radius * 0.06, radius * 0.96, "#221d51");
    paintNebula(ctx, view);
  }
  const count = Math.round(Math.min(690, 290 + (width * height) / 2400));
  for (let i = 0; i < count; i++) {
    const starX = random() * width;
    const starY = random() * height;
    const power = random();
    const starSize = power > 0.985 ? 1.45 : 0.36 + power ** 3 * 0.65;
    ctx.fillStyle = i % 9 === 0 ? "#f5bdad" : "#cbdcf9";
    ctx.globalAlpha = 0.11 + power ** 2 * 0.53;
    ctx.beginPath();
    ctx.arc(starX, starY, starSize, 0, tau);
    ctx.fill();
    if (power > 0.99) {
      ctx.globalAlpha = 0.24;
      ctx.fillRect(starX - 3.2, starY - 0.28, 6.4, 0.56);
      ctx.fillRect(starX - 0.28, starY - 3.2, 0.56, 6.4);
    }
  }
  ctx.globalAlpha = 1;
}

function atlasGrid(ctx: CanvasRenderingContext2D, view: View) {
  const { x, y, radius } = view;
  ctx.lineWidth = 0.65;
  ctx.strokeStyle = "#8cc2e32a";
  ctx.beginPath();
  for (const fraction of [0.25, 0.5, 0.75, 1, 1.08]) {
    const r = radius * fraction;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, tau);
  }
  for (let i = 0; i < 12; i++) {
    const theta = (i * tau) / 12;
    ctx.moveTo(
      x + Math.cos(theta) * radius * 0.12,
      y + Math.sin(theta) * radius * 0.12,
    );
    ctx.lineTo(
      x + Math.cos(theta) * radius * 1.08,
      y + Math.sin(theta) * radius * 1.08,
    );
  }
  ctx.stroke();
  ctx.strokeStyle = "#c2deec72";
  ctx.beginPath();
  for (let i = 0; i < 120; i++) {
    const theta = (i * tau) / 120;
    const tick = i % 5 === 0 ? 0.033 : 0.015;
    ctx.moveTo(
      x + Math.cos(theta) * radius * (1.08 - tick),
      y + Math.sin(theta) * radius * (1.08 - tick),
    );
    ctx.lineTo(
      x + Math.cos(theta) * radius * 1.08,
      y + Math.sin(theta) * radius * 1.08,
    );
  }
  ctx.stroke();
}

function chartPoint(node: Point, view: View): Point {
  return [
    view.x + (node[0] - 0.5) * view.radius * 1.64,
    view.y + (node[1] - 0.5) * view.radius * 1.64,
  ];
}

function chartTargets(chart: Chart, view: View) {
  return chart.stars.map(([x, y]) => chartPoint([x, y], view));
}

function traceChart(
  ctx: CanvasRenderingContext2D,
  chart: Chart,
  targets: Point[],
  opacity: number,
  compact: boolean,
) {
  if (opacity < 0.01) return;
  ctx.globalAlpha = opacity * 0.23;
  ctx.lineWidth = 3.8;
  ctx.strokeStyle = "#80bdde";
  ctx.beginPath();
  for (const [start, end] of chart.connections) {
    ctx.moveTo(...targets[start]);
    ctx.lineTo(...targets[end]);
  }
  ctx.stroke();
  ctx.globalAlpha = opacity * 0.89;
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = "#c9e7f5";
  ctx.stroke();
  targets.forEach(([x, y], i) => {
    const label = chart.stars[i][2];
    const r = i === 0 ? 2.85 : label ? 2.05 : 1.55;
    ctx.globalAlpha = opacity * 0.73;
    glow(ctx, x, y, r * 7.1, i === 0 ? "#e5c594" : "#9fdaf6");
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = i === 0 ? "#fff0c6d2" : "#c9e9f3a8";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(x, y, r + 3, 0, tau);
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = "#fff6e4";
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
    if (!label || (compact && i > 3)) return;
    ctx.font = `500 ${compact ? 9 : 11}px "Vietblocks Sans", system-ui, sans-serif`;
    ctx.textAlign = chart.stars[i][0] > 0.69 ? "right" : "left";
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "#071522";
    ctx.strokeText(label, x + (chart.stars[i][0] > 0.69 ? -10 : 10), y - 9);
    ctx.fillStyle = "#e7e9ed";
    ctx.fillText(label, x + (chart.stars[i][0] > 0.69 ? -10 : 10), y - 9);
  });
  ctx.globalAlpha = 1;
}

function atlasParticles(
  ctx: CanvasRenderingContext2D,
  groups: Particle[][],
  view: View,
  settings: {
    variant: number;
    previous: number;
    progress: number;
    time: number;
    gathered: number;
  },
) {
  const { x, y, radius, width, height, compact } = view;
  const { variant, previous, progress, time, gathered } = settings;
  const chart = charts[variant];
  const previousChart = charts[previous];
  const targets = chartTargets(chart, view);
  const oldTargets =
    variant === previous ? targets : chartTargets(previousChart, view);
  const linking = smooth((gathered - 0.49) / 0.42);
  if (previous !== variant)
    traceChart(
      ctx,
      previousChart,
      oldTargets,
      (1 - progress) * linking,
      compact,
    );
  groups.forEach((group, groupIndex) => {
    ctx.fillStyle = atlasColors[groupIndex];
    ctx.globalAlpha = 0.58;
    ctx.beginPath();
    group.forEach((star, index) => {
      const drift = star.phase + time * (0.11 + star.size * 0.025);
      const offset = radius * star.deviation * (0.067 + star.size * 0.07);
      const [start, end] = chart.connections[index % chart.connections.length];
      const [from, to] =
        previousChart.connections[index % previousChart.connections.length];
      const tx = blend(
        blend(oldTargets[from][0], oldTargets[to][0], star.distance),
        blend(targets[start][0], targets[end][0], star.distance),
        progress,
      );
      const ty = blend(
        blend(oldTargets[from][1], oldTargets[to][1], star.distance),
        blend(targets[start][1], targets[end][1], star.distance),
        progress,
      );
      const freeX =
        blend(star.loiterX * width, x, 0.29) + Math.cos(drift) * radius * 0.13;
      const freeY =
        blend(star.loiterY * height, y, 0.39) +
        Math.sin(drift * 0.87) * radius * 0.12;
      const px = blend(freeX, tx + Math.cos(drift) * offset, gathered);
      const py = blend(freeY, ty + Math.sin(drift) * offset, gathered);
      const dot = 0.57 + star.size * 1.48;
      ctx.rect(px, py, dot, dot);
    });
    ctx.fill();
  });
  traceChart(ctx, chart, targets, progress * linking, compact);
}

function galaxyGuides(
  ctx: CanvasRenderingContext2D,
  view: View,
  gathered: number,
  ring: number,
) {
  const { x, y, radius } = view;
  ctx.globalAlpha = 0.1 + gathered * 0.18;
  ctx.strokeStyle = "#c8bcf3";
  ctx.lineWidth = 0.64;
  for (const fraction of [0.61, 0.84, 1.06]) {
    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      radius * fraction,
      radius * fraction * (0.4 + ring * 0.09),
      angle,
      0,
      tau,
    );
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function galaxyParticles(
  ctx: CanvasRenderingContext2D,
  groups: Particle[][],
  view: View,
  time: number,
  gathered: number,
  ring: number,
) {
  const { x, y, radius } = view;
  galaxyGuides(ctx, view, gathered, ring);
  const coreMix = gathered * (1 - ring * 0.74);
  glow(ctx, x, y, radius * (0.31 + 0.17 * coreMix), "#755dc1");
  glow(ctx, x, y, radius * (0.12 + 0.1 * coreMix), "#e7b4a0");
  if (coreMix > 0.12) glow(ctx, x, y, radius * 0.049, "#fff0d6");
  groups.forEach((group, groupIndex) => {
    ctx.fillStyle = galaxyColors[groupIndex];
    ctx.globalAlpha = groupIndex === 1 ? 0.81 : 0.62;
    ctx.beginPath();
    for (const star of group) {
      const inner = star.distance * radius * (0.88 + star.loiterX * 0.21);
      const arm =
        star.arm +
        star.distance * 4.9 +
        star.deviation * (1.1 - star.distance * 0.6);
      const rotation = time * (0.031 + (1 - star.distance) * 0.089);
      const spiral = arm + rotation;
      const halo = star.phase + rotation * 0.68;
      const band =
        radius * (0.76 + star.deviation * 0.31 + star.loiterY * 0.16);
      const spiralX = Math.cos(spiral) * inner;
      const spiralY = Math.sin(spiral) * inner * 0.49;
      const haloX = Math.cos(halo) * band;
      const haloY = Math.sin(halo) * band * 0.56;
      const spreadAngle = star.phase + time * 0.04;
      const spread = radius * (0.07 + star.loiterX * 0.19) * (1 - gathered);
      const orbitX =
        blend(spiralX, haloX, ring) + Math.cos(spreadAngle) * spread;
      const orbitY =
        blend(spiralY, haloY, ring) + Math.sin(spreadAngle) * spread;
      const contraction = 1 - coreMix * 0.25;
      const px = x + (orbitX * cosAngle - orbitY * sinAngle) * contraction;
      const py = y + (orbitX * sinAngle + orbitY * cosAngle) * contraction;
      const dot = 0.35 + star.size * 0.85 + (1 - star.distance) * 0.45;
      ctx.moveTo(px + dot, py);
      ctx.arc(px, py, dot, 0, tau);
    }
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

type CosmicCanvasProps = {
  mode: "atlas" | "galaxy";
  variant: number;
  formation: Formation;
  preview: boolean;
};

/** Shared canvas for the two full-bleed space backgrounds. */
export function CosmicCanvas({
  mode,
  variant,
  formation,
  preview,
}: CosmicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();
  const settings = useRef({ variant, formation, motion });
  const repaint = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { variant, formation, motion };
    repaint.current();
  }, [variant, formation, motion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    const sky = document.createElement("canvas");
    const skyContext = sky.getContext("2d");
    if (!skyContext) return;
    const atlas = mode === "atlas";
    const colors = atlas ? atlasColors : galaxyColors;
    const groups = makeParticles(
      atlas ? 3097 : 16937,
      atlas ? (preview ? 290 : 500) : preview ? 850 : 1400,
      colors,
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let view = viewFor(1, 1, atlas);
    let frame = 0;
    let visible = true;
    let last = 0;
    let time = 0;
    let gathered = preview ? 1 : 0.15;
    let active = settings.current.variant;
    let previous = active;
    let progress = 1;
    let pixelScale = 1;

    function schedule() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function canAnimate() {
      return settings.current.motion && !reduce.matches && !preview;
    }
    function draw(now: number) {
      frame = 0;
      const { variant: selection, formation: action } = settings.current;
      const moving = canAnimate();
      const delta = last ? Math.min(0.045, (now - last) / 1000) : 1 / 60;
      last = now;
      if (moving) time += delta;
      if (active !== selection) {
        previous = active;
        active = selection;
        progress = 0;
      }
      progress = moving ? Math.min(progress + delta * 1.55, 1) : 1;
      const phase = time % (atlas ? 15 : 13);
      const automatic = atlas
        ? phase < 8.2
          ? 1
          : phase < 13.8
            ? 0
            : 1
        : 0.36 + 0.48 * (0.5 + Math.sin(time * 0.49) * 0.5);
      const target =
        action === "gather" || preview
          ? 1
          : action === "release"
            ? 0
            : moving
              ? automatic
              : 0.96;
      gathered = moving
        ? blend(gathered, target, 1 - Math.exp(-delta * 1.4))
        : target;
      const mix = smooth(progress);

      ctx!.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      ctx!.clearRect(0, 0, view.width, view.height);
      ctx!.drawImage(sky, 0, 0, view.width, view.height);
      if (atlas) {
        atlasGrid(ctx!, view);
        atlasParticles(ctx!, groups, view, {
          variant: active,
          previous,
          progress: mix,
          time,
          gathered,
        });
      } else {
        galaxyParticles(
          ctx!,
          groups,
          view,
          time,
          gathered,
          blend(previous, active, mix),
        );
      }
      if (moving) schedule();
    }
    function resize() {
      const width = Math.max(1, host!.clientWidth);
      const height = Math.max(1, host!.clientHeight);
      view = viewFor(width, height, atlas);
      pixelScale = Math.min(
        preview ? 1 : 1.65,
        window.devicePixelRatio || 1,
        Math.sqrt(2_500_000 / (width * height)),
      );
      const pixelWidth = Math.max(1, Math.round(width * pixelScale));
      const pixelHeight = Math.max(1, Math.round(height * pixelScale));
      canvas!.width = sky.width = pixelWidth;
      canvas!.height = sky.height = pixelHeight;
      skyContext!.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      paintSky(skyContext!, view, atlas);
      schedule();
    }
    function updateVisibility() {
      if ((!visible || document.hidden) && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      last = 0;
      schedule();
    }
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility();
    });
    repaint.current = schedule;
    resizeObserver.observe(host);
    intersection.observe(host);
    document.addEventListener("visibilitychange", updateVisibility);
    reduce.addEventListener("change", updateVisibility);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      reduce.removeEventListener("change", updateVisibility);
      repaint.current = () => {};
    };
  }, [mode, preview]);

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

  return (
    <section
      className="vb-root vb-cosmos vb-cosmos-atlas"
      data-preview={preview}
      lang={locale}
      aria-label={en ? "Interactive star atlas" : "Bản đồ sao tương tác"}
    >
      <CosmicCanvas
        mode="atlas"
        variant={variant}
        formation={formation}
        preview={preview}
      />
      <div className="vb-cosmos-content">
        <h2>{en ? "Star atlas" : "Bản đồ sao"}</h2>
        <p>
          {en
            ? "Bring wandering stars into constellation."
            : "Gom những điểm sáng trôi dạt thành chòm sao."}
        </p>
        {!preview && (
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
        )}
      </div>
    </section>
  );
}
