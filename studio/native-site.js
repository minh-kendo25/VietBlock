function nativeFace(x) {
  const c = x.control,
    label = esc(x.text),
    tags = x.text.split("\n").filter(Boolean),
    data = x.native || {};
  const cap = () => "<span>" + label + "</span>";
  if (c === "segments")
    return (
      '<div class="vb-choices" role="group" aria-label="' +
      esc(x.name) +
      '">' +
      tags
        .map(
          (t, i) =>
            '<button type="button" aria-pressed="' +
            (i === Math.min(tags.length - 1, data.current || 0)) +
            '">' +
            esc(t) +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  if (c === "range")
    return (
      '<label class="vb-range">' +
      cap() +
      "<output>" +
      data.value +
      '</output><input aria-label="' +
      label +
      '" type="range" min="' +
      data.min +
      '" max="' +
      data.max +
      '" step="' +
      data.step +
      '" value="' +
      data.value +
      '"></label>'
    );
  if (c === "meter")
    return (
      '<label class="vb-range">' +
      cap() +
      "<output>" +
      x.percent +
      '%</output><progress max="100" value="' +
      x.percent +
      '"></progress></label>'
    );
  if (c === "select")
    return (
      '<select aria-label="' +
      esc(x.name) +
      '">' +
      tags
        .map((t, i) => "<option " + (i === data.current ? "selected" : "") + ">" + esc(t) + "</option>")
        .join("") +
      "</select>"
    );
  if (c === "checkbox")
    return (
      '<label class="vb-mark"><input type="checkbox" ' +
      (data.checked ? "checked" : "") +
      ">" +
      label +
      "</label>"
    );
  if (c === "date") return '<input type="date" aria-label="' + label + '">';
  if (c === "textarea") return '<textarea aria-label="' + label + '" placeholder="' + label + '"></textarea>';
  if (c === "details")
    return "<details><summary>" + label + "</summary><p>" + esc(x.detail) + "</p></details>";
  return "";
}
function nativeConnect(x, f) {
  if (x.control === "segments")
    f.querySelectorAll("button").forEach(
      (el) =>
        (el.onclick = () =>
          f.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === el)))),
    );
  if (x.control === "range")
    f.querySelector("input").oninput = (e) => {
      f.querySelector("output").value = e.target.value;
    };
}
