type Vector = [number, number, number];
type Surface = (u: number, v: number) => Vector;

const tau = Math.PI * 2;
const add = (a: Vector, b: Vector): Vector => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
const subtract = (a: Vector, b: Vector): Vector => [
  a[0] - b[0],
  a[1] - b[1],
  a[2] - b[2],
];
const scale = (a: Vector, k: number): Vector => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (a: Vector): Vector => scale(a, 1 / (Math.hypot(...a) || 1));

function rotate([x, y, z]: Vector, pitch: number, yaw: number): Vector {
  const a = Math.cos(pitch),
    b = Math.sin(pitch);
  const c = Math.cos(yaw),
    d = Math.sin(yaw);
  return [
    x * c + (y * b + z * a) * d,
    y * a - z * b,
    -x * d + (y * b + z * a) * c,
  ];
}

function mesh(
  parts: { surface: Surface; rows: number; columns: number; finish: number }[],
) {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (const { surface, rows, columns, finish } of parts) {
    const start = vertices.length / 7;
    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const u = (row * tau) / rows,
          v = (column * tau) / columns;
        const du = subtract(surface(u + 0.001, v), surface(u - 0.001, v));
        const dv = subtract(surface(u, v + 0.001), surface(u, v - 0.001));
        vertices.push(...surface(u, v), ...unit(cross(du, dv)), finish);
        if (row < rows && column < columns) {
          const i = start + row * (columns + 1) + column;
          const next = i + columns + 1;
          indices.push(i, next, i + 1, i + 1, next, next + 1);
        }
      }
    }
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
  };
}

function knot(u: number): Vector {
  const major = 1.02 + 0.36 * Math.cos(3 * u);
  return [
    major * Math.cos(2 * u),
    major * Math.sin(2 * u),
    0.48 * Math.sin(3 * u),
  ];
}

const ribbon: Surface = (u, v) => {
  const center = knot(u);
  const tangent = unit(subtract(knot(u + 0.001), knot(u - 0.001)));
  const normal = unit(cross(tangent, [0, 0, 1]));
  const binormal = cross(tangent, normal);
  const twist = u * 2 + Math.sin(u * 3) * 0.32;
  const wide = add(
    scale(normal, Math.cos(twist)),
    scale(binormal, Math.sin(twist)),
  );
  const thin = add(
    scale(normal, -Math.sin(twist)),
    scale(binormal, Math.cos(twist)),
  );
  // The superellipse gives the ribbon two polished faces and a beveled edge.
  const bevel = (x: number) => Math.sign(x) * Math.pow(Math.abs(x), 0.66);
  return add(
    center,
    add(
      scale(wide, 0.31 * bevel(Math.cos(v))),
      scale(thin, 0.085 * bevel(Math.sin(v))),
    ),
  );
};

const orbitPitch = 0.31;
const sphere =
  (center: Vector, radius: number, flattening = 1): Surface =>
  (u, v) => {
    const latitude = (v / tau - 0.5) * (Math.PI - 0.0004);
    const ring = Math.cos(latitude) * radius;
    return add(
      center,
      rotate(
        [
          ring * Math.cos(u),
          Math.sin(latitude) * radius * flattening,
          ring * Math.sin(u),
        ],
        orbitPitch,
        0,
      ),
    );
  };

const ring =
  (radius: number, width: number): Surface =>
  (u, v) => {
    const r = radius + width * Math.cos(v);
    return rotate(
      [r * Math.cos(u), 0.014 * Math.sin(v), r * Math.sin(u)],
      orbitPitch,
      0,
    );
  };

function crystal(
  center: Vector,
  width: number,
  height: number,
  turn: number,
  finish: number,
) {
  const rings: [number, number, number][] = [
    [0, -1, 0],
    [0.51, -0.56, 0.5],
    [0.99, -0.1, 0],
    [1, -0.03, 0],
    [0.83, 0.23, 0.5],
    [0.56, 0.49, 0],
    [0, 0.49, 0],
  ];
  const vertices: number[] = [];
  const sides = 10;
  const point = (ringIndex: number, edge: number): Vector => {
    const [r, y, offset] = rings[ringIndex];
    const angle = ((edge + offset) * tau) / sides + turn;
    return add(center, [
      Math.cos(angle) * r * width,
      y * height,
      Math.sin(angle) * r * width,
    ]);
  };
  function face(a: Vector, b: Vector, c: Vector, tint: number) {
    const normal = unit(cross(subtract(b, a), subtract(c, a)));
    vertices.push(
      ...a,
      ...normal,
      tint,
      ...b,
      ...normal,
      tint,
      ...c,
      ...normal,
      tint,
    );
  }
  for (let row = 0; row < rings.length - 1; row++) {
    for (let edge = 0; edge < sides; edge++) {
      const a = point(row, edge),
        b = point(row + 1, edge);
      const c = point(row, edge + 1),
        d = point(row + 1, edge + 1);
      const reflection = row === 5 ? finish : finish + (edge % 3) * 0.105;
      if (row !== 0) face(a, b, c, reflection);
      if (row !== rings.length - 2) face(c, b, d, reflection + 0.13);
    }
  }
  return vertices;
}

const facets = (...solids: number[][]) => {
  const vertices = new Float32Array(solids.flat());
  return {
    vertices,
    indices: new Uint16Array(
      Array.from({ length: vertices.length / 7 }, (_, i) => i),
    ),
  };
};

export function studioMeshes() {
  return [
    mesh([{ surface: ribbon, rows: 200, columns: 26, finish: 0 }]),
    mesh([
      {
        surface: sphere([0, 0, 0], 0.76, 0.93),
        rows: 96,
        columns: 46,
        finish: 0,
      },
      {
        surface: ring(1.045, 0.15),
        rows: 150,
        columns: 16,
        finish: 0.46,
      },
      {
        surface: ring(1.36, 0.125),
        rows: 150,
        columns: 16,
        finish: 0.64,
      },
      {
        surface: sphere([1.1, 0.75, -0.45], 0.15),
        rows: 45,
        columns: 26,
        finish: 0.95,
      },
    ]),
    facets(
      crystal([0, 0.21, 0], 1.1, 1.19, 0.16, 0.23),
      crystal([-1.03, -0.56, -0.24], 0.3, 0.38, 0.68, 0.43),
      crystal([1.19, 0.53, -0.25], 0.24, 0.3, 1.2, 0.61),
    ),
  ];
}
