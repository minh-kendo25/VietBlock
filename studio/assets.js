const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  icon = (k) => DATA.icons[k] || "",
  norm = (v) =>
    v
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d"),
  id = () => crypto.randomUUID(),
  clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const types = {
  control: "Điều khiển",
  title: "Tiêu đề",
  text: "Văn bản",
  icon: "Biểu tượng",
  paint: "Nền",
  model: "Vật thể 3D",
  button: "Nút",
  input: "Ô nhập",
  image: "Ảnh",
  shape: "Hình khối",
};
const motions = {
  none: "Tĩnh",
  float: "Lơ lửng",
  showcase: "Trưng bày 3D",
  wave: "Trôi nhẹ",
  spin: "Xoay vòng",
  letters: "Từng ký tự",
  pop: "Nảy lên",
  up: "Trượt lên",
  lift: "Nổi khi rê",
  magnet: "Hút chuột",
  tilt: "Nghiêng 3D",
  ripple: "Sóng khi bấm",
  shimmer: "Ánh sáng quét",
  scroll: "Theo cuộn",
};
const times = { float: 3600, spin: 13000, showcase: 4200, wave: 13000, shimmer: 2800, ripple: 660 };
const colors = ["#1a1b21", "#ffffff", "#ff5724", "#f7c6dc", "#ccf660", "#753ee4", "#2369f5"];
const groups = [
  "Thương hiệu & menu",
  "Tài khoản & tìm kiếm",
  "Tiêu đề & văn bản",
  "Nút & ô nhập",
  "Vật thể & hình khối",
  "Liên hệ & liên kết",
  "Mạng xã hội",
  "Hình nền",
];
const presets = [];
function item(group, type, name, text, w, h, size, extra = {}) {
  presets.push({ group, type, name, text, w, h, size, ...extra });
}
function glyph(group, key, name, extra = {}) {
  item(group, "icon", name, "", 36, 36, 18, { svg: icon(key), ...extra });
}
function btn(group, name, text, bg = "#1d1e23", fg = "white", more = {}) {
  item(group, "button", name, text, 152, 48, 16, {
    bg,
    fg: fg === "white" ? "#ffffff" : fg,
    radius: 32,
    weight: 600,
    motion: "lift",
    ...more,
  });
}
item(0, "title", "Tên thương hiệu", "Forma®", 166, 49, 34, { weight: 800, align: "left" });
glyph(0, "Aperture", "Logo");
glyph(0, "Menu", "Menu ba gạch");
item(0, "text", "Menu ngang", "Trang chủ     Dự án     Liên hệ", 320, 44, 17, { weight: 600 });
item(0, "text", "Menu bên", "Tổng quan\n\nDự án\n\nCài đặt", 180, 180, 18, { align: "left", weight: 600 });
glyph(0, "Globe", "Ngôn ngữ");
item(1, "input", "Thanh tìm kiếm", "Tìm kiếm...", 265, 48, 16, { bg: "#eef0f3", radius: 25 });
glyph(1, "Search", "Nút tìm kiếm");
btn(1, "Đăng nhập", "Đăng nhập");
item(1, "button", "Avatar", "M", 48, 48, 19, { bg: "#ffd0b8", fg: "#8e3616", weight: 800, radius: 100 });
glyph(1, "Bell", "Thông báo");
glyph(1, "ShoppingBag", "Giỏ hàng");
item(2, "title", "Tiêu đề lớn", "Khởi đầu mới.", 700, 132, 92, { weight: 800 });
item(2, "title", "Chữ tạp chí", "Atelier", 460, 135, 104, { font: "Georgia", weight: 400 });
item(2, "text", "Đoạn văn", "Kể câu chuyện của bạn theo cách riêng.", 450, 90, 24, { align: "left" });
item(2, "text", "Nhãn nhỏ", "STUDIO  /  01", 170, 30, 16, { font: "monospace", weight: 600 });
btn(3, "Nút nổi bật", "Khám phá ↗", "#ed5017", "white", { motion: "ripple" });
btn(3, "Nút viền", "Xem thêm →", "", "#181920", { material: "outline" });
btn(3, "Nút kính", "Bắt đầu ↗", "#7e87c0", "#252653", { material: "glass" });
item(3, "input", "Ô email", "Email của bạn", 275, 52, 16, { material: "outline", radius: 10 });
item(4, "model", "Nút thắt 3D", "Khối xoắn 3D", 420, 420, 20, { fg: "#a887ff", motion: "showcase" });
item(4, "shape", "Hình tròn", "", 234, 234, 18, { radius: 999, bg: "#ff683c" });
item(4, "shape", "Thẻ kính", "", 320, 175, 18, { bg: "#ffffff", radius: 28, material: "glass" });
item(4, "shape", "Khối màu", "", 356, 200, 18, { bg: "#d8c7ff", radius: 20 });
glyph(4, "Orbit", "Quỹ đạo", { w: 130, h: 130, motion: "spin" });
glyph(4, "Star", "Ngôi sao", { w: 80, h: 80 });
item(5, "text", "Bản quyền", "© 2026 Studio", 220, 42, 16);
item(5, "text", "Email liên hệ", "hello@example.com", 225, 46, 18, { href: "mailto:hello@example.com" });
item(5, "text", "Điều khoản", "Quyền riêng tư", 185, 42, 16);
btn(5, "Lên đầu trang", "Lên đầu trang ↑", "#222222", "white", { href: "#header" });
for (let k of ["Instagram", "Facebook", "Github", "Linkedin", "Mail", "Phone", "MapPin", "MessageCircle"])
  glyph(6, k, k);
