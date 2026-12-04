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

const ring =
  (radius: number, thickness: number, pitch: number, yaw: number): Surface =>
  (u, v) => {
    const r = radius + thickness * Math.cos(v);
    return rotate(
      [r * Math.cos(u), r * Math.sin(u), thickness * Math.sin(v) * 0.75],
      pitch,
      yaw,
    );
  };

function crystal(
  center: Vector,
  width: number,
  height: number,
  turn: number,
  finish: number,
) {
  const rings: [number, number][] = [
    [0, -1],
    [0.68, -0.66],
    [1, -0.17],
    [0.81, 0.58],
    [0, 1],
  ];
  const vertices: number[] = [];
  const sides = 6;
  const point = (ringIndex: number, edge: number): Vector => {
    const [r, y] = rings[ringIndex];
    const angle = (edge * tau) / sides + turn;
    return add(center, [
      Math.cos(angle) * r * width,
      y * height,
      Math.sin(angle) * r * width,
    ]);
  };
  function face(a: Vector, b: Vector, c: Vector) {
    const normal = unit(cross(subtract(b, a), subtract(c, a)));
    vertices.push(
      ...a,
      ...normal,
      finish,
      ...b,
      ...normal,
      finish,
      ...c,
      ...normal,
      finish,
    );
  }
  for (let row = 0; row < rings.length - 1; row++) {
    for (let edge = 0; edge < sides; edge++) {
      const a = point(row, edge),
        b = point(row + 1, edge);
      const c = point(row, edge + 1),
        d = point(row + 1, edge + 1);
      if (row !== 0) face(a, b, c);
      if (row !== rings.length - 2) face(c, b, d);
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
        surface: ring(1.28, 0.1, 0.74, 0.12),
        rows: 105,
        columns: 14,
        finish: 0.36,
      },
      {
        surface: ring(1.11, 0.115, -0.67, 0.63),
        rows: 105,
        columns: 14,
        finish: 0.69,
      },
      {
        surface: ring(0.93, 0.13, 0.17, -0.8),
        rows: 105,
        columns: 14,
        finish: 0.9,
      },
    ]),
    facets(
      crystal([0, 0, 0], 0.89, 1.37, 0.16, 0.28),
      crystal([-1.04, -0.46, 0.15], 0.28, 0.51, 0.68, 0.77),
      crystal([0.96, 0.47, -0.1], 0.25, 0.47, 1.2, 0.86),
      crystal([0.85, -0.69, 0.38], 0.17, 0.3, 0.46, 0.51),
    ),
  ];
}
