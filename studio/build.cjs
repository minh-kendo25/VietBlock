const fs = require("fs"),
  path = require("path"),
  vb = "../",
  read = (f) => fs.readFileSync(f, "utf8").trim();
// Both the regular build and the offline download use the same Studio sources.
process.chdir(__dirname);
const ziplib = read(vb + "node_modules/fflate/umd/index.js");
const object = require("esbuild").buildSync({
  entryPoints: ["object.js"], bundle: true, minify: true, write: false,
  format: "iife", platform: "browser", target: "es2020"
}).outputFiles[0].text;
const luc = require("lucide-react"),
  R = require("react"),
  renderIcon = require("react-dom/server").renderToStaticMarkup;
const icons = {};
for (const key of "ArrowLeft Info Orbit Plane Store Package Gem Clapperboard UserRound Camera Leaf TrainFront Trophy Wrench Shirt GraduationCap Newspaper Utensils AlignStartVertical AlignCenterVertical AlignEndVertical AlignStartHorizontal AlignCenterHorizontal AlignEndHorizontal AlignHorizontalSpaceAround AlignVerticalSpaceAround MousePointer2 Maximize Undo2 Redo2 Monitor Smartphone Tablet Download Play Pause ChevronDown ChevronRight Plus X Check Search Menu Bell UserRound ShoppingBag Heart Globe Mail ArrowUpRight ArrowUp ArrowDown ArrowRight AlignLeft AlignRight AlignCenter Layers3 SlidersHorizontal Copy Trash2 LockKeyhole LockKeyholeOpen Image Upload Box Type Square MousePointerClick Sparkles PanelsTopLeft PanelTop PanelBottom PanelLeft Sun Moon Save FolderOpen FileCode2 FileJson FileArchive WandSparkles Zap RotateCw Eye EyeOff GripVertical Instagram Facebook Github Linkedin Send Phone MapPin Aperture Orbit Command Hexagon Star MoveUp MoveDown Minus Palette PanelRightClose FilePlus2 Ellipsis Grid2x2 MessageCircle Cloud CheckCheck CircleHelp Bookmark Link2 LayoutTemplate Pencil Lightbulb Shapes Move Focus".split(
  " ",
)) {
  if (luc[key]) icons[key] = renderIcon(R.createElement(luc[key], { size: 18, strokeWidth: 1.8 }));
}
Object.assign(icons,Object.fromEntries(Object.entries({
 Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.5" cy="6.5" r=".55"/>',
 Facebook:'<path fill="currentColor" stroke="none" d="M14 22v-9h3l.6-3.5H14V7.7C14 6 15 5 16.7 5H18V2.2Q16.8 2 15 2 10 2 10 7v2.5H7V13h3v9Z"/>',
 Linkedin:'<circle cx="5" cy="5" r="1.7"/><path d="M3.5 9h3v12h-3zm7 0h3v2c3-4 7-2.2 7 2V21h-3v-7c0-3-4-3-4 0v7h-3z"/>',
 Github:'<path d="M9 22v-3c-3 .6-4 0-5-2m11 5v-4l-1-1c5-.5 7-3 7-7 0-1-.3-2-1.5-3 .5-1 .5-2 .2-4-2 .3-3.5 1-4.5 2a16 16 0 0 0-6.4 0C7.5 4 6 3.3 4.3 3 4 5 4 6 4.5 7 3.3 8 3 9 3 10c0 4 2 6.5 7 7l-1 1"/>'
}).map(([n,s])=>[n,icons[n]||'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>'])));
const library = JSON.parse(read("library.json")),
  unique = new Map();
