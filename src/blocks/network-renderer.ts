export type NetworkSceneNode = { id: string; x: number; z: number; height: number };
export type NetworkCamera = { yaw: number; pitch: number };
export type NetworkProjection = { x: number; y: number; depth: number };

type Point = { x: number; y: number; z: number };
type Material = "base" | "trim" | "board" | "plinth" | "rack" | "relay" | "cap";
type Palette = {
  sky: string;
  skyEdge: string;
  skyHalo: string;
  grid: string;
  ink: string;
  etched: string;
  traces: string;
  cyan: string;
  violet: string;
  muted: string;
  highlight: string;
  occlusion: string;
  materials: Record<Material, [top: string, light: string, shadow: string]>;
};
type Face = { points: Point[]; tone: Material; side: 0 | 1 | 2 };
type Detail = {
  a: Point;
  b: Point;
  ink: "cyan" | "violet" | "muted" | "etched";
  thickness: number;
  node?: string;
};
type Link = { node: string; hue: "cyan" | "violet"; points: Point[] };
type Frame = { camera: NetworkCamera; selected: string; time: number; light: boolean };
type Project = (point: Point) => NetworkProjection;

const palettes: Record<"midnight" | "glass", Palette> = {
  midnight: {
    sky: "#182540", skyEdge: "#080f1f", skyHalo: "#295c9b33", grid: "#b7caff18",
    ink: "#a2c7ed52", etched: "#5781b1a3", traces: "#70a6dc79",
    cyan: "#78f6ff", violet: "#b2adff", muted: "#6f88bb", highlight: "#e3fcff",
    occlusion: "#02070ebd",
    materials: {
      base: ["#293954", "#151f31", "#101828"],
      trim: ["#3e779a", "#2b4e72", "#20334e"],
      board: ["#243957", "#1a2943", "#131e32"],
      plinth: ["#526485", "#2e4462", "#27364e"],
      rack: ["#5e7999", "#344863", "#222f4b"],
      relay: ["#537c9e", "#2f5673", "#203953"],
      cap: ["#8fbad4", "#4a7998", "#39516d"],
    },
  },
  glass: {
    sky: "#e1edff", skyEdge: "#aec4e4", skyHalo: "#f7fcff9c", grid: "#294e7e25",
    ink: "#2849745b", etched: "#39648ea6", traces: "#4264939c",
    cyan: "#34bcd6", violet: "#9380ff", muted: "#6a7eb6", highlight: "#f7fdff",
    occlusion: "#34558069",
    materials: {
      base: ["#9bb2d1", "#7991b4", "#617ca1"],
      trim: ["#b7e7fc", "#91bad8", "#7897c9"],
      board: ["#d1e0f5", "#a9bfdc", "#94a9c7"],
      plinth: ["#ecf7fc", "#a1b9d4", "#809cbc"],
      rack: ["#e4effa", "#6083aa", "#426188"],
      relay: ["#c4edf8", "#6b9fbb", "#45758d"],
      cap: ["#fbfdff", "#abd1e5", "#7eabcc"],
    },
  },
};

const point = (x: number, y: number, z: number): Point => ({ x, y, z });
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const floorY = 0.015;

function octagon(x: number, z: number, halfX: number, halfZ: number, y: number, cut: number) {
  return [
    point(x - halfX + cut, y, z - halfZ), point(x + halfX - cut, y, z - halfZ),
    point(x + halfX, y, z - halfZ + cut), point(x + halfX, y, z + halfZ - cut),
    point(x + halfX - cut, y, z + halfZ), point(x - halfX + cut, y, z + halfZ),
    point(x - halfX, y, z + halfZ - cut), point(x - halfX, y, z - halfZ + cut),
  ];
}

function prism(
  x: number, z: number, halfX: number, halfZ: number, bottom: number, top: number,
  cut: number, tone: Material,
): Face[] {
  const ring = octagon(x, z, halfX, halfZ, top, cut);
  const sides = ring.map((a, i): Face => {
    const b = ring[(i + 1) % ring.length];
    return {
      points: [a, b, { ...b, y: bottom }, { ...a, y: bottom }],
      tone,
      side: i < 4 ? 1 : 2,
    };
  });
  return [...sides, { points: ring.slice().reverse(), tone, side: 0 }];
}

