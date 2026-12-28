import { pages } from "../src/pages/pages.mjs";

const escape = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (p) => `<li><a href="/pages/${escape(p.id)}/">${escape(p.name)}</a> · ${escape(p.category[0])}</li>`;

// Ship a readable first document even when the interactive bundle cannot load.
// Only link canonical routes, never a saved composition or an edit session.
function contents(p) {
  if (!p) return `<h1>Trang mẫu React</h1>
    <p>Chọn một trang để thử tương tác, ghép các phần giao diện và tải mã nguồn React.</p>
    <ul>${pages.map(link).join("\n")}</ul>`;

  const pos = pages.indexOf(p);
  const next = pages.slice(pos + 1).concat(pages.slice(0, pos));
  const related = next.filter(q => q.group === p.group)
    .concat(next.filter(q => q.group !== p.group)).slice(0, 3);
  return `<article>
    <a href="/pages/">Kho trang mẫu React</a>
    <h1>${escape(p.name)}</h1>
    <p>${escape(p.category[0])} · ${escape(p.intro)}</p>
    <h2>${escape(p.chapter.title)}</h2>
    <p>${escape(p.chapter.first)}</p><p>${escape(p.chapter.last)}</p>
  </article>
  <nav aria-label="Khám phá thêm"><h2>Xem thêm các mẫu khác</h2>
    <ul>${related.map(link).join("")}</ul>
  </nav>`;
}

export function templateHtml(p, origin) {
  const title = (p ? p.name + " · Mẫu web React" : "Trang mẫu React") + " | VietBlock";
  const intro = p?.intro ?? "Dùng thử các trang web React, phối lại từng phần và tải mã nguồn.";
  const canonical = origin + (p ? p.id + "/" : "");
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(intro)}">
<link rel="canonical" href="${escape(canonical)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(intro)}">
<meta property="og:url" content="${escape(canonical)}">
<link rel="icon" href="/vietblock.svg"><link rel="stylesheet" href="/catalog.css">
<script defer src="/site-analytics.js"></script></head>
<body data-page="${escape(p?.id ?? "")}"><div id="root">
<main class="vb-start">
  <nav><a href="/">VietBlock</a> · <a href="/studio/">Studio</a></nav>
  ${contents(p)}
  <noscript>Bật JavaScript để thử tương tác và tải mã nguồn.</noscript>
</main>
</div><script type="module" src="/catalog.js"></script></body></html>`;
}
