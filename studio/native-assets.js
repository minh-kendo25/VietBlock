const controlNames = {
  segments: "Nhóm lựa chọn",
  range: "Thanh trượt",
  meter: "Tiến độ",
  checkbox: "Đánh dấu",
  textarea: "Nhập nhiều dòng",
  select: "Danh sách chọn",
  date: "Chọn ngày",
  details: "Thu gọn",
};
Object.entries(DATA.parts).forEach(([i, row]) => {
  const native = row.native,
    a = stock[i];
  if (!native) return;
  if (native.font) a.font = native.font;
  if (native.border) a.border = native.border;
  if (native.shadow) a.material = "shadow";
  if (native.kind === "button" && native.toggle) a.action = "toggle";
  if (native.kind === "search") a.action = "search";
  if (native.kind === "text") return;
  if (native.kind === "button") return;
  const label = controlNames[native.kind];
  if (!label) {
    a.inputKind = native.kind;
    return;
  }
  a.native = native;
  a.type = "control";
  a.control = native.kind;
  a.name = label + " · " + DATA.sources[row.refs[0]][0];
  a.tags = norm(
    [
      a.tags,
      a.name,
      "dieu khien",
      native.kind,
      native.kind === "segments"
        ? "tab menu tuy chon"
        : native.kind === "range"
          ? "slider keo"
          : native.kind === "meter"
            ? "progress"
            : native.kind === "details"
              ? "faq accordion"
              : "",
    ].join(" "),
  );
  a.text = native.choices ? native.choices.join("\n") : native.label || DATA.sources[row.refs[0]][0];
  a.w =
    native.kind === "segments"
      ? Math.min(740, Math.max(300, a.text.length * 10 + native.choices.length * 22))
      : native.kind === "details"
        ? 470
        : 300;
  a.h = { textarea: 112, details: 168, checkbox: 48, range: 62, meter: 60 }[native.kind] || 54;
  a.size = 15;
  a.radius = 12;
  a.fg = "#21232b";
  a.bg = "#f0f1f5";
  a.accent = native.bg && native.bg !== "#ffffff" && native.bg !== "#000000" ? native.bg : "#e74d1d";
  a.radius = 12;
  a.weight = 600;
  a.border = "";
  a.material = "none";
  if (native.kind === "details") a.detail = native.value;
  if (native.kind === "meter") a.percent = clamp(native.value, 0, 100);
});
function nativeThumb(a) {
  const c = a.control,
    items = a.text.split("\n");
  let html =
    c === "segments"
      ? items
          .map(
            (t, i) =>
              '<b style="max-width:48px;background:' + (i ? "transparent" : "#fff") + '">' + esc(t) + "</b>",
          )
          .join("")
      : c === "meter" || c === "range"
        ? '<div class="nt-track"><i style="width:' +
          (c === "range" ? 56 : a.percent) +
          "%;background:" +
          a.accent +
          '"></i>' +
          (c === "range" ? "<b></b>" : "") +
          "</div>"
        : c === "checkbox"
          ? "☑ " + esc(a.text.slice(0, 12))
          : c === "date"
            ? "12 / 06 / 2027"
            : c === "select"
              ? esc(items[0].slice(0, 11)) + "　⌄"
              : c === "details"
                ? esc(a.text.slice(0, 11)) + "　＋"
                : "Viết nội dung...";
  return '<div class="thumb"><div class="nt-chip">' + html + "</div></div>";
}