function curves(nodes: readonly NetworkSceneNode[], hub: NetworkSceneNode): Link[] {
  return nodes.slice(1).map((node, index) => {
    const dx = node.x - hub.x;
    const dz = node.z - hub.z;
    const distance = Math.hypot(dx, dz) || 1;
    const sign = index % 2 ? -1 : 1;
    const points = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30;
      const bend = Math.sin(t * Math.PI);
      return point(
        lerp(hub.x, node.x, t) - dz * bend * 0.12 * sign,
        lerp(hub.height + 0.16, node.height + 0.11, t) + bend * (0.26 + distance * 0.12),
        lerp(hub.z, node.z, t) + dx * bend * 0.12 * sign,
      );
    });
    return { node: node.id, hue: index % 2 ? "violet" : "cyan", points };
  });
}

function setupScene(nodes: readonly NetworkSceneNode[], hub: NetworkSceneNode) {
  const half = Math.max(1.64, ...nodes.map(({ x, z }) => Math.max(Math.abs(x), Math.abs(z)) + 0.45));
  const base = [
    ...prism(0, 0, half + 0.1, half + 0.1, -0.34, -0.22, 0.27, "base"),
    ...prism(0, 0, half + 0.035, half + 0.035, -0.22, -0.176, 0.235, "trim"),
    ...prism(0, 0, half, half, -0.176, 0, 0.23, "board"),
  ];
  const boardTraces = nodes.slice(1).flatMap((node) => {
    const x = lerp(hub.x, node.x, 0.54);
    return [-0.048, 0, 0.048].map((offset) => [
      point(hub.x, floorY, hub.z + offset),
      point(x + offset, floorY, hub.z + offset),
      point(x + offset, floorY, node.z),
      point(node.x, floorY, node.z),
    ]);
  });
  const structures: Face[] = [];
  const details: Detail[] = [];
  nodes.forEach(({ id, x, z, height }, i) => {
    const isHub = i === 0;
    const half = isHub ? 0.31 : 0.266;
    structures.push(
      ...prism(x, z, half, half, 0.004, 0.057, 0.088, "plinth"),
      ...prism(x, z, half - 0.035, half - 0.035, 0.057, 0.084, 0.06, "base"),
    );

    if (isHub) {
      structures.push(
        ...prism(x, z, 0.231, 0.231, 0.084, 0.165, 0.081, "relay"),
        ...prism(x, z, 0.173, 0.173, 0.165, height + 0.065, 0.052, "relay"),
        ...prism(x, z, 0.184, 0.184, height + 0.065, height + 0.108, 0.065, "cap"),
      );
      for (let k = -1; k <= 1; k++) {
        details.push({
          a: point(x - 0.109, height + 0.111, z + k * 0.044),
          b: point(x + 0.109, height + 0.111, z + k * 0.044),
          ink: "cyan", thickness: k === 0 ? 1.5 : 1, node: id,
        });
      }
      return;
    }

    [-1, 1].forEach((side) => {
      const rackX = x + side * 0.103;
      const top = height + (side < 0 ? 0.052 : 0.108);
      structures.push(
        ...prism(rackX, z, 0.077, 0.116, 0.084, top, 0.027, "rack"),
        ...prism(rackX, z, 0.081, 0.12, top, top + 0.016, 0.027, "cap"),
      );
      [0.25, 0.49, 0.73].forEach((slot) => {
        const y = lerp(0.084, top, slot);
        details.push(
          {
            a: point(rackX - 0.043, y, z + 0.117),
            b: point(rackX + 0.043, y, z + 0.117),
            ink: "etched", thickness: 1.15,
          },
          {
            a: point(rackX + 0.006, y, z + 0.12),
            b: point(rackX + 0.04, y, z + 0.12),
            ink: i % 2 ? "cyan" : "violet", thickness: 1.5, node: id,
          },
        );
      });
    });
  });
  const links = curves(nodes, hub);
  const framing = [
    ...octagon(0, 0, half + 0.1, half + 0.1, -0.34, 0.27),
    ...octagon(0, 0, half, half, 0, 0.23),
    ...nodes.map(({ x, z, height }) => point(x, height + 0.24, z)),
    ...links.flatMap((link) => link.points.filter((_, index) => index % 5 === 0)),
  ];
  return { half, base, structures, details, boardTraces, links, framing };
}

