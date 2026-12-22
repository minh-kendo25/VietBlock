import { useEffect, useRef } from "react";

type Brush = CanvasRenderingContext2D;
const { sin, cos, PI, pow } = Math;
const circle = 2 * PI;
function glow(c: Brush, x: number, y: number, r: number, col: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, col.slice(0, 7) + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function range(
  c: Brush,
  w: number,
  h: number,
  t: number,
  mx: number,
  my: number,
) {
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#a6c7c5");
  sky.addColorStop(0.45, "#f9dabb");
  sky.addColorStop(1, "#fff1b4");
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  const sun = w * (0.71 + mx * 0.025);
  glow(c, sun, h * 0.36, h * 0.5, "#ffe5a8eb");
  c.fillStyle = "#fff8da";
  c.beginPath();
  c.arc(sun, h * 0.365, h * 0.105, 0, circle);
  c.fill();
  const layers = [
    "#d5b49a",
    "#acaaa0",
    "#75918b",
    "#497775",
    "#276164",
    "#13434b",
    "#092f36",
  ];
  layers.forEach((color, k) => {
    const drift = (mx * 20 + sin(t * 0.21) * 5) * (k + 1);
    const height = (u: number) =>
      h *
      ((w < h ? 0.53 : 0.42) +
        k * (w < h ? 0.068 : 0.087) +
        0.06 * sin(u * 7 + k * 4) +
        0.033 * sin(18 * u + k * 1.2) +
        0.016 * sin(45 * u + k) +
        0.004 * sin(u * 375) +
        my * k * 0.009);
    c.beginPath();
    c.moveTo(-1, h);
    for (let x = -1; x <= w + 4; x += 2) c.lineTo(x, height((x + drift) / w));
    c.lineTo(w + 2, h);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    if (k >= 4) {
      for (let j = 0; j < 280; j++) {
        const x = (j * w) / 250 - drift - w * 0.06,
          y = height(j / 250 - 0.06) + 4;
        const size = h * (0.007 + 0.016 * (1 + sin(j * 234))) * (k - 3);
        c.beginPath();
        c.moveTo(x, y - size);
        for (const side of [-1, 1]) {
          for (let q = 1; q <= 5; q++) {
            const yy = y - size + (size * q) / 5;
            c.lineTo(x + side * size * 0.039 * q, yy);
            c.lineTo(x + side * size * 0.016 * q, yy - 0.035 * size);
          }
          c.lineTo(x, y);
          c.lineTo(x, y - size);
        }
        c.fill();
      }
    } else {
      c.save();
      c.scale(1, 0.18);
      glow(
        c,
        w * (0.48 + 0.29 * cos(t * 0.22 + k)),
        (h * (0.51 + k * 0.08)) / 0.18,
        w * 0.48,
        "#ffe2b885",
      );
      c.restore();
    }
  });
  c.strokeStyle = "#133f48";
  c.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    const u = ((t * 0.023 + i * 0.027) % 1.25) - 0.12;
    const x = w * (1 - u),
      y =
        h *
        ((w < h ? 0.43 : 0.16) +
          0.045 * sin(i * 18) +
          0.05 * sin(8 * u + t * 0.2));
    const d = h * (0.008 + i * 0.0016),
      wing = d * (0.44 + 0.29 * sin(4 * t + i));
    c.beginPath();
    c.moveTo(x - d, y - wing);
    c.quadraticCurveTo(x - d * 0.4, y - wing, x, y);
    c.quadraticCurveTo(x + d * 0.4, y - wing, x + d, y - wing);
    c.stroke();
  }
}