for (let e of library) {
  for (let part of e.parts) {
    let { value, type, fg, bg, size, radius, weight } = part;
    if (
      type === "icon" &&
      /<(?!\/?(?:svg|g|path|rect|circle|line|ellipse|polyline|polygon|title|desc)\b)/i.test(value)
    )
      continue;
    if (type === "paint" && /[;{}<>]/.test(value)) continue;
    if (
      /^(?:#?MC\d+|HD-\d+|\d[\d\s.\-:/%+,]*|Nguyễn Minh Anh|Demo|Mẫu)$/iu.test(value) &&
      e.parts.some((q) => ["paint", "icon"].includes(q.type))
    )
      continue;
    const key = [type, value, fg, bg, size, radius, weight].join("|");
    if (!unique.has(key)) unique.set(key, { type, value, fg, bg, size, radius, weight, refs: [] });
    unique.get(key).refs.push(e.id);
  }
}
const parts = [...unique.values()],
  sources = Object.fromEntries(
    library.map(({ id, name, en, category }) => [
      id,
      [
        name,
        en,
        category,
        "sources/" + id + ".json",
      ],
    ]),
  );
const n = new Set(parts.flatMap((p) => p.refs)).size;
console.log(n, "sources", parts.length, "distinct variants");
if (n !== 483) throw Error("Missing sources");
const controls = JSON.parse(read("controls.json"));
for (const part of parts) {
  if (part.type !== "button" && part.type !== "input") continue;
  const found = controls[part.refs[0]].find(
    (c) => c.label === part.value && (part.type === "button" ? c.kind === "button" : c.kind !== "button"),
  );
  if (found) part.native = found;
}
const extended = new Map();
for (const [id, items] of Object.entries(controls)) {
  for (const item of items) {
    if (
      !["select", "segments", "details", "range", "date", "meter", "checkbox", "textarea"].includes(item.kind)
    )
      continue;
    if (parts.some((a) => a.native === item && a.refs.includes(id))) continue;
    const key = JSON.stringify(item);
    if (!extended.has(key))
      extended.set(key, {
        type: "control",
        value: item.label || sources[id][0],
        fg: "#15151a",
        bg: "",
        radius: 12,
        weight: 600,
        size: 15,
        native: item,
        refs: [],
      });
    if (!extended.get(key).refs.includes(id)) extended.get(key).refs.push(id);
  }
}
parts.push(...extended.values());
console.log("enriched", parts.length);
let font = "";
for (let w of [400, 600, 800])
  font +=
    "@font-face{font-family:VB;font-weight:" +
    w +
    ";src:url(data:font/woff2;base64," +
    fs.readFileSync(vb + "src/assets/fonts/vb-sans-" + w + ".woff2").toString("base64") +
    ') format("woff2")}';
font+='@font-face{font-family:VSerif;font-weight:600;src:url(data:font/woff2;base64,'+fs.readFileSync(vb+'src/assets/fonts/vb-serif-600.woff2').toString('base64')+') format("woff2")}';
let licenses = [vb+'src/assets/fonts/NotoSerif-OFL.txt',
  vb + "LICENSE",
  vb + "src/assets/fonts/BeVietnamPro-OFL.txt",
  vb + "node_modules/three/LICENSE",
  vb + "node_modules/fflate/LICENSE",
  vb + "node_modules/lucide-react/LICENSE",
]
  .map(read)
  .join("\n\n");
const pics = {},covers={};
for(const [i,file] of fs.readdirSync('photos').filter(n=>n.endsWith('.webp')).sort().entries()){
  pics[['peak','sun','lake','sand','sea'][i]]='data:image/webp;base64,'+fs.readFileSync('photos/'+file).toString('base64');
  licenses+='\nPhoto via Unsplash https://images.unsplash.com/photo-'+file.slice(0,-5);
}
licenses+='\nMaterials Variants Shoe © 2021 Shopify, Midnight variant extracted from https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe CC BY 4.0 https://creativecommons.org/licenses/by/4.0/';
const covers21 = {};
const languages = ["vi", "en", "ja", "ko", "zh"];
for (const lang of languages) {
  const folder = path.join("covers", lang);
  const previews = lang === "vi" ? covers : (covers21[lang] = {});
  for (const file of fs.readdirSync(folder).filter(f => f.endsWith(".webp")).sort()) {
    const key = path.basename(file, ".webp");
    const bytes = fs.readFileSync(path.join(folder, file));
    if (bytes.toString("ascii", 8, 12) !== "WEBP") throw Error("Invalid cover " + file);
    previews[key] = (lang === "vi" ? "data:image/webp;base64," : "") + bytes.toString("base64");
  }
  if (Object.keys(previews).length !== 130 || Object.keys(covers).some(k => !(k in previews))) {
    throw Error("Incomplete gallery for " + lang);
  }
}
const renders={};for(const file of fs.readdirSync(".").filter(f=>/^render-\w+\.webp$/.test(f)))renders[file.slice(7,-5)]="data:image/webp;base64,"+fs.readFileSync(file).toString("base64");
for(const key of ['lo','grid','nau','may','bao','face','album','mode','minh','dial','opal','paper','jet','bun','stylex','orbit'])if(fs.existsSync('editorial-'+key+'.webp'))pics[key]='data:image/webp;base64,'+fs.readFileSync('editorial-'+key+'.webp').toString("base64");
licenses+='\nVietBlock Studio 8 · Portrait for Dấu sáng and Editorial art for Lò Nhỏ, Góc Kiến trúc, Nâu rang, Mây & An, Trạm Đọc generated using OpenAI ImageGen.';
licenses+='\nGió mùa · Original fashion triptych generated with OpenAI ImageGen for VietBlock.';
licenses+='\nVietBlock Studio 12 · Portrait, radio, jewelry and floating market photographs created with OpenAI ImageGen.';
licenses+='\nVietBlock Studio 13 · Illustrative imagery for Orbit, Đường băng, Tầng mây and Bún Bay created with OpenAI ImageGen.';
const extra=(files)=>files.filter(f=>fs.existsSync(f)).map(f=>{
 const s=read(f);
 return ["units23.css","units23.js","events23.js"].includes(f)?"/*unit23:start*/\n"+s+"\n/*unit23:end*/":s
}).join("\n");
const tiny={};
for(const file of fs.readdirSync(".").filter(f=>/^tile-[a-z]+\.webp$/.test(f)))tiny[file.slice(5,-5)]="data:image/webp;base64,"+fs.readFileSync(file).toString("base64");
const records14=JSON.parse(read('catalog14.json'));
for(const key of [...Object.keys(records14),"jet","orbit","opal","paper","minh","dial","bun","stylex"])if(fs.existsSync('art15-'+key+'.webp'))pics[key]='data:image/webp;base64,'+fs.readFileSync('art15-'+key+'.webp').toString('base64');
licenses+='\nVietBlock Studio · 35 high-resolution editorial images generated with OpenAI ImageGen. Original procedural illustrations by VietBlock.';
const data = {covers21,tiny,atlasPlate:"data:image/webp;base64,"+fs.readFileSync("atlas-plate.webp").toString("base64"),pics,covers,renders,poster:"data:image/webp;base64,"+fs.readFileSync("shoe.webp").toString("base64"),
  shoe: "data:model/gltf-binary;base64," + fs.readFileSync("midnight.glb").toString("base64"),
  object,
  ziplib: ziplib,
  icons,
  sources,
  parts,
  licenses,
  css: font + read("site.css")+read("panels.css")+extra(["atlas.css","original-scenes.css","fresh.css","edition.css","stories.css","lab.css","trims.css","six.css","edition12.css","mobile12.css","scene13.css","mobile13.css","scene14.css","widgets22.css","motion22.css","units23.css"]),
  runtime: extra(["content21.js","widgets22.js","units23.js","events23.js","six-svg.js","six-canvas.js","six-live.js","live12.js","events12.js","scene13.js","draw14.js","live14.js","motion15.js","adaptive.js","panel-fields.js","landscape.js","lab-live.js","stories-scenes.js","atlas.js","original-scenes.js","fresh-scenes.js","edition.js"])+"\n"+read("panels.js")+"\n"+read("native-site.js") + "\n" + read("flow.js")+"\n"+read("site.js"),
};
const pack = (v) => JSON.stringify(v).replaceAll("<", "\\u003c");
function render(data) {
  return read("shell.html")
  .replace("/*STYLES*/", () => data.css + read("edit.css")+read("theme.css")+extra(["shelf.css","picker.css","surface.css","studio9.css","studio10.css","portal13.css","ui16.css","community17.css","invite17.css","language18.css","studio22.css","studio23.css"]))
  .replace("<!--LOGO-->", () => read(vb + "dist/vietblock.svg"))
  .replace("/*APP*/", () =>
    [
      ziplib,
      "const DATA=" + pack(data),
      data.runtime.replace("/*records14*/{}",()=>pack(records14)).replace("/*copy21*/{}",()=>pack(require("./pack21.cjs"))),
      read("assets.js"),
      read("native-assets.js"),
      read("examples.js"),read("templates.js"),read("collection.js"),read("first-screen.js"),extra(["fresh.js","stories.js","art-web.js","six-sites.js","edition12.js","edition13.js","edition14.js"]),read("edges.js"),
      read("app.js"),
      read("gestures.js"),
      read("workflow.js"),
      read("export.js"),
      read("studio.js"),read("words16.js").replace(/`;$/,()=> "\n"+read("words22.txt")+"`;"),read("names19.js"),read("labels19.js"),read("blocks20.js"),read("kinetics20.js"),read("ui16.js"),read("language18.js"),"const blockTotal17=Object.keys(DATA.sources).length",require("./bundle17.cjs")(),read("portal13.js"),read("gallery.js"),extra(["picker.js","entrance.js","surface.js","align.js","edit-panels.js","arrange10.js","review10.js","style10.js","vault.js","lab22.js","catalog23.js","shelf22.js","studio22.js","compose23.js","layers23.js"]),read("media.js"),"setup16();boot()",
    ]
      .join(";\n")
      .replaceAll("</script", "<\\/script"),
  )
  .replace("<!--3D-->", "");
}

function writeWeb() {
  const out = path.join(vb, "dist/studio");
  fs.mkdirSync(path.join(out, "media"), { recursive: true });
  fs.cpSync("covers", path.join(out, "covers"), { recursive: true });
  // Keep large assets out of the initial gallery. The editor still embeds its
  // resources when saving projects or exporting an independent website.
  function asset(name, value) {
    const bytes = Buffer.from(value.slice(value.indexOf(",") + 1), "base64");
    fs.writeFileSync(path.join(out, "media", name), bytes);
    return "/studio/media/" + name;
  }
  const media = Object.fromEntries(Object.entries(pics).map(([k, v]) => [k, asset(k + ".webp", v)]));
  const page = render({
    ...data, covers21: null, covers: {}, pics: media,
    shoe: asset("midnight.glb", data.shoe)
  });
  const start = page.indexOf("<script>");
  const end = page.lastIndexOf("</script>");
  if (start < 0 || end < 0) throw Error("Invalid Studio script");
  const js = page.slice(start + 8, end);
  const script = "studio-" + require("node:crypto").createHash("sha256").update(js).digest("hex").slice(0, 14) + ".js";
  fs.writeFileSync(path.join(out, script), js);
  const metadata = read("../src/site.html").match(/<meta name="google-site-verification"[^>]*>/g);
  if (!metadata?.length) throw Error("Missing Search Console verification");
  const index = (page.slice(0, start) + '<script defer src="/studio/' + script + '">' + page.slice(end))
    .replace("</head>", `
      <link rel="canonical" href="https://vietblock.io.vn/">
      <meta name="theme-color" content="#101012">
      ${metadata.join("\n      ")}
      <meta property="og:site_name" content="VietBlock">
      <meta property="og:title" content="VietBlock Studio · 130 mẫu web mã nguồn mở">
      <meta property="og:url" content="https://vietblock.io.vn/">
      <meta property="og:type" content="website">
      <meta property="og:description" content="Chọn mẫu web hoặc ghép từng phần theo ý bạn rồi tải về dưới dạng HTML hoặc React.">
      <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","name":"VietBlock","alternateName":"VietBlock Studio","url":"https://vietblock.io.vn/"}</script>
      <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 64x64">
      <link rel="icon" href="/vietblock.svg" type="image/svg+xml">
      <link rel="apple-touch-icon" href="/vietblock-icon.png">
      <script defer src="/site-analytics.js"></script>
    </head>`)
    .replace("<body>", `<body>
      <section id="studio-start" style="position:fixed;inset:0;z-index:9999;overflow:auto;background:#101012;color:#f7f6f3;padding:8vw;font:1.1rem/1.55 system-ui">
        <h1>VietBlock Studio</h1>
        <p>Chọn mẫu web mà bạn thích hoặc ghép từng phần theo ý bạn rồi tải về dưới dạng HTML hoặc React.</p>
        <p>Chỉnh đầu trang, nội dung và chân trang. Xem trước trên máy tính, máy tính bảng và điện thoại.</p>
        <p>130 mẫu mã nguồn mở · 26 chủ đề · 5 ngôn ngữ</p>
        <nav style="color:#ff905d"><a href="/?mau=an" style="color:inherit">Xem trang mẫu</a> · <a href="/?tool=new" style="color:inherit">Tạo trang trắng</a> · <a href="https://github.com/minh-kendo25/VietBlock" style="color:inherit">GitHub</a></nav>
        <noscript>Bật JavaScript để mở trình thiết kế.</noscript>
      </section>`);
  fs.writeFileSync(path.join(vb, "dist/index.html"), index);
  fs.writeFileSync(path.join(out, "LICENSES.txt"), licenses);
  console.log("Studio web: 130 templates in 5 languages");
}

if (require.main !== module) {
  module.exports = render(data);
} else if (process.argv.includes("--web")) {
  writeWeb();
} else {
  fs.mkdirSync("../dist/downloads", { recursive: true });
  fs.writeFileSync("../dist/downloads/VietBlock Studio.html", render(data));
  console.log("Studio offline: dist/downloads/VietBlock Studio.html");
}
