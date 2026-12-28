// Work in logical coordinates. Preserve the pointer offset even when side panels change.
function nearest(values, targets, tolerance) {
  let win = null;
  for (let t of targets)
    for (let v of values)
      if (Math.abs(t - v) < tolerance) {
        tolerance = Math.abs(t - v);
        win = { delta: t - v, at: t };
      }
  return win;
}
function points(r, axis, dim) {
  return [r[axis], r[axis] + r[dim] / 2, r[axis] + r[dim]];
}
function alignBox(r, x, m, disable) {
  const guide = $("#guides"),
    top = m.l.heights.slice(0, x.zone).reduce((a, b) => a + b, 0);
  for (let [a, dim] of [
    ["x", "w"],
    ["y", "h"],
  ]) {
    let line = $("#straight-" + a);
    if (!line) {
      line = document.createElement("div");
      line.id = "straight-" + a;
      line.className = "snapline";
      guide.append(line);
    }
    const span = a === "x" ? m.l.width : m.l.heights[x.zone];
    const targets = [0, span / 2, span];
    for (let y of p.items)
      if (y.zone === x.zone && y !== x && !y.backdrop && !(bp===2?y.desktopOnly:y.mobileOnly))
        targets.push(...points(m.l.boxes[y.id], a, dim));
    guide.querySelector('[data-ruler="'+a+'"]')?.remove();
    const tol=Math.min(12,5/m.scale);
    const match=!disable&&equalSpaceSnap(r,x,m,a,dim,tol);
    const win = !disable && nearest(points(r,a,dim),targets,tol);
    if(match&&(!win||Math.abs(match.delta)<=Math.abs(win.delta))){
      r[a]+=match.delta;line.hidden=true;gapLines(a,r,match,top,m.scale);continue
    }
    if (win) {
      r[a] = clamp(r[a] + win.delta, 0, span - r[dim]);
      line.style.cssText =
        a === "x"
          ? "height:" + m.l.heights[x.zone] + "px;top:" + top + "px;left:" + win.at + "px;width:1.6px"
          : "left:0;width:100%;height:1.6px;top:" + (top + win.at) + "px";
    } else line.hidden = true;
    line.hidden = !win;
  }
  measureEdges(r,x,m,disable);
}
function multiMove(m, dx, dy) {
  let minX = -Infinity,
    maxX = Infinity,
    minY = -Infinity,
    maxY = Infinity;
  for (let x of m.active) {
    const b = m.l.boxes[x.id];
    minX = Math.max(minX, -b.x);
    maxX = Math.min(maxX, m.l.width - b.x - b.w);
    minY = Math.max(minY, -b.y);
    maxY = Math.min(maxY, m.l.heights[x.zone] - b.y - b.h);
  }
  return [clamp(dx, minX, maxX), clamp(dy, minY, maxY)];
}
function travel(m, e) {
  const x = m.active[0],
    target = zoneAt(e.clientY);
  m.to = target !== x.zone && target >= 0 ? target : null;
  $$(".guide").forEach((g, i) => g.classList.toggle("drop", i === m.to));
  if (m.to == null) return;
  const rect = $$("#page section")[target].getBoundingClientRect();
  m.loc = [(e.clientX - rect.left) / m.scale, (e.clientY - rect.top) / m.scale];
}
function transfer(m) {
  const x = m.active[0],
    z = m.to;
  const adapt = (b, box, height) => {
    const factor = Math.min(1, height / box.h, widths[b] / box.w),
      w = box.w * factor,
      h = box.h * factor;
    return {
      ...box,
      w,
      h,
      x: clamp((m.loc[0] * widths[b]) / m.l.width - w / 2, 0, widths[b] - w),
      y: clamp(m.loc[1] - h / 2, 0, height - h),
      size: Math.max(9, box.size * factor),
    };
  };
  const old = m.old.items.find((a) => a.id === x.id);
  x.box = adapt(0, old.box, p.sections[z].heights[0]);
  x.over = {};
  if (bp) x.over[bp] = adapt(bp, m.l.boxes[x.id], m.l.heights[z]);
  delete x.band; x.zone = zone = z;
  x.bundle = "";delete x.packed;bindBand(x);if(!x.band)p.sections[z].smart=true;
}
let buffer = null;
function copySelection() {
  if (!sel.length) return;
  const items = structuredClone(p.items.filter((x) => sel.includes(x.id)));
  const files = Object.fromEntries(items.filter((x) => x.src).map((x) => [x.src, p.files[x.src]]));
  buffer = { items, files };
  toast("Đã chép " + items.length + " lớp · Ctrl + V để dán");
}
function pasteSelection() {
  if (!buffer) return;
  if ([...p.items, ...buffer.items].filter((x) => x.type === "model").length > 3)
    return toast("Tối đa 3 vật thể 3D");
  commit(() => {
    const names = {},
      l = layout(p, bp);
    sel = [];
    const cloned=structuredClone(buffer.items),ids=new Map(cloned.map(x=>[x.id,id()]));
      remapLinks(cloned,ids);
      for (const x of cloned) {
        delete x.backdrop;
        if(x.zone!==zone||!p.items.some(y=>y.band===x.band))delete x.band;
        x.id = ids.get(x.id);
      x.lock = false;
      if (x.bundle) x.bundle = names[x.bundle] ??= id();
      if (x.src) p.files[x.src] = buffer.files[x.src];
      if (x.zone !== zone) {
        x.zone = zone;
        x.over = {};
        x.box.y = 0;
        x.box.h = Math.min(x.box.h, p.sections[zone].heights[0]);
      }
      for (let [b, box] of [[0, x.box], ...Object.entries(x.over)]) {
        const r = p.sections[zone].heights;
        box.x = clamp(box.x + 16, 0, widths[b] - box.w);
        box.y = clamp(box.y + 16, 0, (r[b] || r[0]) - box.h);
      }
      p.items.push(x);
      sel.push(x.id);
    }
  });
}
const Looks = [
  ["Mực", "#1c1e22", "#ffffff", 8, "none", "lift"],
  ["Sương", "#b2dafd", "#14253c", 48, "glass", "tilt"],
  ["Chanh", "#ccfc57", "#151818", 40, "none", "magnet"],
  ["San hô", "#fb552a", "#ffffff", 16, "shadow", "ripple"],
  ["Viền", "", "#29272a", 48, "outline", "lift"],
  ["Bạc", "#bac3cf", "#171921", 18, "chrome", "shimmer"],
  ["Kẹo", "#fccedf", "#742346", 14, "none", "pop"],
  ["Đêm", "#332474", "#f0edff", 12, "shadow", "float"],
];
function looks(x) {
  show(
    "Thử phong cách",
    '<p class="note">Giữ nội dung, vị trí và liên kết. Chọn để áp dụng kiểu mới cho các lớp đang chọn.</p><div class="grid">' +
      Looks.map(
        ([name, bg, fg, r, mat, m], i) =>
          '<button data-do="look' +
          i +
          '" class="list" style="background:#f4f4f6;padding:12px"><span style="display:block;width:100%"><span style="display:block;padding:13px;text-align:center;background:' +
          (mat === "chrome" ? "linear-gradient(#fff,#abb2be,#f5f6f7)" : bg) +
          ";color:" +
          fg +
          ";border-radius:" +
          r +
          "px;" +
          (mat === "outline" ? "border:1px solid" : "") +
          '">' +
          esc((x.text || name).slice(0, 16)) +
          '</span><span class="note">' +
          name +
          " · " +
          motions[m] +
          "</span></span></button>",
      ).join("") +
      "</div>",
  );
}
function applyLook(i) {
  const [, bg, fg, radius, material, motion] = Looks[i];
  modal.close();
  commit(() => {
    for (let y of p.items)
      if (sel.includes(y.id) && !y.lock)
        Object.assign(y, { bg, fg, radius, material, motion, gradient: "", time: times[motion] || 750 });
  });
}
function cropGuard(z, b) {
  const l = layout(p, b);
  return Math.ceil(
    Math.max(
      72,
      ...p.items
        .filter((x) => x.zone === z && !(b === 2 && x.desktopOnly))
        .map((x) => {
          let r = l.boxes[x.id];
          return r.y + r.h;
        }),
    ),
  );
}
function autoSpot(l, z, w, h) {
  const occupied = p.items
    .filter((x) => x.zone === z && (x.type !== "shape" || x.widget22 || x.panel) && !(bp===2?x.desktopOnly:x.mobileOnly))
    .map((x) => l.boxes[x.id]);
  const width = l.width,
    height = l.heights[z],
    cx = (width - w) / 2,
    cy = (height - h) / 2;
  const choicesX = [
    cx,
    24,
    width - w - 24,
    ...occupied.slice(-12).flatMap((a) => [a.x + a.w + 14, a.x - w - 14]),
  ];
  const choicesY = [
    cy,
    16,
    height - h - 16,
    ...occupied.slice(-12).flatMap((a) => [a.y + a.h + 14, a.y - h - 14]),
  ];
  for (let y of choicesY)
    for (let x of choicesX) {
      if (x < 0 || y < 0 || x + w > width || y + h > height) continue;
      if (
        occupied.every(
          (a) => x + w + 7 <= a.x || x >= a.x + a.w + 7 || y + h + 7 <= a.y || y >= a.y + a.h + 7,
        )
      )
        return [x + w / 2, y + h / 2];
    }
  if(occupied.length&&!p.items.some(x=>x.zone===z&&x.band)){
    const top=Math.max(...occupied.map(r=>r.y+r.h))+24;
    if(top+h+24<=30000)return [width/2,top+h/2,Math.max(height,top+h+24)];
  }
  return [cx + w / 2 + 12, cy + h / 2 + 12];
}