// Project an undulating torus of filaments through a perspective camera.
function wave(
  c: Brush,
  w: number,
  h: number,
  t: number,
  mx: number,
  my: number,
  small: boolean,
  editing: boolean,
) {
  c.fillStyle = "#0b0915";
  c.fillRect(0, 0, w, h);
  const portrait = w < h;
  const r = portrait ? w * 0.248 : Math.min(h * 0.36, w * 0.23),
    cx = w * (portrait ? 0.5 : 0.735) + mx * r * 0.35,
    cy = h * (portrait ? 0.735 : 0.49) + my * r * 0.3;
  glow(c, cx, cy, r * 2.2, "#6321b584");
  glow(c, cx - r * 0.7, cy + r * 0.42, r * 1.3, "#e831902d");
  c.globalCompositeOperation = "lighter";
  const n = small ? 56 : editing ? 76 : 108,
    turns = small ? 108 : editing ? 124 : 200;
  const angle = 0.55 + 0.3 * cos(t * 0.46) + my;
  const rot = t * 0.16 + mx * 0.45;
  const ca = cos(angle),
    sa = sin(angle),
    cr = cos(rot),
    sr = sin(rot);
  c.lineWidth = small ? 1.55 : editing ? 1.45 : 1.2;
  for (let j = 0; j < n; j++) {
    const q = (j / n) * circle;
    const hue = 270 + 90 * sin(q + t * 0.35);
    c.strokeStyle = j % 7 === 0 ? "#d5ff7890" : "hsla(" + hue + ",92%,66%,.42)";
    c.beginPath();
    for (let i = 0; i <= turns; i++) {
      const a = (i / turns) * circle;
      const twist = q + 3 * a + t * 0.55;
      const rad = r * (1 + 0.31 * cos(twist) + 0.13 * sin(3 * a + t * 0.68));
      const x = rad * cos(a),
        y = rad * sin(a),
        z = r * (0.38 * sin(twist) + 0.55 * cos(3 * a + t * 0.78 + mx));
      const v = y * ca - z * sa,
        depth = (y * sa + z * ca) / r;
      const scale = 3.7 / (4.1 - depth);
      c.lineTo(cx + scale * (x * cr - v * sr), cy + scale * (x * sr + v * cr));
    }
    c.stroke();
  }
  c.globalCompositeOperation = "source-over";
}