function projection(
  width: number, height: number, camera: NetworkCamera, boardHalf: number, framing: Point[],
): Project {
  const cy = Math.cos(camera.yaw);
  const sy = Math.sin(camera.yaw);
  const cp = Math.cos(camera.pitch);
  const sp = Math.sin(camera.pitch);
  function perspective({ x, y, z }: Point) {
    const lateral = cy * x - sy * z;
    const forward = sy * x + cy * z;
    const elevation = cp * y - sp * forward;
    const depth = cp * forward + sp * y;
    const scale = 8.9 / (8.9 - depth);
    return { x: lateral * scale, y: -elevation * scale, depth };
  }
  const bounds = framing.map(perspective);
  const minX = Math.min(...bounds.map((p) => p.x));
  const maxX = Math.max(...bounds.map((p) => p.x));
  const minY = Math.min(...bounds.map((p) => p.y));
  const maxY = Math.max(...bounds.map((p) => p.y));
  const lens = Math.min(
    width / (boardHalf * 3.36), height / (boardHalf * 2.04),
    width * 0.86 / (maxX - minX), height * 0.80 / (maxY - minY),
  );
  const centerX = (minX + maxX) * 0.5;
  const centerY = (minY + maxY) * 0.5;
  return (world) => {
    const p = perspective(world);
    return { x: width * 0.5 + (p.x - centerX) * lens, y: height * 0.54 + (p.y - centerY) * lens, depth: p.depth };
  };
}

function path(ctx: CanvasRenderingContext2D, points: readonly NetworkProjection[], closed = false) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (const p of points.slice(1)) ctx.lineTo(p.x, p.y);
  if (closed) ctx.closePath();
}

function depth(points: readonly NetworkProjection[]) {
  return points.reduce((sum, p) => sum + p.depth, 0) / points.length;
}

