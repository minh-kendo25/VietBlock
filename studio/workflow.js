// Keep a few recoverable local drafts; image bytes stay in IndexedDB, not in a second JS history.
const cacheID = "VietBlockStudio-recents";
function recentList() {
  try {
    return JSON.parse(localStorage.getItem(cacheID) || "[]").filter(
      (x) => typeof x.title === "string" && /^v-[0-9]+$/.test(x.key),
    );
  } catch {
    return [];
  }
}
function keepDraft() {
  if (!db || (!p.items.length && p.sections.every((x) => x.bg === "#ffffff"))) return;
  const old = recentList(),
    now = Date.now(),
    record = { key: "v-" + now, title: p.title, count: p.items.length, date: now };
  const rows = [record, ...old].slice(0, 5);
  try {
    const tx = db.transaction("projects", "readwrite"),
      store = tx.objectStore("projects");
    store.put(p, record.key);
    old.slice(4).forEach((e) => store.delete(e.key));
    tx.oncomplete = () => {
      try {
        localStorage.setItem(cacheID, JSON.stringify(rows));
      } catch {}
    };
    tx.onabort = () => toast("Không đủ chỗ lưu bản trước. Hãy tải tệp dự án.");
  } catch {}
}
function recents() {
  const rows = recentList();
  show(
    "Trang gần đây",
    '<p class="note">Giữ tối đa 5 bản khi chuyển trang trên trình duyệt này. Để lưu lâu dài hãy tải dự án .vietblock.</p>' +
      (rows
        .map((r, i) =>
          btnUI(
            "recent" + i,
            "FolderOpen",
            "Khôi phục bản",
            false,
            esc(r.title.slice(0, 26)) +
              " · " +
              r.count +
              " lớp · " +
              new Date(r.date).toLocaleString("vi-VN", {
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              }),
          ),
        )
        .join("<br>") || "<p>Chưa có trang trước.</p>"),
  );
}
function recall(i) {
  const r = recentList()[i];
  if (!r || !db) return;
  const req = db.transaction("projects").objectStore("projects").get(r.key);
  req.onsuccess = () => {
    try {
      const q = validate(req.result);
      modal.close();
      switchProject(q);
    } catch {
      modal.close();
      toast("Không đọc được bản lưu cục bộ.");
    }
  };
}
function paletteForSource(x) {
  if (x.ref == null) return "";
  const ids = DATA.parts[x.ref].refs;
  return '<button data-do="siblings" class="line">Xem chi tiết cùng mẫu</button>';
}
function siblings(x) {
  const id = DATA.parts[x.ref].refs[0];
  const set = stock.filter((y) => DATA.parts[y.ref].refs.includes(id));
  show(
    DATA.sources[id][0],
    '<p class="note">Chọn một vật liệu để thêm riêng vào ' +
      zones[zone] +
      '.</p><div class="grid">' +
      set.map(tile).join("") +
      "</div>",
  );
}
let topic = "",
  pool = "all";