// Paint in the cover's logical coordinates, with a smaller budget on narrow screens.
// Static thumbnails use still.svg and never create these timelines.
// Stable samples shared by all frames. Avoid recalculating the same trig hundreds of times per frame.
const samples = Array.from({ length: 256 }, (_, k) => {
  const n = Math.sin(k * 73.142 + 1.705) * 4137.97;
  return n - Math.floor(n);
});
const rand = (k: number) => samples[k % samples.length];
function atmosphere(
  c: Brush,
  w: number,
  h: number,
  t: number,
  mx: number,
  my: number,
  id: string,
) {
  const compact = w < h;
  const x0 = w * ((compact ? 0.5 : 0.725) + mx * 0.08),
    y0 = h * ((compact ? 0.72 : 0.5) + my * 0.08);
  const n = compact ? 48 : 100;
  if (id === "duong-sat" || id === "giay") {
    // Project streaks away from the horizon. Depth controls both length and intensity.
    const train = id === "duong-sat";
    c.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const a = rand(i) * circle;
      const z = (t * (0.34 + rand(i + 71) * 0.45) + rand(i + 13)) % 1;
      const radius = (0.09 + 0.72 * z * z) * Math.max(w, h);
      const x = train ? x0 + cos(a) * radius : w * (1.22 - 1.55 * z);
      const y = train
        ? y0 + sin(a) * radius * 0.59
        : h * rand(i) - 0.14 * (x - x0);
      const length = (train ? 0.1 : 0.22) * z * radius;
      const dx = train ? cos(a) * length : -length;
      const dy = train ? sin(a) * length * 0.59 : length * 0.14;
      c.globalAlpha = sin(PI * z) * (x < w * 0.51 ? 0.1 : 0.52);
      c.lineWidth = 0.8 + z * z * 3.5;
      c.strokeStyle = i % 4 === 1 ? "#fffdd8" : train ? "#af4b1e" : "#ee5839";
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + dx, y + dy);
      c.stroke();
    }
    return true;
  }
  if (
    ["rap", "san-thuong", "film", "lien-hoan", "may-anh", "khung"].includes(id)
  ) {
    // Light cones and motes in a projector beam. A separate exposure for each shutter.
    const light = id === "lien-hoan" ? "#f35416" : "#ffdda1";
    const shutter = id === "khung" || id === "may-anh";
    const phase = t % (shutter ? 4.3 : 3.4);
    if (id === "rap" || shutter)
      glow(
        c,
        x0,
        y0,
        h * 0.88,
        light +
          (Math.abs(phase - (shutter ? 2.15 : 0.86)) < 0.11 ? "5a" : "20"),
      );
    const beams = shutter ? 1 : 3;
    for (let j = 0; j < beams; j++) {
      const x = w * (0.19 + j * 0.38 + mx * 0.08),
        y = h * 1.18;
      const target = x0 + w * 0.29 * sin(t * 0.57 + j * 1.7);
      const g = c.createLinearGradient(x, y, target, 0);
      g.addColorStop(0, light + "46");
      g.addColorStop(0.79, light + "09");
      g.addColorStop(1, light + "00");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(target - w * 0.13, 0);
      c.lineTo(target + w * 0.13, 0);
      c.fill();
    }
    c.fillStyle = light;
    for (let i = 0; i < n; i++) {
      const x = rand(i) * w + 14 * sin(i + t * 0.43),
        y = h * (1 - ((rand(i + 5) + t * (0.019 + 0.021 * rand(i + 8))) % 1));
      c.globalAlpha =
        (0.35 + 0.32 * sin(t * 2 + i)) * (x < w * 0.45 ? 0.27 : 1);
      c.beginPath();
      c.arc(x, y, 0.7 + rand(i + 4) * 2, 0, circle);
      c.fill();
    }
    return true;
  }
  if (
    id === "luong-mua" ||
    id === "bien" ||
    id === "nghi" ||
    id === "khoi" ||
    id === "dot"
  ) {
    const rain = id === "luong-mua";
    const horizon = h * (compact ? 0.88 : 0.76);
    if (rain) {
      c.strokeStyle = "#b6fff3";
      c.lineWidth = 1.5;
      const slant = 0.18 + 0.27 * mx + 0.07 * sin(t);
      for (let i = 0; i < n; i++) {
        const f = (t * (0.63 + rand(i) * 0.58) + rand(i + 57)) % 1;
        const floor = horizon + h * 0.23 * rand(i + 68);
        const x = rand(i + 47) * w,
          y = (floor * f) / 0.86;
        c.globalAlpha = (x < w * 0.44 ? 0.14 : 0.44) * rand(i + 4);
        c.beginPath();
        if (f < 0.86) {
          const d = 10 + 28 * rand(i + 84);
          c.moveTo(x + slant * (floor - y), y);
          c.lineTo(x + slant * (floor - y + d), y - d);
        } else {
          const r = (f - 0.86) * 152;
          c.globalAlpha *= 1 - (f - 0.86) / 0.14;
          c.ellipse(x, floor, r, r * 0.28, 0, 0, circle);
        }
        c.stroke();
      }
      return true;
    }
    for (let k = 0; k < 17; k++) {
      const depth = k / 16;
      c.beginPath();
      for (let i = 0; i <= 96; i++) {
        const u = i / 96;
        const y =
          horizon +
          (h - horizon) * depth +
          0.017 * h * sin(8 * u + 2 * depth - t) +
          h * 0.008 * sin(18 * u - t * 1.9 - depth * 2) +
          my * 14;
        c.lineTo(w * u, y);
      }
      c.strokeStyle =
        id === "nghi" || id === "khoi" ? "#075d7040" : "#99fff03d";
      c.lineWidth = 0.7 + depth;
      c.stroke();
    }
    return true;
  }
  if (
    [
      "tram-khong-gian",
      "hanh-tinh",
      "trang",
      "vu-tru",
      "sao",
      "di-bo",
    ].includes(id)
  ) {
    const launch = id === "tram-khong-gian";
    c.globalCompositeOperation = "lighter";
    if (id !== "di-bo")
      glow(c, x0, y0, h * 0.61, id === "trang" ? "#7295ed55" : "#435fbe4a");
    for (let i = 0; i < n * 2; i++) {
      const depth = rand(i);
      const v = (rand(i + 40) + t * depth * (launch ? 0.43 : 0.005)) % 1;
      const x = launch
        ? ((rand(i + 11) + 1 - v * 0.32) % 1) * w
        : w * rand(i + 11) + mx * depth * 64;
      const y = v * h + my * depth * 48;
      c.globalAlpha = (0.65 + 0.32 * sin(t * 1.9 + i)) * depth;
      c.fillStyle = "#ffeabd";
      if (launch) {
        c.strokeStyle = "#9bcbff";
        c.lineWidth = depth * 1.8;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - w * 0.018 * depth, y + h * 0.056 * depth);
        c.stroke();
      } else c.fillRect(x, y, 1 + 2 * depth, 1 + 2 * depth);
    }
    if (launch) {
      glow(
        c,
        x0 - h * 0.14,
        y0 + h * 0.23,
        h * (0.31 + 0.02 * sin(t * 12)),
        "#f8662587",
      );
    } else
      for (let k = 0; k < 3; k++) {
        const q = (t * 0.195 + 0.333 * k) % 1;
        if (q > 0.24) continue;
        const v = q / 0.24;
        const x = w * (1.04 - 0.53 * v - 0.18 * k),
          y = h * (0.03 + 0.43 * v + 0.06 * k);
        c.globalAlpha = sin(v * PI);
        const g = c.createLinearGradient(x, y, x + 124, y - 64);
        g.addColorStop(0, "#fff8de");
        g.addColorStop(1, "#92aaff00");
        c.strokeStyle = g;
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 124, y - 64);
        c.stroke();
        glow(c, x, y, 14, "#9acdffa8");
      }
    return true;
  }
  if (
    [
      "am-thanh",
      "tan",
      "echo",
      "luu-luong",
      "truyen-thong",
      "hieu-suat",
      "du-lieu-ban",
    ].includes(id)
  ) {
    const audio = ["am-thanh", "tan", "echo"].includes(id);
    for (let j = 0; j < 18; j++) {
      c.beginPath();
      for (let i = 0; i <= 126; i++) {
        const u = i / 126;
        const band = audio
          ? sin(13 * u - 2 * t + j * 0.19) * cos(u * 8 + t * 0.61) +
            0.28 * sin(u * 32 - t * 2.4)
          : sin(7 * u + t * 0.55 + j * 0.08) + 0.42 * sin(19 * u - t);
        const envelope =
          0.024 + 0.13 * Math.exp(-(((u - 0.65 - mx * 0.4) * 3) ** 2));
        c.lineTo(
          u * w,
          h *
            ((audio ? 0.62 : 0.89 - 0.38 * u) +
              my * 0.12 +
              j * 0.006 +
              band * envelope),
        );
      }
      c.strokeStyle =
        id === "am-thanh" ? "#a3322936" : j % 4 ? "#61dacc45" : "#ffb87d69";
      c.lineWidth = 1.6;
      c.stroke();
    }
    return true;
  }
  if (["dam-may", "mach", "ban-phat-hanh"].includes(id)) {
    for (let i = 0; i < 16; i++) {
      const y = (h * (i + 0.5)) / 16,
        turn = w * (0.41 + 0.3 * rand(i)) + mx * 48;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(turn, y);
      c.lineTo(turn + 75, y - 75);
      c.lineTo(w, y - 75);
      c.lineWidth = 1.4;
      c.strokeStyle = "#72dbf118";
      c.stroke();
      c.setLineDash([62, 62 + w]);
      c.lineDashOffset = -((t * (135 + rand(i) * 135) + i * 190) % (124 + w));
      c.strokeStyle = i % 3 ? "#67e9f39c" : "#ffca769c";
      c.stroke();
      c.setLineDash([]);
    }
    return true;
  }
  if (["pho", "tra", "phin", "banh"].includes(id)) {
    for (let j = 0; j < 9; j++) {
      c.beginPath();
      for (let i = 0; i <= 50; i++) {
        const u = i / 50;
        c.lineTo(
          x0 +
            h *
              (0.18 * cos(j * 23) +
                0.07 * sin(8 * u - 2 * t + j * 0.3) +
                u * 0.14 * mx),
          y0 - h * 0.58 * u,
        );
      }
      const g = c.createLinearGradient(x0, y0, x0, y0 - h * 0.58);
      g.addColorStop(0, "#fff2be00");
      g.addColorStop(0.61, "#fffbdc38");
      g.addColorStop(1, "#ffead100");
      c.strokeStyle = g;
      c.lineWidth = 8 + 10 * rand(j);
      c.stroke();
    }
    return true;
  }
  return false;
}

