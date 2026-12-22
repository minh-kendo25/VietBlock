import { strToU8 } from "fflate";
import { layout } from "./grid.mjs";
import { downloadPage } from "./download";
import { en, t, type Meta } from "./preferences";
import type { Template } from "./page";

export function saveBlob(name: string, content: Blob | string) {
  const a = document.createElement("a");
  const url = URL.createObjectURL(
    typeof content === "string"
      ? new Blob([content], { type: "text/plain;charset=utf-8" })
      : content,
  );
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function describe(page: Template, labels: Record<string, string>) {
  const cells = layout(page.sections, page.cells, page.wide);
  const rows = cells.map(({ id, at, size }, i) => {
    const position = page.cells
      ? t("Hàng ", "Row ") +
        ((at >> 1) + 1) +
        (size === 2
          ? t(", cả hàng", ", full width")
          : at % 2
            ? t(", phải", ", right")
            : t(", trái", ", left"))
      : String(i + 1);
    return position + " — " + labels[id] + " (" + id + ")";
  });
  return [
    t(
      "Dựng trang React + TypeScript đáp ứng trên máy tính và điện thoại. Dùng các block VietBlock từ mã nguồn kèm theo hoặc VietBlock MCP.",
      "Build a responsive React + TypeScript page. Use VietBlock components from the supplied source or VietBlock MCP.",
    ),
    page.name + " · " + page.title + "\n" + page.intro,
    t("Bìa", "Cover") +
      " " +
      page.layout +
      " · " +
      page.theme +
      " · " +
      page.palette.join(" / "),
    page.cells
      ? t(
          "Chia 2 cột bằng nhau. Giữ đúng vị trí, xếp dọc theo hàng trên điện thoại.",
          "Use two equal columns. Preserve positions and stack in reading order on phones.",
        )
      : t(
          "Xếp các phần theo thứ tự từ trên xuống.",
          "Stack the sections vertically in this order.",
        ),
    ...rows,
    ...(page.wording
      ? [
          t(
            "Nội dung đã chỉnh (giữ nguyên kiểu chữ)",
            "Edited text (keep existing typography)",
          ),
          JSON.stringify(page.wording),
        ]
      : []),
    t(
      "Giữ nội dung tiếng Việt, hiệu ứng và tương tác. Với shop, nối giỏ hàng → đặt hàng → theo dõi bằng dữ liệu mẫu. Không gửi giao dịch thật. Dùng ảnh tham chiếu nếu có.",
      "Retain Vietnamese copy, motion and interactions. Connect cart, checkout and tracking for shop using mock data only. Refer to the image if supplied.",
    ),
  ].join("\n");
}
async function file(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw Error(path);
  return response.text();
}
async function html(page: Template, labels: Record<string, string>) {
  const root = "/pages/" + page.id + "/";
  const svg = async (name: string) =>
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(await file(root + name + ".svg"));
  const [js, css, art, images, license] = await Promise.all([
    file("/pages/player.js"),
    file("/pages/player.css"),
    svg("cover"),
    Promise.all(
      (page.sections.includes("shop") ? (page.products ?? []) : []).map(
        (_, i) => svg("item-" + i),
      ),
    ),
    file("/LICENSE"),
  ]);
  const data = JSON.stringify({
    page: { ...page, images },
    art,
    labels,
  }).replaceAll("<", "\\u003c");
  return (
    '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    page.name
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;") +
    "</title><style>" +
    css +
    '</style><div id="root"></div><script id="model" type="application/json">' +
    data +
    "</script><script>" +
    js.replace(/<\/script/gi, "<\\/script") +
    "</script><!-- " +
    license.replaceAll("--", "—") +
    " --></html>"
  );
}

export async function picture(root: HTMLElement, type: string) {
  const { toCanvas } = await import("html-to-image");
  await document.fonts.ready;
  const width = root.offsetWidth,
    height = root.offsetHeight;
  if (!width || !height) throw Error("No preview");
  const canvas = await toCanvas(root, {
    width,
    height,
    pixelRatio: Math.min(
      1.35,
      12000 / height,
      Math.sqrt(12000000 / (height * width)),
    ),
    style: { zoom: "1", transform: "none", margin: "0" },
    filter: (node) =>
      !(node instanceof Element && node.matches(".edit-mask,.empty-slot")),
  });
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, 0.94),
  );
  if (!blob) throw Error("Image capture failed");
  return blob;
}
export async function output(
  format: string,
  page: Template,
  labels: Record<string, string>,
  meta: Meta,
  root: HTMLElement,
) {
  const prompt = describe(page, labels);
  const data = JSON.stringify(
    { page, labels, language: en ? "en" : "vi" },
    null,
    2,
  );
  const name = "vietblock-" + page.id + ".";
  if (format === "json") return saveBlob(name + "json", data);
  if (format === "txt") return saveBlob(name + "txt", prompt);
  if (format === "html")
    return saveBlob(name + "html", await html(page, labels));
  if (format === "zip")
    return downloadPage(page, labels, meta, {
      "prompt.txt": strToU8(prompt),
      "layout.json": strToU8(data),
    });
  const blob = await picture(
    root,
    format === "jpg" ? "image/jpeg" : "image/png",
  );
  if (format === "ai")
    return downloadPage(page, labels, meta, {
      "prompt.txt": strToU8(prompt),
      "layout.json": strToU8(data),
      "reference.png": new Uint8Array(await blob.arrayBuffer()),
    });
  saveBlob(name + format, blob);
}