function finder() {
  const categories = [...new Set(Object.values(DATA.sources).map((x) => x[2]))].sort((a, b) =>
    a.localeCompare(b, "vi"),
  );
  const keys = {
    all: "Tất cả",
    control: "Điều khiển",
    title: "Tiêu đề",
    text: "Chữ",
    button: "Nút",
    icon: "Icon",
    input: "Ô nhập",
    shape: "Hình",
    paint: "Nền",
    model: "3D",
  };
  return (
    '<div class="quickFilters">' +
    Object.entries(keys)
      .map(
        ([k, name]) =>
          '<button class="' +
          (filter === k ? "active" : "") +
          '" data-do="filter-' +
          k +
          '">' +
          name +
          "</button>",
      )
      .join("") +
    '</div><div class="row browse"><select id="topics" aria-label="Chủ đề">' +
    options(Object.fromEntries([["", "Mọi chủ đề"], ...categories.map((x) => [x, x])]), topic) +
    '</select><button data-do="stock" class="' +
    (pool === "stock" ? "active" : "") +
    '">Từ 483 mẫu</button></div>'
  );
}
function listenFinder() {
  let selector = $("#topics");
  if (selector)
    selector.onchange = (e) => {
      topic = e.target.value;
      limit = 24;
      assets();
    };
}
function matchesShelf(a) {
  if ((pool === "stock" || topic) && a.ref == null) return false;
  return !topic || DATA.parts[a.ref].refs.some((id) => DATA.sources[id][2] === topic);
}
function setFilter(k) {
  if (k === "stock") pool = pool === "stock" ? "all" : "stock";
  else filter = k;
  limit = 24;
  library();
}
function arriveAt(x) {
  const desk = $("#desk"),
    r = node(x).getBoundingClientRect(),
    d = desk.getBoundingClientRect();
  if (r.bottom > d.bottom - 60 || r.top < d.top) desk.scrollTop += r.top - d.top - (d.height - r.height) / 2;
  if (r.left < d.left || r.right > d.right) desk.scrollLeft += r.left - d.left - (d.width - r.width) / 2;
}
function writeOnCanvas(ev) {
  const hit=ev.target.closest(".piece")?.dataset.id;
  if(hit&&sel.length>1&&sel.includes(hit))select([hit]);
  const x = selected();
  if(x?.widget22&&ev.target.closest(".piece")&&!x.lock){form.querySelector(".editBlock22 input")?.focus();return}
  if(x?.panel&&ev.target.closest(".piece")&&!x.lock&&x.panel!=="labfold")return editPanel();
  if (!x || !ev.target.closest(".piece") || x.lock) return;
  const editor = form.querySelector("textarea");
  if (!editor) return;
  if (x.action || x.control) {
    editor.focus();
    editor.select();
    return;
  }
  const r = node(x).getBoundingClientRect(),
    l = layout(p, bp);
  const input = document.createElement("textarea");
  input.value = label21(x);
  input.id = "onCanvas";
  input.setAttribute("aria-label", "Sửa ngay trên trang");
  input.maxLength = 2000;
  const size = clamp(l.boxes[x.id].size * scale, 15, 82);
  const w = Math.min(innerWidth - 12, Math.max(170, r.width + 12)),
    h = Math.min(innerHeight / 2, Math.max(size * 1.6, r.height + 10));
  Object.assign(input.style, {
    left: clamp(r.left - 6, 6, innerWidth - w - 6) + "px",
    top: clamp(r.top - 5, 6, innerHeight - h - 6) + "px",
    width: w + "px",
    height: h + "px",
    fontSize: size + "px",
    fontFamily: x.font,
    fontWeight: x.weight,
    color: x.fg,
    background: x.bg || (x.fg === "#ffffff" ? "#28292c" : "#ffffff"),
    textAlign: x.align,
  });
  let cancelled = false;
  input.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      cancelled = true;
      input.blur();
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      input.blur();
    }
  };
  input.onblur = () => {
    let next = input.value;
    input.remove();
    if (!cancelled && next !== label21(x) && p.items.includes(x)) {
      record();
      x.text = next;
      node(x).querySelector(".face").innerHTML = face(x, p);
      editor.value = next;
      if(p.auto||x.auto)draw();
      toolbar();
      save();
    }
  };
  document.body.append(input);
  input.focus();
  input.select();
}
function attachToTarget(a, e) {
  let target = e.target.closest(".piece");
  if (!target) return false;
  let x = p.items.find((v) => v.id === target.dataset.id);
  if (!x || x.lock || e.altKey) return false;
  if ((a.type === "title" || a.type === "text") && x.type === "button" && !x.action) {
    commit(() => {
      x.text = a.text;
      sel = [x.id];
    });
    toast("Đã đổi chữ trên nút · Giữ Alt khi thả để tạo lớp riêng");
    return true;
  }
  if (a.type === "paint" && ["shape", "button"].includes(x.type)) {
    commit(() => {
      x.gradient = a.gradient;
      x.material = "none";
      sel = [x.id];
    });
    toast("Đã phủ nền lên lớp · Giữ Alt để đặt nền cho cả vùng");
    return true;
  }
  return false;
}