function faceTurns(points: readonly NetworkProjection[]) {
  const [a, b, c] = points;
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function addFaces(
  list: { depth: number; paint: () => void }[],
  faces: readonly Face[],
  ctx: CanvasRenderingContext2D,
  project: Project,
  palette: Palette,
) {
  for (const { points, tone, side } of faces) {
    const corners = points.map(project);
    if (faceTurns(corners) >= 0) continue;
    list.push({
      depth: depth(corners),
      paint() {
        path(ctx, corners, true);
        const [top, light, shade] = palette.materials[tone];
        if (tone === "board" && side === 0) {
          const topY = Math.min(...corners.map((p) => p.y));
          const bottomY = Math.max(...corners.map((p) => p.y));
          const enamel = ctx.createLinearGradient(0, topY, 0, bottomY);
          enamel.addColorStop(0, light);
          enamel.addColorStop(0.42, top);
          enamel.addColorStop(1, top);
          ctx.fillStyle = enamel;
        } else {
          ctx.fillStyle = side === 0 ? top : side === 1 ? light : shade;
        }
        ctx.fill();
        ctx.lineWidth = side === 0 ? 0.92 : 0.56;
        ctx.strokeStyle = palette.ink;
        ctx.stroke();
      },
    });
  }
}

function wash(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, start: string, end: string) {
  const mist = ctx.createRadialGradient(x, y, 0, x, y, radius);
  mist.addColorStop(0, start);
  mist.addColorStop(1, end);
  ctx.fillStyle = mist;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number, palette: Palette) {
  ctx.fillStyle = palette.skyEdge;
  ctx.fillRect(0, 0, width, height);
  wash(ctx, width * 0.51, height * 0.47, Math.max(width, height) * 0.63, palette.sky, palette.skyEdge + "00");
  wash(ctx, width * 0.46, height * 0.45, Math.min(width, height) * 0.57, palette.skyHalo, palette.skyHalo.slice(0, 7) + "00");
  ctx.fillStyle = palette.grid;
  for (let y = 16; y < height; y += 15) {
    for (let x = 15; x < width; x += 15) ctx.fillRect(x, y, 1, 1);
  }
}

function drawGround(
  ctx: CanvasRenderingContext2D,
  scene: ReturnType<typeof setupScene>,
  project: Project,
  palette: Palette,
  width: number,
  height: number,
) {
  const center = project(point(0, -0.37, 0));
  ctx.save();
  ctx.translate(center.x, center.y + height * 0.095);
  ctx.scale(1, 0.42);
  wash(ctx, 0, 0, Math.min(width * 0.46, height * 0.72), palette.occlusion, palette.occlusion.slice(0, 7) + "00");
  ctx.restore();

  const faces: { depth: number; paint: () => void }[] = [];
  addFaces(faces, scene.base, ctx, project, palette);
  faces.sort((a, b) => a.depth - b.depth).forEach(({ paint }) => paint());

  const extent = scene.half - 0.17;
  ctx.fillStyle = palette.grid;
  for (let z = -extent; z <= extent; z += 0.26) {
    for (let x = -extent; x <= extent; x += 0.26) {
      const p = project(point(x, floorY, z));
      ctx.fillRect(p.x, p.y, 1.2, 1.2);
    }
  }
  ctx.strokeStyle = palette.etched;
  ctx.lineWidth = 0.7;
  path(ctx, octagon(0, 0, scene.half - 0.065, scene.half - 0.065, floorY, 0.22).map(project), true);
  ctx.stroke();
  ctx.strokeStyle = palette.traces;
  for (const trace of scene.boardTraces) {
    path(ctx, trace.map(project));
    ctx.stroke();
  }
}

export function createNetworkRenderer(canvas: HTMLCanvasElement, nodes: readonly NetworkSceneNode[]) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const hub = nodes[0];
  if (!ctx || !hub) return null;
  const scene = setupScene(nodes, hub);
  let width = 0;
  let height = 0;
  let ratio = 1;

  function resize(w: number, h: number) {
    if (!(w > 0 && h > 0)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1_400_000 / (w * h)));
    if (w === width && h === height && ratio === dpr) return;
    width = w;
    height = h;
    ratio = dpr;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw({ camera, selected, time, light }: Frame): Record<string, NetworkProjection> {
    if (!width || !height) return {};
    const context = ctx!;
    const palette = palettes[light ? "glass" : "midnight"];
    const project = projection(width, height, camera, scene.half, scene.framing);
    drawBackdrop(context, width, height, palette);
    drawGround(context, scene, project, palette, width, height);

    const selection = nodes.find((node) => node.id === selected) ?? hub;
    const halo = project(point(selection.x, floorY, selection.z));
    const radius = Math.min(width, height) * 0.143;
    wash(context, halo.x, halo.y, radius, palette.cyan + "54", palette.cyan + "00");

    const objects: { depth: number; paint: () => void }[] = [];
    addFaces(objects, scene.structures, context, project, palette);
    for (const { a, b, ink, thickness, node } of scene.details) {
      const segment = [project(a), project(b)];
      objects.push({
        depth: depth(segment) + 0.04,
        paint() {
          path(context, segment);
          context.lineWidth = thickness;
          context.strokeStyle = node === selected ? palette.highlight : palette[ink];
          context.stroke();
        },
      });
    }

    scene.links.forEach((link, index) => {
      const active = selected === hub.id || selected === link.node;
      const route = link.points.map(project);
      const hue = palette[link.hue];
      for (let i = 1; i < route.length; i++) {
        const segment = [route[i - 1], route[i]];
        objects.push({
          depth: depth(segment),
          paint() {
            path(context, segment);
            context.lineCap = "round";
            context.lineWidth = active ? 5.8 : 2.9;
            context.strokeStyle = hue + (active ? "28" : "13");
            context.stroke();
            context.lineWidth = active ? 1.58 : 0.84;
            context.strokeStyle = active ? hue : hue + "78";
            context.stroke();
          },
        });
      }
      const progress = ((time * (0.42 + index * 0.055) + index * 0.24 + 0.22) % 1) * (route.length - 1);
      const segment = Math.floor(progress);
      const a = route[segment];
      const b = route[segment + 1];
      const t = progress - segment;
      const x = lerp(a.x, b.x, t);
      const y = lerp(a.y, b.y, t);
      objects.push({
        depth: lerp(a.depth, b.depth, t),
        paint() {
          wash(context, x, y, active ? 10 : 4, hue + "9a", hue + "00");
          context.beginPath();
          context.arc(x, y, active ? 2.35 : 1.15, 0, Math.PI * 2);
          context.fillStyle = active ? palette.highlight : hue;
          context.fill();
        },
      });
    });
    objects.sort((a, b) => a.depth - b.depth).forEach(({ paint }) => paint());

    return Object.fromEntries(nodes.map(({ id, x, z, height }) => [id, project(point(x, height + 0.2, z))]));
  }

  return { resize, draw };
}
