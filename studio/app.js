let p = empty(),
  bp = innerWidth <= 680 ? 2 : 0,
  zone = 0,
  sel = [],
  tab = 0,
  query = "",
  filter = "all",
  limit = 24,
  zoom = 0,
  scale = 1,
  cleanup = () => {},
  eco = true,
  still = false,
  historyStack = [],
  future = [],
  db,
  timer,
  notice,
  move,
  dirty = false,
  revision = 0,
  gridOn = true;
const selected = () => p.items.find((x) => x.id === sel.at(-1)),
  node = (x) => $('#page [data-id="' + x.id + '"]'),
  form = $("#properties"),
  modal = $("#modal");
const btnUI = (doit, key, title = "", on = false, label = "") =>
  '<button type="button" data-do="' +
  doit +
  '" class="' +
  (on ? "active" : "") +
  '" title="' +
  esc(title) +
  '" aria-label="' +
  esc(title || label) +
  '">' +
  icon(key) +
  (label ? "<span>" + esc(label) + "</span>" : "") +
  "</button>";
const options = (o, v) =>
  Object.entries(o)
    .map(
      ([k, label]) =>
        '<option value="' + esc(k) + '" ' + (k == v ? "selected" : "") + ">" + esc(label) + "</option>",
    )
    .join("");
