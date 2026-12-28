const ice =
  "radial-gradient(ellipse at 13% 5%,#fffdf8,transparent 44%),radial-gradient(ellipse at 84% 78%,#b9cad7,transparent 50%),linear-gradient(156deg,#dce8ed,#eff4fa)";
gradients.push(["Mây bạc", ice]);
const trainer = {
  name: "Giày Drift 3D",
  tags: "giay the thao shoe sneakers drift 3d",
  type: "model",
  text: "Drift 01",
  w: 485,
  h: 485,
  size: 15,
  group: 4,
  motion: "showcase",
  file: DATA.shoe,
};
const frost = { name: "Mây bạc", type: "paint", group: 7, gradient: ice };
presets.push(trainer, frost);
materials.push(trainer, frost);
function drift() {
  const q = empty(),
    ink = "#192127",
    red = "#ec4b23";
  q.title = "Drift / 01";
  q.sections = [
    { bg: "#ecf1f3", heights: [94, 82, 74] },
    { bg: ice, dynamic: true, heights: [650, 575, 568] },
    { bg: ink, heights: [108, 90, 87] },
  ];
  function put(name, z, desktop, mobile, props = {}) {
    const a = presets.find((v) => v.name === name);
    if (!a) throw Error(name);
    const [x, y, w, h, size] = desktop;
    const el = create({ ...a, w, h, size, fg: ink, ...props }, z, x, y);
    el.over[2] = Object.fromEntries(["x", "y", "w", "h", "size"].map((k, i) => [k, mobile[i]]));
    el.over[1] = { x: x * 0.64, y: y * 0.85, w: w * 0.64, h: h * 0.85, size: Math.max(12, size * 0.64) };
    if (el.type === "model") {
      el.over[1] = { x: 124, y: 20, w: 520, h: 520, size: 14 };
      q.files[el.id] = el.file;
      el.src = el.id;
      delete el.file;
    }
    q.items.push(el);
  }
  put("Tên thương hiệu", 0, [46, 19, 220, 53, 35], [18, 15, 150, 44, 24], { text: "stride®" });
  put("Menu ngang", 0, [375, 22, 450, 50, 16], [42, 12, 300, 48, 14], {
    text: "Sản phẩm|#body\nBộ sưu tập|#body\nLiên hệ|#footer",
    weight: 600,
    desktopOnly: true,
  });
  put("Nút nổi bật", 0, [973, 23, 180, 48, 16], [233, 16, 140, 42, 14], {
    text: "Đặt trước ↗",
    fg: "#ffffff",
    bg: ink,
    href: "#footer",
    motion: "magnet",
  });
  put("Nhãn nhỏ", 1, [38, 27, 250, 30, 15], [14, 29, 218, 24, 12], {
    text: "01    /    ROAD SERIES",
    align: "left",
  });
  put("Nhãn nhỏ", 1, [914, 27, 230, 30, 15], [248, 29, 124, 24, 12], { text: "SS  —  27", align: "right" });
  put("Tiêu đề lớn", 1, [0, 68, 1200, 432, 321], [0, 87, 390, 160, 115], {
    text: "DRIFT",
    motion: "letters",
    fg: "#243439",
    time: 880,
  });
  put("Hình tròn", 1, [333, 490, 543, 48, 15], [77, 382, 235, 24, 12], {
    bg: "",
    gradient: "radial-gradient(ellipse closest-side,#2b455975,transparent)",
    opacity: 65,
  });
  put("Giày Drift 3D", 1, [252, -0, 696, 618, 14], [0, 61, 390, 366, 12], { power: 70, speed: 44 });
  put("Nhãn nhỏ", 1, [50, 529, 284, 26, 15], [18, 433, 220, 23, 12], {
    text: "RUNNING    /    268 G",
    fg: red,
    align: "left",
    motion: "up",
  });
  put("Tên thương hiệu", 1, [48, 560, 462, 56, 38], [18, 459, 337, 38, 26], {
    text: "Bước nhẹ như mây.",
    motion: "up",
    delay: 160,
  });
  put("Nút nổi bật", 1, [953, 553, 193, 54, 17], [19, 510, 153, 42, 14], {
    text: "Khám phá →",
    bg: red,
    fg: "#ffffff",
    href: "#footer",
    motion: "lift",
  });
  put("Email liên hệ", 2, [44, 28, 315, 51, 18], [16, 20, 200, 43, 14], {
    text: "studio@example.com",
    href: "mailto:studio@example.com",
    fg: "#ffffff",
    align: "left",
  });
  put("Lên đầu trang", 2, [942, 28, 203, 51, 16], [227, 21, 145, 42, 14], { bg: "#40494c", fg: "#ffffff" });
  return q;
}
for (const [name, fx, gradient] of [
  ["Lụa · động", "silk", "linear-gradient(130deg,#181a42,#8155d0 60%,#f9b5c4)"],
  ["Thiên hà · động", "stars", "radial-gradient(ellipse at 56% 112%,#245c83,#161731 67%,#090d1d)"],
  ["Màu nước · động", "bloom", "linear-gradient(150deg,#f8edc2 18%,#ffd6d5 56%,#c0bffd)"],
]) {
  const a = { name, fx, gradient, type: "paint", group: 7, dynamic: true };
  presets.push(a);
  materials.push(a);
}