const gradients = [
  [
    "Bình minh",
    "radial-gradient(ellipse at 68% 65%,#ff925d,transparent 44%),linear-gradient(120deg,#fce4bb,#ffa6cd 63%,#b58af9)",
  ],
  [
    "Băng tuyết",
    "radial-gradient(ellipse at 68% 20%,#ffffff,transparent 54%),linear-gradient(145deg,#bfd1ff,#82d7e1)",
  ],
  [
    "Bắc cực",
    "radial-gradient(ellipse at 26% 100%,#35ecca,transparent 47%),radial-gradient(ellipse at 80% 22%,#6044dd,transparent 58%),#101638",
  ],
  ["Giấy kem", "linear-gradient(110deg,#fff8eb,#eadcca)"],
  [
    "Vườn mơ",
    "radial-gradient(ellipse at 72% 76%,#faff79,transparent 45%),linear-gradient(140deg,#82c5ad,#cded85)",
  ],
  ["Đêm", "linear-gradient(135deg,#171920,#101010)"],
];
gradients.forEach(([name, gradient]) => presets.push({ name, type: "paint", group: 7, gradient }));
for (const [name, action] of Object.entries({
  "Nút tìm kiếm": "search",
  "Thanh tìm kiếm": "search",
  "Thông báo": "notify",
  "Menu ba gạch": "nav",
  "Menu ngang": "links",
  "Menu bên": "side",
})) {
  const a = presets.find((a) => a.name === name);
  a.action = action;
  if (["links", "side"].includes(action)) a.text = "Trang chủ|#header\nDự án|#body\nLiên hệ|#footer";
}
btn(5, "Chép email", "Chép email", "#eceaf8", "#252340", {
  action: "copy",
  href: "mailto:hello@example.com",
});
item(5, "text", "Đồng hồ theo múi giờ", "Hà Nội", 245, 48, 18, { action: "clock", font: "monospace" });
item(1, "button", "Công tắc", "", 76, 42, 14, { action: "switch", bg: "#232629", radius: 99, fg: "#ffffff" });
btn(3, "Nút lưu", "Lưu lại", "#fed7e8", "#a22259", { action: "save" });
item(3, "input", "Thanh trượt", "Điều chỉnh", 260, 44, 16, { action: "range", fg: "#7139ed" });
groups.push("Điều hướng nhanh","Tiện ích chân trang");
for(const [name,text,act,bg,fg] of [
 ["Menu toàn trang","☰   Mục lục","nav","#121d34","#ffffff"],
 ["Tìm nhanh","Tìm trên trang","search","#ebf0fb","#224ea1"],
 ["Chia sẻ website","Chia sẻ ↗","share","#ede7ff","#39208e"],
 ["Lưu yêu thích","♡  Lưu lại","save","#ffebf2","#891539"],
 ["Nhận bản tin","Nhận bản tin","newsletter","#ccf660","#172201"]
])btn(8,name,text,bg,fg,{action:act,href:act==="newsletter"?"mailto:news@example.com":"",tags:"header navbar "+act,w:180});
item(8,"text","Điều hướng trang","Đầu trang|#header\nNội dung|#body\nLiên hệ|#footer",336,48,15,{action:"links",weight:600,tags:"menu header navbar"});
item(8,"input","Tìm kiếm viền","Tìm từ khóa…",238,46,15,{action:"search",material:"outline",radius:8,inputKind:"search"});
btn(8,"Liên hệ nhanh","Đặt hẹn ↗","#21564c","white",{href:"mailto:hello@example.com"});
btn(8,"Nút xem bảng giá","Bảng giá ↓","#fff2d6","#8e401d",{href:"#body"});
item(8,"text","Dải thông báo","Miễn phí giao hàng từ 500.000 đ",560,44,15,{bg:"#193424",fg:"#ebffd7",weight:600,tags:"header announcement shipping"});
item(8,"text","Đang nhận việc","●  Nhận dự án mới",194,44,15,{bg:"#d9f6df",fg:"#12472a",radius:40,href:"mailto:hello@example.com"});
for(const [name,text,action,href,bg,fg] of [
 ["Danh thiếp vCard","Lưu danh thiếp ↓","vcard","mailto:team@example.com","#201829","#fff5fa"],
 ["Đăng ký qua email","Đăng ký nhận tin ↗","newsletter","mailto:news@example.com","#193c32","#fcf4d3"],
 ["In trang hoặc lưu PDF","In trang ↓","print","","#e8edfc","#162e66"],
 ["Chia sẻ liên kết","Gửi cho bạn bè ↗","share","","#f7dfea","#72203a"],
 ["Gọi hotline","Gọi tư vấn ↗",null,"tel:+842800000000","#124a39","#ffffff"],
 ["Bản đồ","Chỉ đường ↗",null,"https://www.google.com/maps/search/?api=1&query=Ha+Noi","#f4eacd","#472c11"],
 ["Liên hệ báo giá","Yêu cầu báo giá",null,"mailto:sales@example.com?subject=Bao%20gia","#2a2a33","#f8f6f2"],
 ["Trở về đầu trang","↑",null,"#header","#191a21","#ffffff"]
])btn(9,name,text,bg,fg,{w:text==="↑"?48:200,action,href,tags:"footer chân trang "+(action||"")});
item(9,"text","Cột liên kết","Trang chủ|#header\nDịch vụ|#body\nHỏi đáp|mailto:hello@example.com",198,125,16,{action:"side",align:"left",tags:"footer sitemap menu"});
item(9,"text","Giờ tiếp khách","Thứ Hai – Thứ Sáu\n08:00 – 17:30",225,74,16,{align:"left",leading:1.55});
item(9,"text","Địa chỉ","Quận 1, TP. Hồ Chí Minh ↗",262,48,15,{href:"https://www.google.com/maps/search/?api=1&query=Quan+1+TPHCM"});
item(9,"text","Trạng thái dịch vụ","●  Đang hoạt động",202,44,15,{bg:"#e5f6e4",fg:"#1a523e",radius:50});
function luminance(c) {
  const rgb = [1, 3, 5]
    .map((i) => parseInt(c.slice(i, i + 2), 16) / 255)
    .map((v) => (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
const stock = DATA.parts.map((q, i) => {
  let { type, value, fg, bg, weight, radius, size, refs } = q;
  const meta = DATA.sources[refs[0]],
    name = type === "paint" || type === "icon" ? meta[0] : value;
  let h = type === "title" ? 88 : type === "text" ? 80 : 48;
  size = clamp(size || 16, 14, 64);
  const w =
    type === "icon"
      ? 48
      : type === "input"
        ? 260
        : type === "button"
          ? clamp(44 + value.length * size * 0.62, 90, 360)
          : clamp(value.length * size * (value.toUpperCase() === value ? 0.89 : 0.66), 180, 750);
  if (type === "title" || type === "text") h = Math.max(h, Math.ceil(size * (w > 390 ? 2.55 : 1.35)));
  if (type !== "paint" && fg) {
    const ink = luminance(fg),
      paper = luminance(bg || "#ffffff");
    if ((Math.max(ink, paper) + 0.05) / (Math.min(ink, paper) + 0.05) < 3.5) {
      if (!bg) bg = "#151622";
      const L = luminance(bg);
      if ((Math.max(ink, L) + 0.05) / (Math.min(ink, L) + 0.05) < 3.5) fg = L > 0.18 ? "#101116" : "#ffffff";
    }
  }
  return {
    name,
    type,
    w,
    h,
    size,
    fg: fg || "#17181a",
    bg: !bg && fg === "#ffffff" ? "#1e2025" : bg,
    weight,
    radius,
    ref: i,
    svg: type === "icon" ? value : "",
    text: ["icon", "paint"].includes(type) ? "" : value,
    gradient: type === "paint" ? value : "",
    tags: norm([name, type, types[type], ...refs.flatMap((id) => [id, ...DATA.sources[id]])].join(" ")),
  };
});
const materials = presets.concat(stock);
function empty() {
  return {
    version: 2,
      auto:true,
    title: "Trang mới",
    items: [],
    files: {},
    sections: [112, 564, 148].map((h) => ({ bg: "#ffffff", heights: [h, 0, 0], dynamic: false })),
  };
}
function create(a, z, x, y) {
  let { tags, w = 180, h = 48, size = 18, group, ...props } = a;
  return {
    id: id(),
    zone: z,
    box: { x, y, w, h, size },
    over: {},
    text: "",
    fg: "#191a20",
    bg: "",
    font: "VB",
    weight: 400,
    opacity: 100,
    align: "center",
    angle: 0,
    radius: 0,
    material: "none",
    blur: 14,
    motion: "none",
    delay: 0,
    time: times[a.motion] || 750,
    power: 100,
    href: "",
    ...(a.type === "model" ? { yaw: 9, pitch: 16, speed: 100 } : {}),
    ...props,
  };
}
function sample(which) {
  const p = empty(),
    hero = which === 1,
    ink = hero ? "#13161e" : "#fafff3";
  p.title = hero ? "Studio Orbit" : "Atelier 01";
  p.sections.forEach(
    (s, i) =>
      (s.bg = hero ? ["#f4f6ff", gradients[1][1], "#f4f6ff"][i] : ["#121622", gradients[2][1], "#121622"][i]),
  );
  p.sections[1].dynamic = true;
  function put(n, z, x, y, o, mob) {
    const a = create({ ...presets.find((a) => a.name === n), fg: ink, ...o }, z, x, y);
    if (mob) {
      const [x, y, w, h, size] = mob;
      a.over[2] = { x, y, w, h, size };
    }
    p.items.push(a);
  }
  put("Tên thương hiệu", 0, 52, 30, { text: hero ? "orbit®" : "Atelier", w: 190 }, [20, 35, 140, 40, 28]);
  put(
    "Nút nổi bật",
    0,
    988,
    32,
    { bg: ink, fg: hero ? "#ffffff" : "#1b192c", text: "Liên hệ ↗", href: "#footer" },
    [236, 33, 132, 44, 15],
  );
  put(
    "Tiêu đề lớn",
    1,
    0,
    79,
    {
      text: hero ? "ORBIT" : "Atelier",
      font: hero ? "VB" : "Georgia",
      size: hero ? 290 : 278,
      w: 1200,
      h: 350,
      motion: "letters",
    },
    [0, 84, 390, 156, hero ? 98 : 86],
  );
  put(
    "Nút thắt 3D",
    1,
    370,
    41,
    { w: 460, h: 460, fg: hero ? "#7f65e2" : "#66ffe3" },
    [62, 182, 266, 263, 16],
  );
  put("Nhãn nhỏ", 1, 44, 25, { text: "DESIGN  /  2026", motion: "up" }, [90, 21, 210, 30, 14]);
  put(
    "Nút nổi bật",
    1,
    498,
    477,
    { w: 204, text: "Xem dự án ↘", motion: "magnet", href: "#footer", fg: "#ffffff" },
    [104, 462, 182, 50, 16],
  );
  put("Email liên hệ", 2, 36, 52, {}, [10, 54, 210, 42, 16]);
  put("Lên đầu trang", 2, 986, 50, { bg: ink, fg: hero ? "#ffffff" : "#171924" }, [238, 54, 131, 42, 14]);
  return p;
}