function toast(msg) {
  clearTimeout(notice);
  $("#toast").textContent = msg;
  $("#toast").classList.add("on");
  notice = setTimeout(() => $("#toast").classList.remove("on"), 2600);
}
const snapshot = () => ({ ...structuredClone({ ...p, files:null,pages:undefined }), files: { ...p.files }, pages:p.pages?.map(q=>({...structuredClone({...q,files:null}),files:{...q.files}})) });
function record(old = snapshot()) {
  historyStack.push(old);
  if (historyStack.length > 38) historyStack.shift();
  const bytes = new Set();
  let total = 0;
  for (let i = historyStack.length - 1; i >= 0; i--) {
    for (const value of [historyStack[i],...historyStack[i].pages||[]].flatMap(q=>Object.values(q.files)))
      if (!bytes.has(value)) {
        bytes.add(value);
        total += value.length;
      }
    if (total > 56 * 1024 * 1024 && i < historyStack.length - 1) {
      historyStack.splice(0, i + 1);
      break;
    }
  }
  future = [];
}
function commit(fn, rebuild = true) {
  record();
  fn();
  save();
  if (rebuild) draw();
}
function save() {
  dirty = true;
  revision++;
  clearTimeout(timer);
  $("#saved").textContent = "Đang lưu…";
  timer = setTimeout(flush, bookSize(p)>1024*1024 ? 1400 : 700);
}
let writing22=-1;
function flush() {
  if (!dirty||revision===writing22) return;
  const old = revision;
  try {
    const tx = db.transaction("projects", "readwrite");
    tx.objectStore("projects").put(p, "last");
    writing22=old;
    tx.oncomplete = () => {
      if(writing22===old)writing22=-1;
      if (old === revision) {
        dirty = false;
        $("#saved").innerHTML = icon("Check") + " Đã lưu trên máy";
      }
    };
    tx.onabort = tx.onerror = ()=>{if(writing22===old){writing22=-1;saveFail()}};
  } catch {
    saveFail();
  }
}
function saveFail() {
  $("#saved").textContent = "Chưa lưu";
  toast("Không lưu tự động được. Hãy tải file dự án.");
}
function undo(back) {
  let a = back ? historyStack : future,
    d = back ? future : historyStack;
  if (!a.length) return;
  d.push(snapshot());
  p = a.pop();
  sel = [];
  save();
  draw();
}
function toolbar() {
  $("#file").innerHTML = '<span data-original>' + esc(p.title==="Trang mới"?tr16(p.title):projectLabel19(p)) + '</span>' + icon("ChevronDown");
  $("#devices").innerHTML = ["Monitor", "Tablet", "Smartphone"]
    .map((key, i) =>
      btnUI(
        "bp" + i,
        key,
        ["Máy tính", "Máy tính bảng", "Điện thoại"][i],
        bp === i,
        bp === i ? widths[bp] + " px" : "",
      ),
    )
    .join("");
  $("#tools").innerHTML =
    btnUI("undo", "Undo2", "Hoàn tác") +
    btnUI("redo", "Redo2", "Làm lại") +
    '<i class="sep"></i>' +
    btnUI("preview", "Play", "Xem thử", false, "Xem thử") +
    '<button class="primary" data-do="export" title="Xuất" aria-label="Xuất">' +
    icon("Download") +
    "<span class=\"exportLabel16\">Xuất</span>" +
    icon("ChevronDown") +
    "</button>";
  $("#tools button").disabled = !historyStack.length;
  $("#tools button:nth-child(2)").disabled = !future.length;
  $("#dock").innerHTML =
    btnUI("drawer", "PanelLeft", "Kho vật liệu") +
    btnUI("layers", "Layers3", "Các lớp", tab === 1) +
    btnUI("snap", "Focus", "Bắt dính theo mép và tâm", gridOn) +
    '<i class="sep"></i>' +
    btnUI("minus", "Minus", "Thu nhỏ") +
    btnUI("fit", "", "Vừa trang", false, Math.round(scale * 100) + "%") +
    btnUI("plus", "Plus", "Phóng to") +
    '<i class="sep"></i>' +
    btnUI("play", still ? "Play" : "Pause", still ? "Bật hiệu ứng" : "Tạm tắt hiệu ứng") +
    btnUI("eco", "Zap", "Chế độ nhẹ", eco, "Nhẹ");
}
function chooseTab(t) {
  tab = t;
  topic = "";
  pool = "all";
  limit = 24;
  query = "";
  filter = "all";
  library();
  if (innerWidth <= 680) document.body.classList.add("drawer");
}
function library() {
  $("#tabs").innerHTML = ["Vật liệu", "Lớp", "Mẫu", "Hiệu ứng"]
    .map((x, i) => btnUI("tab" + i, "", x, tab === i, x))
    .join("")+shortcut22();
  $("#libHead").innerHTML = tab===3 ? effectHead22() :
    (tab === 0
      ? '<label class="find">' +
        icon("Search") +
        '<input placeholder="Tìm nút, nền, tên mẫu…" aria-label="Tìm vật liệu" value="' +
        esc(query) +
        '"></label>'
      : "") +
    (tab !== 2
      ? '<div class="pill" id="zones">' +
        zones.map((s, i) => btnUI("zone" + i, "", s, zone === i, s)).join("") +
        "</div>"
      : "");
  if(tab===0||tab===1)$("#libHead").insertAdjacentHTML("beforeend",'<div id="surfaceBar" class="surface-tools">'+surfaceBar()+'</div>');
  $("#libFoot").innerHTML =
    btnUI("design","SlidersHorizontal","Kiểu trang",false,"Kiểu") + btnUI("upload", "Upload", "Ảnh hoặc file GLB", false, "Tải lên") +
    btnUI("pageSurface", "Palette", "Nền cả trang", false, "Nền trang");
  if ($("#libHead .find input"))
    $("#libHead .find input").oninput = (e) => {
      query = e.target.value;
      topic="";pool="all";
      filter = "all";
      limit = 24;
      assets();
    };
  assets();
}
function thumb(a) {
  if(a.studioKind)return studioThumb(a);
  if (a.control) return nativeThumb(a);
  if (["links", "side"].includes(a.action))
    return (
      '<div class="thumb"><span style="font-size:10px;line-height:1.65;white-space:pre">' +
      esc(a.text.split("\n").map(s=>s.split("|")[0]).join(a.action==="links"?"  ":"\n")) +
      "</span></div>"
    );
  if (a.action === "switch")
    return '<div class="thumb"><span style="font-size:24px;color:#7242db">◉ ○</span></div>';
  if (a.action === "range") return '<div class="thumb">━━━●────</div>';
  let t = a.type,
    fg = a.fg || "#202026",
    bg = a.bg || "transparent";
  if (t === "paint") return '<div class="thumb" style="background:' + esc(a.gradient) + '"></div>';
  let content =
    t === "icon"
      ? a.svg || icon("Aperture")
      : t === "model"
        ? (a.sculpt&&DATA.renders[a.sculpt]?'<img alt="" style="height:100%;width:100%;object-fit:contain" src="'+DATA.renders[a.sculpt]+'">':'<span class="orb"></span>')
        : t === "shape"
          ? '<span style="width:65px;height:45px;background:' +
            bg +
            ";border-radius:" +
            a.radius +
            'px;box-shadow:0 5px 15px #38355f14"></span>'
          : t === "title" || t === "text"
            ? '<span style="font-family:' +
              (a.font || "VB") +
              ";font-size:" +
              (t === "title" ? Math.min(20, 160 / a.text.length) : 11) +
              "px;font-weight:" +
              a.weight +
              '">' +
              esc(a.text) +
              "</span>"
            : '<span class="mini" style="color:' +
              fg +
              ";background:" +
              bg +
              ";border-radius:" +
              a.radius +
              "px;" +
              (!a.bg || t === "input" ? "border:1px solid #aaa;" : "") +
              '">' +
              (a.name === "Thanh tìm kiếm" ? icon("Search") : "") +
              esc(a.text) +
              "</span>";
  return '<div class="thumb">' + content + "</div>";
}
function tile(a) {
  const i = materials.indexOf(a),
    tip = a.ref != null ? DATA.sources[DATA.parts[a.ref].refs[0]][0] + " · " : "";
  return (
    '<button class="tile" draggable="true" data-asset="' +
    i +
    '" title="' +
    esc(tip + a.name) +
    '">' +
    thumb(a) +
    esc(a.name) +
    "</button>"
  );
}
const heading = (s, extra = "") => '<div class="heading">' + s + "<small>" + extra + "</small></div>";
// Material markup depends on the shelf and language, not on each pointer move or canvas edit.
let materialIndex22=new WeakMap(),indexLocale22="";
function searchable22(a){
  if(indexLocale22!==lang16){materialIndex22=new WeakMap();indexLocale22=lang16}
  let keys=materialIndex22.get(a);
  if(keys===undefined){
    const extra=a.ref!=null?DATA.sources[DATA.parts[a.ref].refs[0]].slice(0,3).join(" "):"";
    keys=norm([a.tags,a.name,tr16(a.name),a.text,a.type,types[a.type],tr16(types[a.type]),extra].join(" "));
    materialIndex22.set(a,keys)
  }
  return keys
}
function assets() {
  let html = "",
    el = $("#assets"),
    before = el.scrollTop;
  const cacheKey=tab===0?JSON.stringify([zone,shelfMode,sourcePick,query,filter,pool,topic,limit,lang16,favoritesOnly22,...pinned22]):"";
  if(cacheKey&&cacheKey===el.dataset.shelf22)return;
  el.dataset.shelf22=cacheKey;
  if (tab === 3) {
    html=motionMenu22();
  } else if (tab === 2) {
    html =
      launcher23()+'<button class="primary" data-do="gallery">Kho website mẫu ↗</button>' + sectionChooser()+heading("Bắt đầu nhanh") +
      ["Trang trắng", "Orbit · 3D", "Atelier · Ánh cực", "Drift · Giày 3D"]
        .map(
          (a, i) =>
            '<button data-do="sample' +
            i +
            '" class="list"><div style="width:100%;text-align:center"><div style="display:grid;place-items:center;border:1px solid #ddd;border-radius:10px;height:115px;margin-bottom:10px;letter-spacing:-2px;font:bold 30px Georgia;background:' +
            (i === 3 ? ice : i ? gradients[i][1] : "white") +
            ";color:" +
            (i === 2 ? "white" : "#151523") +
            '">' +
            ["＋", "ORBIT®", "Atelier", "DRIFT"][i] +
            "</div>" +
            a +
            "</div></button>",
        )
        .join("");
  } else if (tab === 1) {
    html =
      layoutTools()+'<button class="v10-clips" data-do="clips10">'+icon('Layers3')+'Nhóm đã lưu</button>'+bandList()+heading("Thứ tự từ trước ra sau") +
      layerRows22()+
      '<p class="note">Kéo lớp hoặc dùng Alt + ↑ ↓ để đổi thứ tự. Giữ Shift để chọn nhiều lớp.</p>';
  } else if(["kits","sources"].includes(shelfMode)&&!query.trim()){
    html="";
  } else {
    let q = norm(query.trim()),
      aliases = {
        search: "tim kiem",
        login: "dang nhap",
        background: "nen",
        avata: "avatar",
        heading: "tieu de",
        button: "nut",
        menu: "menu",
        "3d": "3d",
        text: "van ban",
        navbar: "menu",
        form: "nhap",
        footer: "ban quyen",
        logo: "logo",
        icon: "bieu tuong",
        avatar: "avatar",
        "nen dong": "nen",
      };
    if (!q && filter === "all" && !topic && pool === "all")
      for (let g of [
        [0, 8, 1, 3, 6],
        [2, 4, 3, 7, 0],
        [9, 5, 6, 0, 3],
      ][zone])
        html +=
          heading(groups[g]) +
          '<div class="grid">' +
          presets
            .filter((a) => a.group === g)
            .map(tile)
            .join("") +
          "</div>";
    const found = materials.filter((a) => {
      if (a.widget22 || a.studioKind || !matchesShelf(a)) return false;
      if (filter !== "all" && a.type !== filter) return false;
      if (!q) return filter !== "all" || a.ref != null;
      const keys=searchable22(a);
      return [q, Object.hasOwn(aliases,q)?aliases[q]:""].filter(Boolean).some(t=>t.split(/\s+/).every(s=>keys.includes(s)||typeof aliases[s]==="string"&&keys.includes(aliases[s])));
    });
    if (!q) {
      const order = [
        ["icon", "input", "button", "title", "paint", "text"],
        ["paint", "title", "button", "icon", "text", "input"],
        ["button", "icon", "text", "input", "title", "paint"],
      ][zone];
      const preferred = [
        ["header", "dock", "rail"],
        ["hero", "forecast", "ticket"],
        ["footer", "contact"],
      ][zone];
      const score = (a) =>
        (a.ref == null ? -3 : preferred.some((s) => a.tags.includes(s)) ? -2 : 0) +
        order.indexOf(a.type) / 10;
      found.sort((a, b) => score(a) - score(b));
    }
    html +=
      heading(q ? "Kết quả" : "Tách từ 483 block", found.length + " mục") +
      '<div class="field"><select aria-label="Lọc vật liệu" id="filter" style="max-width:100%">' +
      options({ all: "Tất cả vật liệu", ...types }, filter) +
      '</select></div><div class="grid">' +
      found.slice(0, limit).map(tile).join("") +
      "</div>";
    if (found.length > limit) html += '<button class="list" data-do="more">Xem thêm ↓</button>';
    if (!found.length && !(q && partsSearch22(q).length)) html += '<p class="note">Thử từ ngắn hơn, ví dụ “nút” hoặc “nền”.</p>';
  }
  el.innerHTML = tab===0 ? materialMenu(html) : html;
  syncEffects22();
  listenFinder();
  const scrollKey=JSON.stringify([tab,zone,shelfMode,sourcePick,query,filter,pool,topic,track22]);
  el.scrollTop = el.dataset.scrollKey===scrollKey ? before : 0;
  el.dataset.scrollKey=scrollKey;
  if ($("#filter"))
    $("#filter").onchange = (e) => {
      filter = e.target.value;
      limit = 24;
      assets();
    };
}
function fit() {
  const desk = $("#desk"),
    l = layout(p, bp),
    h = l.heights.reduce((a, b) => a + b, 0);
  scale = zoom || Math.min(1, Math.max(0.2, (desk.clientWidth - (innerWidth < 680 ? 32 : 104)) / l.width));
  Object.assign($("#stage").style, { width: l.width * scale + "px", height: h * scale + "px" });
  Object.assign($("#paper").style, { width: l.width + "px", transform: "scale(" + scale + ")" });
  let y = 0;
  $("#guides").innerHTML = l.heights
    .map((height, i) => {
      let empty = !p.items.some((x) => x.zone === i),
        a =
          '<div data-area="' +
          i +
          '" class="guide ' +
          (i === zone ? "active" : "") +
          '" style="height:' +
          height +
          "px;top:" +
          y +
          "px;font-size:" +
          clamp(12 / scale, 11, 18) +
          'px">' +
          (empty
            ? '<button class="label" data-do="zone' +
              i +
              '">' +
              zones[i] +
              '</button><button class="hint" data-do="zone' +
              i +
              '">' +
              icon("Plus") +
              ["Thêm đầu trang", "Chọn hoặc kéo vật liệu vào đây", "Thêm chân trang"][i] +
              "</button>"
            : "") +
          (i === zone
            ? '<button class="grip" data-height="' + i + '" aria-label="Kéo để chỉnh chiều cao"></button>'
            : "") +
          "</div>";
      y += height;
      return a;
    })
    .join("");
  toolbar();
}
function select(ids,redrawing=false) {
  const oldZone=zone;
  sel = ids;
  const x = selected();
  if (x) zone = x.zone;
  $$("#page .selected").forEach((e) => e.classList.remove("selected"));
  $$(".handle").forEach((e) => e.remove());
  for (let m of p.items) if (sel.includes(m.id)) node(m).classList.add("selected");
  if (x && !x.lock&&!x.hidden23) node(x).insertAdjacentHTML("beforeend", '<i class="handle"></i>');
  properties();
  if ($("#surfaceBar")) $("#surfaceBar").innerHTML=surfaceBar();
  if(!redrawing){
    if (tab === 1||tab===0&&zone!==oldZone) assets();
    if(tab===3)syncEffects22();
  }
  if(!move&&!zoom&&$("#page").children.length&& !gallery.open)requestAnimationFrame(()=>{if(!move&&!gallery.open&&!zoom)fit()});
  $$("#zones button").forEach((el, i) => el.classList.toggle("active", zone === i));
  $$(".guide").forEach((el, i) => el.classList.toggle("active", zone === i));
}
const modelCache = new Map();
function draw() {
  for (const [id, m] of modelCache)
    if (!p.items.some((x) => !x.hidden23 && x.type === "model" && x.id === id)) {
      m.release();
      modelCache.delete(id);
    }

  if (p.items.some((x) => !x.hidden23 && x.type === "model") && !window.mountObject) {
    let js = document.createElement("script");
    js.textContent = DATA.object;
    document.head.append(js);
    js.remove();
  }
  cleanup();
  cleanup = mount($("#page"), p, { edit: true, b: bp, eco, still, modelCache });
  select(sel.filter((i) => p.items.some((x) => x.id === i)),true);
  fit();
  library();
}
function add(a, z = zone, cx, cy) {
  zone = z;
  document.body.classList.remove("drawer");
  if(a.studioKind){
    if(a.panel&&cx==null&&cy==null)zone=z=1;
    return addStudioPiece(a,z,cx,cy);
  }
  if (a.type === "paint") {
    applySurface(surfaceTargets(String(z)),{bg:a.gradient,dynamic:!!a.dynamic,fx:a.fx||""},false,false);
    return;
  }
  if (a.type === "model" && p.items.filter((x) => x.type === "model").length >= 3)
    return toast("Tối đa 3 vật thể 3D để giữ máy nhẹ.");
  const l = layout(p, bp),
    w = l.width,
    k = Math.min(1, w / a.w, l.heights[z] / a.h);
  let h=l.heights[z],grow;
  const offset = 0;
  if (cx == null && cy == null) [cx, cy,grow] = autoSpot(l, z, a.w * k, a.h * k);
  if(grow)h=grow;
  let r = {
    x: clamp((cx ?? w / 2 + offset) - (a.w * k) / 2, 0, w - a.w * k),
    y: clamp((cy ?? h / 2 + offset) - (a.h * k) / 2, 0, h - a.h * k),
    w: a.w * k,
    h: a.h * k,
    size: Math.max(11, a.size * k),
  };
  let x = create(a, z, (r.x * 1200) / w, r.y);if(x.sculpt)x.render=x.id;
  if (!bp) x.box = r;
  else {
    const hd = p.sections[z].heights[0],
      kd = Math.min(1, hd / x.box.h, 1200 / x.box.w);
    x.box.w *= kd;
    x.box.h *= kd;
    x.box.size *= kd;
    x.box.x = clamp(((r.x + r.w / 2) * 1200) / w - x.box.w / 2, 0, 1200 - x.box.w);
    x.box.y = clamp(r.y, 0, hd - x.box.h);
    x.over[bp] = r;
  }
  commit(() => {
    if(grow)p.sections[z].heights[bp]=grow;
    if(x.sculpt)p.files[x.render]=DATA.renders[x.sculpt];
    if (a.file) {
      p.files[x.id] = a.file;
      x.src = x.id;
      delete x.file;
    }
    if (a.type === "control" && x.control === "segments" && x.box.h < 36) x.box.h = 36;
    bindBand(x);useTokens(x);fitNewInk(x);
    if(!x.band)p.sections[z].smart=true;
    if (a.type === "shape"&&!x.widget22&&!x.band&&!x.panel) p.items.unshift(x);
    else p.items.push(x);
    sel = [x.id];
  });
  $("#desk").scrollTop = Math.max(
    0,
    (l.heights.slice(0, z).reduce((a, b) => a + b, 0) + r.y + r.h / 2) * scale -
      $("#desk").clientHeight / 2 +
      56,
  );
}
function changeBox(x,r,existing) {
  const l=existing||move?.l||layout(p,bp),old=l.boxes[x.id],stored=x.over[bp]||x.box;
  const placing=bp&&!x.band&&!x.packed&&(p.sections[x.zone].fitMode?.[bp]||p.sections[x.zone].smart);
  let updated={...r,y:Math.max(0,r.y-(placing?0:l.shifts?.[x.id]||0))};
  if(old.h===r.h&&(!bp||x.over[bp]&&!x.autoBox?.[bp]))updated.h=stored.h;
  if(bp){x.over[bp]=updated;if(x.autoBox)delete x.autoBox[bp]}
  else x.box=updated;
}
function zoneAt(y) {
  return $$("#page section").findIndex((el) => {
    let r = el.getBoundingClientRect();
    return y >= r.top && y <= r.bottom;
  });
}
function start(e) {
  if (e.target.id === "onCanvas" || e.button !== 0) return;
  $("#onCanvas")?.blur();
  const el = e.target.closest(".piece"),
    g = e.target.closest("[data-height]");
  if (innerWidth <= 680) document.body.classList.remove("drawer");
  if (!el && !g) {
    if (!e.target.closest("button")) {
      let i = zoneAt(e.clientY);
      if (i >= 0) zone = i;
      select([]);
      library();
      fit();
    }
    return;
  }
  e.preventDefault();
  const l = layout(p, bp);
  if (el) {
    const i = el.dataset.id;
    if (e.shiftKey) {
      select(sel.includes(i) ? sel.filter((v) => v !== i) : [...sel, i]);
      return;
    }
    if (!sel.includes(i)) {
      let x = p.items.find((x) => x.id === i);
      select(x.bundle ? p.items.filter((y) => y.bundle === x.bundle).map((y) => y.id) : [i]);
    }
    if (p.items.find((x) => x.id === i).lock) return;
  }
  move = {
    active: p.items.filter((x) => sel.includes(x.id) && !x.lock),
    minHeight: g ? cropGuard(zone, bp) : 0,
    sx: e.clientX,
    sy: e.clientY,
    old: snapshot(),
    l,
    scale,
    resize: e.target.matches(".handle"),
    height: !!g,
    zone,
    dx: 0,
    dy: 0,
  };
}
function drag(e) {
  if (!move) return;
  let m = move,
    dx = (e.clientX - m.sx) / m.scale,
    dy = (e.clientY - m.sy) / m.scale;
  if (!m.changed && Math.abs(dx) + Math.abs(dy) < 3) return;
  m.changed = true;
  if (m.height) {
    let h = clamp(Math.round(m.l.heights[m.zone] + dy), m.minHeight, 30000);
    p.sections[m.zone].heights[bp] = h;
    $$("#page section")[m.zone].style.height = h + "px";
    fit();
    return;
  }
  if (!m.resize && m.active.length === 1) travel(m, e);
  if (!m.resize && m.active.length > 1) [dx, dy] = multiMove(m, dx, dy);
  for (let x of m.active) {
    const r = { ...m.l.boxes[x.id] },
      w = m.l.width,
      h = m.l.heights[x.zone];
    if (m.resize) {
      r.w = clamp(r.w + dx, 24, w - r.x);
      r.h = clamp(r.h + dy, 18, h - r.y);
    } else {
      r.x = clamp(r.x + dx, 0, w - r.w);
      r.y = clamp(r.y + dy, 0, h - r.h);
      if (sel.length === 1) alignBox(r, x, m, !gridOn || e.altKey || m.to != null);
    }
    for (let k of ["x", "y", "w", "h"]) r[k] = Math.round(r[k]);
    changeBox(x, r);
    paintBox(node(x), x, r);
    if(sel.at(-1)===x.id){
      const fields=m.liveFields??=Array.from(form.querySelectorAll('input[data-field]')).filter(el=>["x","y","w","h"].includes(el.dataset.field));
      for(const field of fields)field.value=String(r[field.dataset.field])
    }
  }
}
function finish(cancel = false) {
  const m = move;
  move = null;
  if (!m?.changed) {
    if (m) fit();
    return;
  }
  if (!cancel && m.to != null) transfer(m);
  if (cancel) p = m.old;
  else {
    record(m.old);
    save();
  }
  $("#guides").querySelectorAll(".measure10,.gap-guide,.snapline").forEach(el=>el.remove());
  if (p.auto || m.height || cancel || bp || m.to != null||m.active.some(x=>x.packed)) draw();
  else {
    properties();
    fit();
  }
}
function properties() {
  const x = selected();
  form.hidden = !x;
  if (!x) return;
  if(x.hidden23){form.innerHTML=`<div class="row"><b data-original>${esc(layerName22(x))}</b>${btnUI("close","X","Đóng")}</div><button class="primary" data-eye23="${x.id}">${icon("Eye")} <span>Hiện lớp</span></button>`;return}
  const box = layout(p, bp).boxes[x.id];
  const field = (label, key, content) =>
    '<div class="field">' +
    label +
    content.replace("DATA", 'data-field="' + key + '" aria-label="' + label + '"') +
    "</div>";
  const range = (label, k, min, max, step = 1, fallback=50) =>
    field(
      label,
      k,
      '<input type="range" DATA min="' +
        min +
        '" max="' +
        max +
        '" step="' +
        step +
        '" value="' +
        (x[k]??fallback) +
        '"><output>' +
        (x[k]??fallback) +
        "</output>",
    );
  const selectField = (label, k, o) => field(label, k, "<select DATA>" + options(o, x[k]) + "</select>");
  const number = (key, label) =>
    "<label>" +
    label +
    '<input aria-label="' +
    label +
    '" data-field="' +
    key +
    '" type="number" value="' +
    Math.round(box[key]) +
    '"></label>';
  form.innerHTML =
    '<div class="row"><b>' +
    (sel.length > 1 ? sel.length + " lớp" : x.widget22||x.rename22?esc(layerName22(x)):x.panel?esc(x.name):types[x.type]) +
    "</b>" +
    '<button type="button" class="mobileFX22" data-do="tab3" title="Hiệu ứng" aria-label="Hiệu ứng">'+icon("Sparkles")+'</button>' + btnUI("close", "X", "Đóng") +
    '</div><div class="row">' +
    btnUI("up", "ArrowUp", "Đưa lên trước") +
    btnUI("down", "ArrowDown", "Đưa ra sau") +
    btnUI("duplicate", "Copy", "Nhân đôi") +
    btnUI("lock", x.lock ? "LockKeyhole" : "LockKeyholeOpen", "Khóa hoặc mở khóa", x.lock) +
    btnUI("delete", "Trash2", "Xóa") +
    "</div>" +
    alignTools()+panelEditorButton(x)+clipTools(x)+(!x.lock?styleButtons22():"")+
    (sel.length > 1 || x.bundle
      ? btnUI(
          "group",
          "Layers3",
          x.bundle ? "Tách nhóm" : "Gom nhóm",
          false,
          x.bundle ? "Tách nhóm" : "Gom nhóm",
        ) + '<p class="note">Kéo cả nhóm. Thuộc tính bên dưới áp dụng cho lớp chọn cuối.</p>'
      : "") +
    (["side", "links"].includes(x.action)
      ? '<p class="note">Mỗi dòng là một mục. Dùng Tên|#body hoặc Tên|https://…</p>'
      : "") +
    surfaceInspector(x)+
    (x.lock
      ? '<p class="note">Mở khóa để chỉnh sửa.</p>'
      : '<div class="field">' +
        number("x", "X") +
        number("y", "Y") +
        '</div><div class="field">' +
        number("w", "Rộng") +
        number("h", "Cao") +
        "</div>" +
        (x.widget22?widgetFields22(x):["text", "button", "title", "input", "control"].includes(x.type)
          ? '<textarea data-field="text" aria-label="Nội dung">' +
            esc(label21(x)) +
            '</textarea><div class="field">' +
            number("size", "Cỡ") +
            ["Left", "Center", "Right"]
              .map((k) => btnUI("align" + k, "Align" + k, k, x.align === k.toLowerCase()))
              .join("") +
            "</div>" +
            selectField("Phông", "font", {
              VB: "Be Vietnam Pro",
              VSerif:"Noto Serif",Georgia: "Georgia",
              Arial: "Arial",
              monospace: "Mono",
            }) +
            selectField("Độ đậm", "weight", { 400: "Thường", 600: "Vừa", 800: "Đậm" })+`<details><summary>Khoảng cách chữ</summary>`+range("Dòng","leading",1,2.2,.05,Number(typography(x).lineHeight))+range("Chữ","tracking",-.08,.2,.005,parseFloat(typography(x).letterSpacing))+"</details>"
          : "") +
        '<div class="field layer-ink">Màu<input data-field="fg" type="color" aria-label="Màu chữ" value="' +
        x.fg +
        '">Nền lớp<input data-field="bg" aria-label="Màu nền lớp" type="color" '+(x.bg?'':'class="is-clear" title="Trong suốt" ')+'value="' +
        (x.bg || "#ffffff") +
        '">' +
        btnUI("clearBg", "X", "Nền trong suốt") +
        "</div>" +
        (x.panel?'<p class="note">'+esc(panelNotes(x.panel).replace(/^\w+ · /,""))+'</p>'+btnUI("preview","Play","Xem thử",false,"Thử tương tác"):"")+
        ((x.panel?.startsWith("lab")||(x.panel?.startsWith("ex")&&Object.hasOwn(db14,x.panel.slice(2)))||["exminh","exdial","exopal","expaper","exorbit","exstylex","exjet","exbun"].includes(x.panel))&&x.panel!=="labfold"&&x.src?btnUI("swapImage","Image","Thay ảnh hiệu ứng",false,"Thay ảnh hiệu ứng"):"")+
        (x.panel==="exmode"?'<details class="album8"><summary>Thay từng ảnh</summary>'+[0,1,2].map(i=>'<button type="button" data-do="swapFold-'+i+'">Thay ảnh 0'+(i+1)+'</button>').join("")+'</details>':"")+
        (x.panel==="labfold"?'<details class="album8"><summary>Chỉnh 5 ảnh</summary>'+albumEntries(x).map(([title,note],i)=>
          '<section><button type="button" data-do="swapFold-'+i+'" title="Thay ảnh '+(i+1)+'"><i style="background-image:url('+p.files[x.src]+');background-position:center '+i*25+'%"></i>Thay ảnh 0'+(i+1)+'</button>'+
          '<input data-field="foldTitle'+i+'" aria-label="Tên ảnh '+(i+1)+'" maxlength="22" value="'+esc(title)+'"><input data-field="foldNote'+i+'" aria-label="Chú thích ảnh '+(i+1)+'" maxlength="28" value="'+esc(note)+'"></section>').join("")+"</details>":"")+
        (x.type==="image"?btnUI("swapImage","Image","Thay ảnh",false,"Thay ảnh")+range("Tâm ngang","crop",0,100)+range("Tâm dọc","cropY",0,100):"")+
        (x.type === "model"
          ? "<details open><summary>Góc nhìn 3D</summary>" +
            selectField("Chất lượng","quality",{1:"Nhẹ",2:"Cân bằng",3:"Chi tiết"})+
            range("Xoay ngang", "yaw", -180, 180) +
            range("Nghiêng", "pitch", -90, 90) +
            range("Tốc độ %", "speed", -200, 200, 5) +
            "</details>"
          : "") +
        btnUI("styles", "WandSparkles", "Đổi kiểu nhanh", false, "Đổi kiểu nhanh") +
        (x.control === "details"
          ? '<textarea aria-label="Câu trả lời" data-field="detail">' + esc(x.detail) + "</textarea>"
          : "") +
        (x.control === "meter" ? range("Tiến độ", "percent", 0, 100) : "") +
        (x.control === "range" || x.control === "meter" || x.control === "checkbox"
          ? field("Màu nhấn", "accent", '<input DATA type="color" value="' + x.accent + '">')
          : "") +
        selectField("Chất liệu", "material", {
          none: "Phẳng",
          glass: "Kính mờ",
          chrome: "Kim loại",
          outline: "Đường viền",
          shadow: "Bóng đổ",
        }) +
        (x.material === "glass" ? range("Mờ", "blur", 0, 48) : "") +
        selectField(
          "Chuyển động",
          "motion",
          Object.fromEntries(
            Object.entries(motions).filter(
              ([k]) => k !== "letters" || ["title", "text", "button"].includes(x.type),
            ),
          ),
        ) +
        selectField("Khi cuộn","reveal",scrollNames) +
        (x.motion !== "none"
          ? range("Thời gian (ms)", "time", 150, 15000, 50) +
            range("Trễ (ms)", "delay", 0, 3000, 50) +
            range("Lực", "power", 10, 200, 5) +
            btnUI("replay", "RotateCw", "Phát lại", false, "Phát lại")
          : "") +
        "<details><summary>Thêm hiệu ứng tương tác</summary>" +
        selectField("Rê chuột", "hover", {
          none: "Theo mẫu",
          lift: "Nhô lên",
          magnet: "Hút chuột",
          tilt: "Nghiêng 3D",
          light: "Vệt sáng",
        }) +
        selectField("Bấm", "press", {
          none: "Theo mẫu",
          ripple: "Gợn sóng",
          spark: "Tia lửa",
          bounce: "Nảy nhẹ",
        }) +
        "</details><details><summary>Hình dáng & liên kết</summary>" +
        range("Bo góc", "radius", 0, 200) +
        range("Góc", "angle", -180, 180) +
        range("Độ rõ", "opacity", 5, 100) +
        (x.widget22?"":linkPicker(x)+field("URL", "href", '<input DATA placeholder="https://… hoặc #body" value="' + esc(x.href) + '">')) +
        btnUI("hideSmall", "Smartphone", "Ẩn trên điện thoại", !!x.desktopOnly, "Ẩn trên điện thoại") +
        selectField("Chuyển vùng", "zone", { 0: "Header", 1: "Body", 2: "Footer" }) +
        (bp ? btnUI("resetBox", "RotateCw", "Tự căn", false, "Tự căn lại") : "") +
        "</details>") +
    '<details><summary>Nguồn vật liệu</summary><p class="note">' +
    esc(x.ref == null ? x.name : DATA.parts[x.ref].refs.map((k) => DATA.sources[k][0]).join(", ")) +
    "</p>" +
    paletteForSource(x) +
    "</details><br>" +
    btnUI("partPrompt", "WandSparkles", "Prompt cho phần chọn", false, "Prompt cho phần chọn");
}
let pending = null;
function edit(e) {
  const el = e.target,
    k = el.dataset.field,
    x = selected();
  if (!x || !k || x.lock) return;
  if (!pending) pending = snapshot();
  let v = el.value;
  if(k.startsWith("url22-")&&x.widget22){
    x.urls22??=[];
    v=v.trim();
    el.setAttribute("aria-invalid",!!v&&!isLink22(v));
    x.urls22[Number(k.slice(6))]=isLink22(v)?v:"";
    save();return
  }
  if(k.startsWith("line22-")&&x.widget22){
    const lines=x.text.split("\n");
    lines[Number(k.slice(7))]=v;
    x.text=lines.join("\n");
    const face=node(x).querySelector(".face");
    face.innerHTML=block22(layer21(x));
    face.querySelectorAll("a,button,input").forEach(n=>n.tabIndex=-1);
    save();return
  }
  if (el.type === "number" || el.type === "range" || ["zone", "weight","quality"].includes(k)) v = Number(v);
  let l = layout(p, bp),
    r = { ...l.boxes[x.id] };
  if (Object.hasOwn(r, k)) {
    r[k] = v;
    r.w = clamp(r.w, 18, l.width);
    r.h = clamp(r.h, 14, l.heights[x.zone]);
    r.x = clamp(r.x, 0, l.width - r.w);
    r.y = clamp(r.y, 0, l.heights[x.zone] - r.h);
    r.size = clamp(r.size, 6, 400);
    changeBox(x, r);
  } else x[k] = v;
  if(k==="size")x.customSize=true;
  if (k === "zone") {
    delete x.packed;x.bundle="";delete x.band;
    zone = v;
    x.box.y = 0;
    x.box.h = Math.min(x.box.h, p.sections[v].heights[0]);
    x.over = {};
  }
  if (k === "motion") {x.time = times[v] || 750;if(x.motion!=="none")focusTrack22(v)}
  const elx = node(x);
  if (/^fold(Title|Note)[0-4]$/.test(k)||["text", "detail", "percent"].includes(k)) elx.querySelector(".face").innerHTML = face(x, p);
  if (k === "bg" && x.gradient) {
    x.gradient = "";
    elx.querySelector(".face").style.backgroundImage = "";
  }
  if (k === "bg") {
    el.classList.remove("is-clear");el.title=v;
    elx.querySelector(".face").style.backgroundColor = v;
    form.querySelector(".surface-tools").outerHTML=surfaceInspector(x);
  }
  paintBox(elx, x, r);
  if (el.nextElementSibling?.matches("output")) el.nextElementSibling.value = v;
  save();
}
function endEdit(e) {
  if (!pending) return;
  record(pending);
  pending = null;
  toolbar();
  const k = e.target.dataset.field;
  if(k?.startsWith("url22-")&&e.target.getAttribute("aria-invalid")==="true"){
   e.target.value="";toast("Chỉ dùng #, https, http, mailto hoặc tel.")
  }
  if(k?.startsWith("line22-")&&selected()?.widget22){
    const x=selected(),labels=widgetLabel22(x).split("\n");
    for(const field of form.querySelectorAll("[data-field^=url22-]"))field.previousElementSibling.textContent=labels[+field.dataset.field.slice(6)]
  }
  if (["press", "hover"].includes(k)) {
    draw();
    form.querySelector("[data-field=hover]").closest("details").open = true;
    return;
  }
  if (
    ["text","size","font","weight","leading","tracking","w","h","zone", "motion", "material", "fg", "hover", "press"].includes(k) ||
    (bp && e.target.type === "number")
  )
    draw();
  else if (tab === 1) assets();
}
function show(title, body) {
  modal.className = "";
  modal.innerHTML =
    '<div class="row"><h2>' + esc(title) + "</h2>" + btnUI("dismiss", "X", "Đóng") + "</div>" + body;
  modal.showModal();
}
function menu(at, items) {
  const m = $("#menu"),
    r = at.getBoundingClientRect();
  m.innerHTML = items.map(([a, i, label]) => btnUI(a, i, label, false, label)).join("");
  m.hidden = false;
  m.style.left = clamp(r.left, 8, innerWidth - m.offsetWidth - 10) + "px";
  m.style.top =
    Math.max(8, r.bottom + 8 + m.offsetHeight > innerHeight ? r.top - m.offsetHeight - 8 : r.bottom + 8) +
    "px";
}
function switchProject(next) {
  if (
    (p.items.length || p.sections.some((s) => s.bg !== "#ffffff")) &&
    !confirm(tr16("Thay trang hiện tại? Bạn vẫn có thể hoàn tác."))
  )
    return;
  commit(() => {
    keepDraft();
    p = next;
    zone = 1;
    bp = innerWidth <= 680 ? 2 : 0;
    sel = [];
    zoom = 0;
  });
  chooseTab(0);
  $("#desk").scrollTop = 0;
  document.body.classList.remove("drawer");
return true;
}
function applyMotion(k,x){batchFx22(k,x)}
function action(a, el) {
  if(["vault10","pack10","clips10","saveClip"].includes(a)){ $("#menu").hidden=true;return a==="pack10"?packDialog():vault(a==="vault10"?"site":"clip",a==="saveClip") }
   if(a.startsWith("place-"))return placeSelection(a.slice(6));if(a==="smartLayout")return layoutSettings();if(a==="editPanel")return editPanel();if(studioAction(a,el))return; if(a==="gallery"){
    const u=new URL(location.href);
    u.searchParams.delete("mau");u.searchParams.delete("tool");if(u.hash==="#studio")u.hash="";
    if(u.href!==location.href)try{history.replaceState(history.state,"",u)}catch{}
    $("#menu").hidden=true;return openGallery()
   }
  let x = selected(),
    s = p.sections[zone];
  if (a !== "export" && a !== "file") $("#menu").hidden = true;
  if (a.startsWith("bp")) {
    bp = +a.at(-1);
    zoom = 0;
    draw();
    return;
  }
  if (a.startsWith("tab")) return chooseTab(+a.at(-1));
  if (a.startsWith("zone")) {
    zone = +a.at(-1);
    select([]);
    chooseTab(tab === 1 ? 1 : 0);
    fit();
    $("#desk").scrollTop = Math.max(0, $$("#page section")[zone].offsetTop * scale - 64);
    return;
  }
  if (a === "styles") return looks(x);
  if (a.startsWith("look")) return applyLook(+a.slice(4));
  if (a === "recents") return recents();
  if (a.startsWith("recent")) return recall(+a.slice(6));
  if (a === "siblings") return siblings(x);
  if (a === "audit") return checkLayout();
  if (a === "stock" || a.startsWith("filter-")) return setFilter(a.replace("filter-", ""));
  if (a.startsWith("sample"))
    return switchProject(a === "sample0" ? empty() : a === "sample3" ? makeSite("drift") : sample(+a.at(-1)));
  if (a.startsWith("align")) return commit(() => (x.align = a.slice(5).toLowerCase()));
  if (a.startsWith("view")) {
    $("iframe").style.maxWidth = widths[+a.at(-1)] + "px";
    return;
  }
  switch (a) {
    case "drawer":
      if (innerWidth <= 680) document.body.classList.toggle("drawer");
      else chooseTab(0);
      break;
    case "layers":
      chooseTab(1);
      break;
    case "more":
      limit += 36;
      assets();
      break;
    case "eco":
      eco = !eco;
      draw();
      toast(eco ? "Đã bật chế độ nhẹ" : "Chất lượng 3D cao");
      break;
    case "hideSmall":
      return commit(() => {
        x.desktopOnly = !x.desktopOnly;
      });
    case "play":
      still = !still;
      draw();
      break;
    case "snap":
      gridOn = !gridOn;
      toolbar();
      break;
    case "replay":
      still = false;
      draw();
      break;
    case "fit":
    case "plus":
    case "minus":
      zoom = a === "fit" ? 0 : clamp(scale + (a === "plus" ? 0.1 : -0.1), 0.15, 2);
      fit();
      break;
    case "undo":
      undo(true);
      break;
    case "redo":
      undo(false);
      break;
    case "close":
      select([]);
      fit();
      break;
    case "dismiss":
      modal.close();
      break;
    case "background":return background();
    case "pageSurface":return background("all");
    case "layerSurface":return background(surfaceScope(selected()));
    case "inkBlack":case "inkWhite":case "matchSurface":return quickSurface(a);
    case "file":
      menu(el, [
        ["vault10","FolderOpen","Thư viện của tôi"],["pages","PanelsTopLeft","Quản lý trang"],["new", "FilePlus2", "Trang trắng"],
        ["design","Palette","Kiểu toàn trang"],["structure","Layers3","Sắp xếp các phần"],["contentRows","FileJson","Nội dung hàng loạt"],["rename", "Pencil", "Đổi tên"],
        ["open", "FolderOpen", "Mở dự án"],
        ["recents", "Layers3", "Trang gần đây"],
        ["project", "Save", "Tải dự án"],
        ["help", "CircleHelp", "Cách dùng"],
      ]);
      break;
    case "new":
      switchProject(empty());
      break;
    case "rename": {
      let v = prompt(tr16("Tên dự án"), p.title)?.trim();
      if (v) commit(() => (p.title = v.slice(0, 60)));
      break;
    }
    case "open":
      $("#load").click();
      break;
    case "upload":
      $("#upload").click();
      break;
    case "export":
      menu(el, [
        ["fragment","Box","Xuất phần được chọn"],["prompt", "WandSparkles", "Prompt AI · cả trang"],
        ["sectionPrompt", "PanelTop", "Prompt · " + zones[zone]],
        ["kit", "FileArchive", "Bộ tài liệu AI (.zip)"],
        ["web", "FileCode2", "Website HTML (.zip)"],
        ["react", "FileCode2", "React + TypeScript (.zip)"],
        ["png", "Image", "Ảnh trang hiện tại (.png)"],
        ["audit", "CheckCheck", "Kiểm tra trước khi xuất"],
        ["project", "FileJson", "Dự án (.vietblock)"],
      ]);
      break;
    case "help":
      show(
        "VietBlock Studio",
        '<p class="note">Chọn Header, Body hoặc Footer rồi bấm vật liệu hoặc kéo vào vùng. Nhấp đúp để sửa chữ. Kéo chấm ở góc để đổi kích thước, kéo vạch dưới vùng để đổi chiều cao. Ctrl + Z để hoàn tác.</p><p class="note"><b>Nền trang</b> ở góc dưới bên trái đổi màu toàn trang. Để đổi riêng một vùng, chọn vùng rồi bấm Đen, Trắng hoặc mở bảng màu ngay dưới tên vùng.</p><p class="note"><b>Thư viện của tôi</b> · Mở từ tên trang để lưu dự án và từng phiên bản. Chọn nhiều lớp → Xếp nhóm hoặc Lưu nhóm. Mở Lớp → Nhóm đã lưu để chèn lại.</p><p class="note"><b>Căn lớp</b> · Giữ Shift và bấm vào nhiều lớp cùng vùng, sau đó chọn Đều ngang hoặc Đều dọc ở bên phải. Giữ Alt khi kéo để bỏ đường căn.</p><p class="note"><b>Màn hình nhỏ</b> · Mở Lớp → Bố cục thích ứng để chọn cách xếp cho máy tính bảng và điện thoại. Các lớp đã chỉnh vị trí riêng sẽ giữ nguyên.</p><p class="note"><b>Sửa nội dung</b> · Nhấp đúp vào cảnh có nhãn hoặc dữ liệu để sửa. Bấm Xem thử để dùng các điều khiển.</p><p class="note">Tab Mẫu cho phép chèn từng phần của trang mẫu. Chọn tên trang để quản lý trang, đổi nội dung hoặc xem các bản lưu. Dùng GLB tự chứa, tối đa 8 MB. Mẫu tách từ block giữ hình thức cơ bản, không mang theo nghiệp vụ. Gắn URL trong Hình dáng & liên kết. Tải file .vietblock để giữ bản sao.</p>',
      );
      break;
    case "preview":
    case "prompt":
    case "partPrompt":
    case "sectionPrompt":
    case "png":
    case "project":
    case "web":
    case "kit":
    case "react":
    case "copyPrompt":
      return output(a);
    default:
      if (!x) return;
      if(a==="delete"){
        const gone=p.items.filter(y=>sel.includes(y.id)&&!y.lock);
        if(gone.some(y=>y.backdrop))return toast("Dùng Các phần để xóa cả phần và nội dung.");
        if(broken(p.items,gone).length&&!confirm("Một số lớp đang trỏ đến mục này. Chuyển liên kết về đầu nội dung và xóa?"))return
      }
      if (
        a === "duplicate" &&
        p.items.filter((y) => y.type === "model").reduce((n, y) => n + 1 + Number(sel.includes(y.id)), 0) > 3
      )
        return toast("Tối đa 3 vật thể 3D");
      commit(() => {
        let chosen = p.items.filter((y) => sel.includes(y.id)),
          movable = chosen.filter((y) => !y.lock),
          index = p.items.indexOf(x);
        if (a === "lock") {
          let lock = !x.lock;
          chosen.forEach((y) => (y.lock = lock));
        }
        if (a === "delete") {
          for(const y of broken(p.items,movable))for(const v of movable){relink23(y,"#layer-"+v.id,"#body");if(y.href==="#layer-"+v.id)y.href="#body";if(y.action==="links")y.text=y.text.replaceAll("#layer-"+v.id,"#body")}
          p.items = p.items.filter((y) => !movable.includes(y));
          sel = [];
          for (let k of Object.keys(p.files)) if (!p.items.some((y) => y.src === k || y.render === k)) delete p.files[k];
        }
        if (a === "duplicate") {
          let clones = structuredClone(chosen),
            g = id();
          const map=new Map(clones.map(y=>[y.id,id()]));remapLinks(clones,map);
          clones.forEach((y) => {
            y.id = map.get(y.id);
            delete y.backdrop;
            y.lock = false;
            y.bundle = clones.length > 1 ? g : "";
            y.box.x = Math.min(1200 - y.box.w, y.box.x + 12);
            for (let [b, r] of Object.entries(y.over)) r.x = Math.min(widths[b] - r.w, r.x + 12);
          });
          p.items.push(...clones);
          sel = clones.map((y) => y.id);
        }
        if (a === "group") {
          let group = x.bundle ? "" : id();
          chosen.forEach(y=>{y.bundle=group;delete y.packed});
        }
        if (x.lock) return;
        if (a === "resetBox") {
           if(!x.band){delete x.over[bp];if(x.autoBox)delete x.autoBox[bp]}
           else{
            const base=bands(p).find(y=>y.band===x.band),r=x.box,k=widths[bp]/1200;
            if(base){const target=base.over[bp];x.over[bp]={x:r.x*k,y:target.y+(r.y-base.box.y)*target.h/base.box.h,w:r.w*k,h:r.h*k,size:Math.max(12,r.size*k)}}
           }
        }
        if (a === "clearBg") {
          x.bg = "";
          x.gradient = "";
        }
        if (a === "up" || a === "down") {
          let d = a === "up" ? 1 : -1;
          let j = index + d;
          while (p.items[j] && p.items[j].zone !== zone) j += d;
          if (p.items[j]) [p.items[index], p.items[j]] = [p.items[j], x];
        }
      });
  }
}
function validate(q,child=false) {
  const check = (v) => {
    if (!v) throw Error("Tệp dự án không hợp lệ");
  };
  const safe = (s) => typeof s === "string" && s.length < 30000;
  const color = (s) => /^#[a-f0-9]{6}$/i.test(s);
  const paint = (s) =>
    s === "radial-gradient(ellipse closest-side,#2b455975,transparent)" ||
    color(s) ||
    presets.some((a) => a.gradient && a.gradient === s) ||
    DATA.parts.some((a) => a.type === "paint" && a.value === s);
  const box = (r) =>
    r && ["x", "y", "w", "h", "size"].every((k) => Number.isFinite(r[k]) && r[k] >= 0 && r[k] <= 30000);
  check(
    (q.radius10==null||[0,10,99].includes(q.radius10))&&(q.theme10==null||typeof q.theme10==="boolean")&&(!q.palette||Array.isArray(q.palette)&&q.palette.length===3&&q.palette.every(color))&&(!q.headingFont||["VB","VSerif","Georgia","monospace"].includes(q.headingFont))&&(!q.copyFont||["VB","VSerif","Arial"].includes(q.copyFont))&&
    (!q.poster||q.poster===DATA.poster) && q.version === 2 &&
      safe(q.title) &&
      Array.isArray(q.items) &&
      q.items.length < 1500 &&
      q.sections.length === 3 &&
      q.items.filter((x) => x.type === "model").length <= 3,
  );
  q.sections.forEach((s) =>
    check(
      paint(s.bg) &&
        (s.smart==null||typeof s.smart==="boolean")&&
        (s.gap==null||Number.isFinite(s.gap)&&s.gap>=0&&s.gap<=96)&&
        (s.fitMode==null||Array.isArray(s.fitMode)&&s.fitMode.length===3&&s.fitMode.slice(1).every(m=>["smart","stack","free"].includes(m)))&&
        s.heights.length === 3 &&
        s.heights.every((v) => Number.isFinite(v) && v >= 0 && v <= 30000),
    ),
  );
  if(q.pages){
   check(!child&&Array.isArray(q.pages)&&q.pages.length<80);
   const ids=new Set([q.pageId]);
   for(const page of q.pages){check(!ids.has(page.pageId));ids.add(page.pageId);validate(page,true)}
   check(ids.has(q.homeId)&&[...ids].every(k=>typeof k==="string"&&/^[a-f0-9-]{36}$/.test(k)))
  }
  let seen = new Set();
  for (let [k, v] of Object.entries(q.files))
    check(
      /^[\da-f-]{36}$/.test(k) &&
        /^data:(image\/(jpeg|png|webp)|model\/gltf-binary);base64,[\w+/=]+$/.test(v),
    );
  for (let x of q.items) {
    check(
      /^[\da-f-]{36}$/.test(x.id) &&
        !seen.has(x.id) &&
        [0, 1, 2].includes(x.zone) &&
        box(x.box) &&
        Object.values(x.over).every(box),
    );
    seen.add(x.id);
    check(
      Object.hasOwn(types, x.type) &&
        safe(x.name) &&
        safe(x.text) &&
        safe(x.href) &&
        Object.hasOwn(motions, x.motion) &&
        ["none", "glass", "chrome", "outline", "shadow"].includes(x.material) &&
        color(x.fg) &&
        (!x.bg || color(x.bg)) &&
        (!x.gradient || paint(x.gradient)),
    );
    check(["leading","tracking","crop","cropY","quality","turn","level"].every(k=>x[k]==null||Number.isFinite(x[k])));
    check(!x.band||/^[a-f\d-]{36}$/.test(x.band));
    if(x.band)check(x.over[1]&&x.over[2]);
    check(!x.reveal || Object.hasOwn(scrollNames,x.reveal));
    check(!x.hover || ["none", "lift", "magnet", "tilt", "light"].includes(x.hover));
    check(!x.press || ["none", "ripple", "spark", "bounce"].includes(x.press));
    check(x.ref == null || (Number.isInteger(x.ref) && DATA.parts[x.ref]));
    check(
      !x.action ||
        [
          "sizes","links","print","newsletter","share","vcard",
          "side",
          "search",
          "nav",
          "notify",
          "range",
          "switch",
          "copy",
          "clock",
          "save",
          "toggle",
        ].includes(x.action),
    );
    if (x.type === "control") {
      const a = stock[x.ref];
      check(a && a.control && x.control === a.control && color(x.accent));
      if (x.control === "meter") check(Number.isFinite(x.percent) && x.percent >= 0 && x.percent <= 100);
      if (x.control === "details") check(safe(x.detail));
      x.native = DATA.parts[x.ref].native;
    } else check(!x.control);
    if (x.inputKind)
      check(["search", "email", "tel", "number", "url", "time", "color"].includes(x.inputKind));
    if (x.border) check(color(x.border));
    if (x.type === "model") {
      for (let k of ["pitch", "yaw", "speed"]) {
        x[k] ??= { pitch: 16, yaw: 9, speed: 100 }[k];
        check(Number.isFinite(x[k]));
      }
    }
    if(x.packed)check(["row","column"].includes(x.packed.axis)&&["left","center","right"].includes(x.packed.side)&&["follow","stack"].includes(x.packed.phone)&&Number.isInteger(x.packed.order)&&Number.isFinite(x.packed.gap)&&Number.isFinite(x.packed.margin));
    if(x.autoBox)check(Object.entries(x.autoBox).every(([k,v])=>["1","2"].includes(k)&&typeof v==="boolean"));
    if(x.rename22!=null)check(safe(x.rename22)&&x.rename22.length<=64);
    if(x.hidden23!=null)check(typeof x.hidden23==="boolean");
    if(x.widget22!=null){
      const def=parts22.find(a=>a.widget22===x.widget22);
      if(x.urls22)check(Array.isArray(x.urls22)&&x.urls22.length<=8&&x.urls22.every(s=>!s||isLink22(s)&&s.length<=1024));
      check(def&&x.type==="shape"&&!x.panel&&!x.action&&x.uw22===def.w&&x.uh22===def.h&&safe(x.original21)&&x.text.split("\n").length===def.text.split("\n").length)
    }
    if(x.rows9||x.labels9)check(validatePanel(x));
    if(x.panel)check(typeof x.panel==="string"&&((Object.hasOwn(exNotes,x.panel)||["report","tickets","phone","earth","work","atlas"].includes(x.panel))||/^(orig|fresh|ed|story|lab)[a-z]{1,25}$/.test(x.panel)));
    if (x.type === "icon")
      check(typeof x.svg === "string" && (legacyIcons.includes(x.svg)||materials.some((a) => a.svg && a.svg === x.svg)));
    if (x.src || x.type === "image") check(Object.hasOwn(q.files, x.src));
    check(
      ["angle", "power", "opacity", "time", "delay", "radius", "blur", "weight"].every((k) =>
        Number.isFinite(x[k]),
      ) &&
        ["VB","VSerif", "Georgia", "Arial", "monospace"].includes(x.font) &&
        ["left", "right", "center"].includes(x.align),
    );
  }
  upgradeTemplate21(q);
  return q;
}
async function boot() {
  document.addEventListener("click", (e) => {
    let el = e.target.closest("button");
    if (!e.target.closest("#menu")) $("#menu").hidden = true;
    if (!el) return;
    if(gallery.open && gallery.contains(el))return;
    if (el.dataset.motion) applyMotion(el.dataset.motion);
    if (el.dataset.do) action(el.dataset.do, el);
    if (el.dataset.asset != null) {
      if (modal.open) modal.close();
      add(materials[el.dataset.asset],el.dataset.suggest22==null?zone:Number(el.dataset.suggest22));
    }
    if (el.dataset.focus) {
      if (modal.open) modal.close();
      let key = el.dataset.focus;
      select(e.shiftKey ? [...new Set([...sel, key])] : [key]);
      if(innerWidth<=680)document.body.classList.remove("drawer");
      fit();
      arriveAt(selected());
    }
  });
  $("#assets").ondragstart = (e) => {
    let mot = e.target.closest("[data-motion]");
    if (mot) {
      e.dataTransfer.setData("application/x-motion", mot.dataset.motion);
      return;
    }
    let it = e.target.closest("[data-asset]");
    if (it) e.dataTransfer.setData("application/x-viet", it.dataset.asset);
  };
  const desk = $("#desk");
  desk.ondragover = (e) => {
    e.preventDefault();
    let z = zoneAt(e.clientY);
    $$(".guide").forEach((el, i) => el.classList.toggle("drop", i === z));
  };
  desk.ondragleave = (e) => {
    if (!desk.contains(e.relatedTarget)) $$(".drop").forEach((el) => el.classList.remove("drop"));
  };
  desk.ondrop = (e) => {
    e.preventDefault();
    $$(".drop").forEach((el) => el.classList.remove("drop"));
    if(e.dataTransfer.files.length){const z=zoneAt(e.clientY);if(z>=0)zone=z;$("#upload").onchange({target:{files:e.dataTransfer.files}});return}
    let k = e.dataTransfer.getData("application/x-motion");
    if(k){const target=p.items.find(x=>x.id===e.target.closest(".piece")?.dataset.id);return target?applyMotion(k,target):toast("Chọn lớp trên trang")}
    let z = zoneAt(e.clientY),
      a = materials[e.dataTransfer.getData("application/x-viet")];
    if (z < 0 || !a || (!a.studioKind && attachToTarget(a, e))) return;
    let r = $$("#page section")[z].getBoundingClientRect();
    add(a, z, (e.clientX - r.left) / scale, (e.clientY - r.top) / scale);
  };
  desk.onpointerdown = start;
  window.onpointermove = drag;
  window.onpointerup = () => finish();
  window.onpointercancel = () => finish(true);
  desk.ondblclick = writeOnCanvas;
  form.oninput = edit;
  form.onchange = endEdit;
  $("#upload").onchange = (e) => {
    let f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    let model = /\.glb$/i.test(f.name);
    const total=bookSize(p);
    if (total + f.size * 1.34 > 32 * 1024 * 1024)
      return toast("Dự án đã gần 24 MB tài nguyên. Hãy giảm kích thước file để giữ máy nhẹ.");
    if (f.size > 8 * 1024 * 1024 || (!model && !["image/jpeg", "image/png", "image/webp"].includes(f.type)))
      return toast("Chọn JPG, PNG, WebP hoặc GLB tối đa 8 MB");
    let fr = new FileReader();
    fr.onload = () => {
      let file = fr.result;
      if (model) file = "data:model/gltf-binary;base64," + file.split(",")[1];
      const put = (w, h) =>
        add({
          file,
          name: f.name,
          type: model ? "model" : "image",
          text: f.name,
          w,
          h,
          size: 14,
          motion: model ? "showcase" : "none",
        });
      if (model) {
        try {
          const bytes = Uint8Array.from(atob(file.split(",")[1]), (c) => c.charCodeAt(0));
          const view = new DataView(bytes.buffer);
          if (view.getUint32(0, true) !== 0x46546c67 || view.getUint32(4, true) !== 2) throw Error();
          const spec = JSON.parse(
            new TextDecoder().decode(bytes.subarray(20, 20 + view.getUint32(12, true))),
          );
          if (
            !spec.meshes?.length ||
            spec.extensionsRequired?.some((t) =>
              ["KHR_draco_mesh_compression", "EXT_meshopt_compression", "KHR_texture_basisu"].includes(t),
            ) ||
            [...(spec.images || []), ...(spec.buffers || [])].some((v) => v.uri && !v.uri.startsWith("data:"))
          )
            throw Error();
          put(400, 400);
        } catch {
          toast("GLB không hợp lệ. Dùng GLB 2.0 tự chứa, không nén Draco.");
        }
      } else {
        let img = new Image();
        img.onload = () => {
          const k = Math.min(1, 520 / Math.max(img.width, img.height));
          put(img.width * k, img.height * k);
        };
        img.onerror = () => toast("Không đọc được ảnh");
        img.src = file;
      }
    };
    fr.readAsDataURL(f);
  };
  $("#load").onchange = async (e) => {
    let f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 38 * 1024 * 1024) return toast("Tệp dự án quá lớn để mở an toàn trong chế độ nhẹ.");
    try {
      switchProject(validate(JSON.parse(await f.text())));
    } catch {
      toast("Không mở được dự án. Kiểm tra file .vietblock.");
    }
  };
  document.addEventListener("keydown", (e) => { if(gallery.open)return;
    if (modal.open || e.target.closest("textarea,input,select") || e.target.closest("#library button") && e.key.startsWith("Arrow")) return;
    let k = e.key.toLowerCase(),
      ctrl = e.ctrlKey || e.metaKey;
    if (k === "escape") {
      finish(true);
      $("#menu").hidden = true;
      document.body.classList.remove("drawer");
      select([]);
      fit();
      return;
    }
    if (ctrl && k === "c" && sel.length && !window.getSelection()?.toString()) {
      e.preventDefault();
      copySelection();
      return;
    }
    if (ctrl && k === "v" && buffer) {
      e.preventDefault();
      pasteSelection();
      return;
    }
    if (ctrl && ["z", "y", "s", "d", "g"].includes(k)) {
      e.preventDefault();
      action({ z: e.shiftKey ? "redo" : "undo", y: "redo", d: "duplicate", g: "group", s: "project" }[k]);
      return;
    }
    if (e.target.matches(".piece") && k === "enter") {
      select([e.target.dataset.id]);
      fit();
      form.querySelector("textarea")?.focus();
      return;
    }
    if (!selected()) return;
    if (k === "delete" || k === "backspace") {
      e.preventDefault();
      action("delete");
    }
    if (k.startsWith("arrow")) {
      e.preventDefault();
      let l = layout(p, bp),
        d = e.shiftKey ? 10 : 1;
      commit(() => {
        for (let x of p.items.filter((x) => sel.includes(x.id) && !x.lock)) {
          let r = l.boxes[x.id];
          r.x = clamp(r.x + d * ((k === "arrowright") - (k === "arrowleft")), 0, l.width - r.w);
          r.y = clamp(r.y + d * ((k === "arrowdown") - (k === "arrowup")), 0, l.heights[x.zone] - r.h);
          changeBox(x, r);
        }
      });
    }
  });
  modal.onclose = () => {
    if(modal.open)return;
    modal.replaceChildren();
    $("#page").style.visibility = "";
    $("#page").style.display = "";
  };
  let small = innerWidth <= 680;
  window.onresize = () => {
    if(gallery.open){bp=innerWidth<=680?2:0;small=bp===2;return;}
    if (small !== innerWidth <= 680) {
      small = !small;
      bp = small ? 2 : 0;
      zoom = 0;
      draw();
    } else fit();
  };
  window.onpagehide = flush;
  document.onvisibilitychange = () => {
    if (document.hidden) flush();
  };
  try {
    db = await new Promise((resolve, reject) => {
      let r = indexedDB.open("VietBlockStandalone", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("projects");
      r.onsuccess = () => resolve(r.result);
      r.onerror = reject;
    });
    let q = await new Promise((resolve, reject) => {
      let r = db.transaction("projects").objectStore("projects").get("last");
      r.onsuccess = () => resolve(r.result);
      r.onerror = reject;
    });
    if (q) {
      p = validate(q);
      $("#saved").textContent = "Đã mở bản lưu";
    }
  } catch {
    saveFail();
  }
  document.getElementById("studio-start")?.remove();
  if(location.hash!=="#studio" || (DATA.covers21===null && !await studioMedia())){
    openGallery();
    const params=new URLSearchParams(location.search),k=params.get("mau"),tool=params.get("tool");
    if(k&&sites.some(s=>s[0]===k)){
     if(DATA.covers21===null && !await studioMedia(k))return;
     viewSite(k);
     if(tool==="edit")gallery.querySelector('[data-g=edit]').click();
     if(tool==="zip")gallery.querySelector('[data-g=zip]').click()
    }else if(["new","mine10","headers","sections","footers","parts","motion","resume"].includes(tool))gallery.querySelector('[data-g="'+tool+'"]')?.click()
  }else draw();
}