function field(
  c: Brush,
  w: number,
  h: number,
  t: number,
  mx: number,
  my: number,
  id: string,
  small: boolean,
) {
  const night = [
    "echo",
    "vu-tru",
    "film",
    "nhua",
    "sao",
    "lac",
    "khung",
    "relay",
    "signal",
    "dang",
    "tan",
    "phin",
  ].includes(id);
  const count = small ? 52 : 180;
  if (id === "sao") {
    glow(c, w * 0.75, h * 0.56, h * 0.82, "#7351f999");
    glow(c, w * (0.58 + mx * 0.14), h * 0.45, h * 0.48, "#f0599c69");
  }
  if (id === "relay") {
    c.strokeStyle = "#43ffe354";
    c.lineWidth = 1;
    for (let j = 0; j < 26; j++) {
      c.beginPath();
      for (let i = 0; i <= 125; i++) {
        const u = i / 125;
        const y =
          h *
          (0.76 +
            j * 0.01 +
            0.14 * sin(u * 8 + t * 0.6 + j * 0.11) +
            0.04 * sin(u * 16 - t) +
            0.08 * my);
        c.lineTo(w * u, y);
      }
      c.stroke();
    }
  }
  if (id === "net" || id === "du-lieu") {
    for (let j = 0; j < 11; j++) {
      c.strokeStyle = id === "net" ? "#6d30c244" : "#194ed13c";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(w * 0.1, h);
      c.bezierCurveTo(
        w * 0.4,
        h * (0.73 + 0.12 * sin(t + j * 0.2)),
        w * (0.42 + mx * 0.1),
        h * (0.73 + j * 0.05),
        w,
        h * (0.12 + j * 0.04),
      );
      c.stroke();
    }
  }
  for (let i = 0; i < count; i++) {
    const v = (i * 0.61803398875) % 1;
    let x = (w * v + t * ((i % 4) + 2)) % w,
      y = h * (0.5 + 0.5 * sin(i * 203.2 + t * 0.07));
    const pulse = 0.55 + 0.45 * sin(t * 1.35 + i * 6.4);
    let size = 1.1 + pulse * (i % 6 === 0 ? 2.5 : 1);
    c.fillStyle = night ? "#fbefd7" : "#92402d";
    if (id === "dang") {
      if (i > 112) break;
      y =
        h -
        (((i * 0.4271 + 0.23 * sin(i * 7.51)) * h + t * (9 + (i % 21))) % h);
      x += 18 * sin(t * 0.45 + i * 2.2);
      if (x < w * 0.48) size *= 0.46;
      glow(c, x, y, size * 4, "#ff982644");
      c.fillStyle = "#ffcf75";
    }
    if (id === "la" || id === "nep") {
      if (i > 23) break;
      x = v * w + sin(t + i) * 25;
      y = ((t * (17 + (i % 11)) + h * v * 7) % (h + 55)) - 28;
      c.save();
      c.translate(x, y);
      c.rotate(i + t * 0.44);
      c.fillStyle = id === "nep" ? "#cc492d42" : "#43762372";
      c.beginPath();
      c.ellipse(0, 0, 4 + 3 * cos(i + t), 12, 0, 0, circle);
      c.fill();
      c.restore();
      continue;
    }
    if (id === "bep") {
      if (i > 32) break;
      const a = (t * 0.2 + v) % 1;
      glow(
        c,
        w * (0.245 + 0.108 * sin(i * 21) + 0.028 * cos(t + i)),
        h * (0.52 - 0.5 * a),
        h * (0.045 + 0.088 * a),
        "#fff2c514",
      );
      continue;
    }
    if (!night && i > 42) break;
    const dx = x - w * (mx + 0.5),
      dy = y - h * (my + 0.5),
      intensity = Math.exp(-(dx * dx + dy * dy) / (h * h * 0.02));
    x += intensity * dx * (0.4 + cos(i));
    y += intensity * dy * 0.8;
    c.globalAlpha = night ? pulse * 0.85 : 0.13;
    c.fillRect(x, y, size, size);
    if (night && i % 8 === 0) glow(c, x, y, 10, "#ffd1b5aa");
    c.globalAlpha = 1;
  }
}
export function Effects({ id, small }: { id: string; small: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      root = canvas.parentElement!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx;
    let width = 0,
      height = 0,
      frame = 0,
      visible = false,
      last = -100,
      elapsed = 0;
    let tx = 0,
      ty = 0,
      mx = 0,
      my = 0,
      hover = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    // A still frame keeps the lettering stable while editing. Live preview and
    // exported pages run the original timeline.
    const editor = canvas.closest<HTMLElement>(".ink-view");
    const still = () => reduce.matches || editor?.dataset.live === "false";
    function paint() {
      if (!width || !height) return;
      const w = (width / height) * 700,
        h = 700;
      c.setTransform(height / 700, 0, 0, height / 700, 0, 0);
      c.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.085;
      my += (ty - my) * 0.085;
      if (id === "may") range(c, w, h, elapsed, mx, my);
      else {
        if (id === "signal")
          wave(
            c,
            w,
            h,
            elapsed,
            mx,
            my,
            small,
            editor?.dataset.live === "false",
          );
        c.save();
        if (!atmosphere(c, w, h, elapsed, mx, my, id))
          field(c, w, h, elapsed, mx, my, id, small);
        c.restore();
      }
      if (Math.abs(mx) + Math.abs(my) > 0.001) {
        for (const [name, value] of [
          ["--px", mx],
          ["--py", my],
        ] as const) {
          const next = value.toFixed(3);
          if (root.style.getPropertyValue(name) !== next)
            root.style.setProperty(name, next);
        }
      } else if (root.style.getPropertyValue("--px")) {
        root.style.removeProperty("--px");
        root.style.removeProperty("--py");
      }
    }
    function step(now: number) {
      if (now - last >= (small && !hover ? 80 : 30)) {
        elapsed += Math.min(120, now - last) / 1000;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(step);
    }
    function restart() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (still()) {
        hover = false;
        mx = my = tx = ty = 0;
      }
      paint();
      if (!still() && (!small || hover)) frame = requestAnimationFrame(step);
    }
    function fit() {
      const scale = Math.min(
        small ? 1.35 : 1.75,
        devicePixelRatio || 1,
        (editor && still() ? 1200 : 1900) / Math.max(1, canvas.clientWidth),
      );
      const w = Math.round(canvas.clientWidth * scale),
        h = Math.round(canvas.clientHeight * scale);
      if (w !== width || h !== height) {
        width = canvas.width = w;
        height = canvas.height = h;
      }
      restart();
    }
    const resize = new ResizeObserver(fit);
    const mode = editor ? new MutationObserver(fit) : null;
    if (editor) mode?.observe(editor, { attributeFilter: ["data-live"] });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      restart();
    });
    observer.observe(root);
    function move(e: PointerEvent) {
      if (still()) return;
      const b = root.getBoundingClientRect();
      const entering = !hover;
      hover = true;
      tx = (e.clientX - b.left) / b.width - 0.5;
      ty = (e.clientY - b.top) / b.height - 0.5;
      if (entering && small) restart();
    }
    function leave() {
      tx = ty = 0;
      hover = false;
      if (small) {
        mx = my = 0;
        restart();
      }
    }
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    reduce.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      mode?.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      reduce.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [id, small]);
  return <canvas className="cover-fx" ref={ref} aria-hidden="true" />;
}
