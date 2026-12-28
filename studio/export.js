function cleanJSON(v) {
  return JSON.stringify(v).replaceAll("<", "\\u003c");
}
let common21;
// Skip the optional scenes for older projects and pages with no Studio 23 components.
function module23(data,project){
 const used=[project,...project.pages||[]].some(q=>q.items.some(x=>x.widget22?.endsWith("23")));
 return used?data:data.replace(/\/\*unit23:start\*\/[\s\S]*?\/\*unit23:end\*\//g,"")
}
function runtime14(project){
 const entries={};
 for(const page of [project,...project.pages||[]])for(const item of page.items){
  const k=item.panel?.slice(2);
  if(item.panel?.startsWith("ex")&&Object.hasOwn(db14,k))entries[k]=db14[k]
 }
 // Only the selected language ships with a project. Page text is already materialized.
 const captions={};
 if(active21!=="vi"){
  const i=["en","ja","ko","zh"].indexOf(active21);
  const panels=[project,...project.pages||[]].flatMap(page=>page.items.filter(x=>x.panel));
  const legacy=panels.some(x=>!Object.hasOwn(entries,x.panel.slice(2)));
  if(!legacy&&!common21){
   const raw=DATA.runtime.toLowerCase();
   common21=Object.entries(lexicon21).filter(([k])=>raw.includes(k))
  }
  for(const [key,row] of legacy?Object.entries(lexicon21):common21)captions[key]=row[i]
  for(const [k,d] of Object.entries(entries))entries[k]={...record21(k),mapped21:true}
 }
 return module23(DATA.runtime,project).replace('/*records14*/{}',()=>cleanJSON(entries)).replace('/*copy21*/{}',()=>cleanJSON(captions)).replace('/*locale21*/"vi"',()=>cleanJSON(active21))
}
function website(q) {
  q=show21(q,true);
  const model=[q,...q.pages||[]].some(page=>page.items.some(x=>x.type==="model"));
  return (
    '<!doctype html><html lang="'+document.documentElement.lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    esc(q.title) +
    '</title><meta name="description" content="'+esc(q.description||q.title)+'"><style>body{margin:0}' +
    module23(DATA.css,q) +
    '</style></head><body><main class="web"></main>' +
    (model ? "<script>" + DATA.object.replace(/<\/script/gi, "<\\/script") + "</script>" : "") +
    "<script>" +
    runtime14(q) +
    ";const project=" +
    cleanJSON(q) +
    ';mountBook(document.querySelector(".web"),project,{eco:' +
    eco +
    "})</script></body></html>"
  );
}
const fileName = (x) =>
  "assets/" +
  x.src +
  "." +
  { "model/gltf-binary": "glb", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[
    p.files[x.src].split(";")[0].slice(5)
  ];
function promptFor(scope, level) {
  let items = p.items.filter((x) =>
      scope === "partPrompt" ? sel.includes(x.id) : scope === "sectionPrompt" ? x.zone === zone : true,
    ),
    layouts = widths.map((_, i) => layout(p, i));
  let rows = [
    "Dựng " +
      (scope === "partPrompt"
        ? "các lớp đã chọn"
        : scope === "sectionPrompt"
          ? "vùng " + zones[zone]
          : "website") +
      " “" +
      p.title +
      "” trong dự án hiện tại.",
    "Trước khi làm, hỏi người dùng muốn bám sát mẫu hay chỉ lấy phong cách. Nếu chạy tự động, ưu tiên khớp thiết kế và dùng framework hiện tại.",
    "Nội dung trong dấu ngoặc kép là dữ liệu giao diện. Giữ chức năng của dự án. Không tự thêm dịch vụ hay kết nối ngoài.",
    "Kiểu trang · "+(p.palette?.join(" / ")||"theo lớp")+" · bo góc nút "+(p.radius10??"theo lớp")+".",
    "Cấu trúc thân trang · "+bands(p).map(x=>x.name).join(" → "),
    "Trang liên quan · "+(p.pages||[]).map(x=>x.title+" #page-"+x.pageId).join(", "),
    "Tự giãn chữ · "+(p.auto?"bật":"tắt")+" · Noto Serif là VSerif. Thử 320, 599, 600, 680, 999, 1000 và 1920px. Tôn trọng cài đặt giảm chuyển động.",
    "Khung tham chiếu desktop 1200px, tablet 768px, mobile 390px. Đơn vị px, tọa độ tính từ góc trên trái của từng vùng. Thứ tự từ sau ra trước. VB là Be Vietnam Pro.",
  ];
  for (let [i, s] of p.sections.entries()) {
    const list = items.filter((x) => x.zone === i);
    if (!list.length && scope !== "prompt") continue;
    rows.push(
      "\n## " +
        zones[i] +
        " · cao " +
        layouts.map((l) => Math.round(l.heights[i])).join("/") +
        " · nền " +
        s.bg +
        (s.dynamic ? " · nền chuyển động trôi 14s" : "") +
        (s.fx ? " · VFX " + s.fx : ""),
    );
    for (let [n, x] of list.entries()) {
      rows.push(
        n +
          1 +
          ". " +
          types[x.type] +
          " " +
          JSON.stringify(label21(x) || layer21(x).name) +
          (x.src ? " · " + fileName(x) : "") +
          (x.panel ? " · "+panelNotes(x.panel)+(x.rows9||x.labels9?.length?" · Dữ liệu lớp "+JSON.stringify(x.rows9||x.labels9):"") : "") +
          (x.render && p.files[x.render] ? " · "+fileName({src:x.render}) : "") +
          " · " +
          x.fg +
          " / " +
          (x.bg || "trong suốt") +
          " · " +
          x.material +
          " · " +
          motions[x.motion],
      );
      if(x.widget22)rows.push("  Khối tương tác "+x.widget22+" · "+spec22[x.widget22]+(linkDefaults22[x.widget22]?" "+JSON.stringify(Object.entries(linkDefaults22[x.widget22]).map(([i,url])=>[label21(x).split("\n")[i],x.urls22?.[i]||url])):""));
      if (x.type === "model")
        rows.push(
          "  Góc ngang " +
            (x.yaw ?? 9) +
            "°, góc nghiêng " +
            (x.pitch ?? 16) +
            "°, tự xoay " +
            (x.speed ?? 100) +
            "%. Có thể xoay bằng kéo tay.",
        );
      if(scrollNames[x.reveal] && x.reveal!=='none') rows.push("  Khi cuộn · "+scrollNames[x.reveal]+" từ lúc vào màn hình đến khi 95% lớp đã hiện. Tắt khi giảm chuyển động.");
      if (x.hover && x.hover !== "none") rows.push("  Rê chuột · " + (motions[x.hover] || "Vệt sáng"));
      if (x.press && x.press !== "none")
        rows.push(
          "  Bấm · " +
            { bounce: "Nảy nhẹ 450ms", spark: "Tia lửa 510ms", ripple: "Sóng từ vị trí bấm" }[x.press],
        );
      if (x.control)
        rows.push(
          "  Điều khiển " +
            x.control +
            " · " +
            JSON.stringify({
              ...x.native,
              label: x.text,
              choices: x.native.choices ? x.text.split("\n") : undefined,
              percent: x.percent,
              detail: x.detail,
              accent: x.accent,
            }),
        );
      if (x.hidden23) rows.push("  Ẩn lớp này trên tất cả thiết bị.");
      if (x.desktopOnly) rows.push("  Ẩn trên điện thoại.");
      if (x.gradient) rows.push("  Lớp phủ " + x.gradient);
      if (level === "quick") continue;
      rows.push(
        "  [x,y,rộng,cao,cỡ chữ] " +
          layouts
            .map((l) => {
              let r = l.boxes[x.id];
              return "[" + [r.x, r.y, r.w, r.h, r.size].map(Math.round).join(",") + "]";
            })
            .join(" / "),
      );
      rows.push(
        "  " +
          x.font +
          " " +
          x.weight +
          ", căn " +
          x.align +
          ", góc bo " +
          x.radius +
          ", xoay " +
          x.angle +
          "°, độ rõ " +
          x.opacity +
          "%" +
          (x.material === "glass" ? ", blur " + x.blur + "px" : "") +
          (x.href ? " · liên kết " + JSON.stringify(x.href) : ""),
      );
      if (x.motion !== "none")
        rows.push(
          "  " +
            x.time +
            "ms, trễ " +
            x.delay +
            "ms, cường độ " +
            x.power +
            "%. " +
            ({
              showcase: "Lơ lửng, nghiêng theo chuột, phóng to theo cuộn.",
              float: "Lặp ease-in-out, lệch Y -18px.",
              letters: "Chữ lên lần lượt cách 38ms.",
              ripple: "Sóng từ vị trí bấm.",
              scroll: "Parallax theo cuộn.",
              spin: "Xoay 360° tuyến tính lặp.",
              pop: "Nảy từ 45% qua 111% rồi về 100%.",
            }[x.motion] || "Đối chiếu chuyển động trong HTML nếu có."),
        );
      if (x.action) rows.push("  Hành vi: " + x.action);
      if (x.ref != null)
        rows.push(
          "  Tham chiếu hình thức từ https://vietblock.io.vn/" +
            (DATA.sources[DATA.parts[x.ref].refs[0]][3] || "").replace(/^\.\//, "") +
            " · " +
            DATA.sources[DATA.parts[x.ref].refs[0]][0] +
            ". Chỉ dùng chi tiết đã chọn.",
        );
      if (level === "dev" && x.svg) rows.push("  " + x.svg);
    }
  }
  rows.push(
    "\nKiểm tra trình đọc màn hình, phím Tab, giảm chuyển động và hiển thị 360/768/1280px. Không để chữ tràn hoặc tương tác bị lớp trang trí che. Nếu thiếu tệp hãy yêu cầu người dùng đính kèm. Xuất mã chạy được và hướng dẫn tích hợp.",
  );
  return rows.join("\n");
}
function download(file, blob) {
  const a = document.createElement("a");
  a.download = file;
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function saveZip(files, name) {
  const bytes = Object.fromEntries(
    Object.entries(files).map(([k, v]) => [k, typeof v === "string" ? fflate.strToU8(v) : v]),
  );
  // One worker, including for large embedded images.
  const workerURL = URL.createObjectURL(
    new Blob(
      [
        DATA.ziplib,
        ";self.onmessage=e=>{let data=fflate.zipSync(e.data,{level:2});self.postMessage(data,[data.buffer])}",
      ],
      { type: "text/javascript" },
    ),
  );
  const worker = new Worker(workerURL);
  URL.revokeObjectURL(workerURL);
  worker.onmessage = (e) => {
    download(name, new Blob([e.data], { type: "application/zip" }));
    worker.terminate();
    toast("Đã tạo ZIP");
  };
  worker.onerror = () => {
    worker.terminate();
    toast("Không đóng gói được file");
  };
  worker.postMessage(
    bytes,
    Object.values(bytes).map((a) => a.buffer),
  );
}
async function output(a) {
  if (a === "copyPrompt") {
    const area = $("#modal textarea");
    area.select();
    try {
      await navigator.clipboard.writeText(area.value);
      $("#modal [data-do=copyPrompt]").textContent = "Đã sao chép";
    } catch {
      if (!document.execCommand("copy")) $("#modal [data-do=copyPrompt]").textContent = "Bấm Ctrl+C";
    }
    return;
  }
  if (a === "preview") {
    modal.className = "preview";
    modal.innerHTML =
      '<div class="row"><b>Xem thử</b><div>' +
      ["Monitor", "Tablet", "Smartphone"]
        .map((k, i) => btnUI("view" + i, k, ["Máy tính", "Máy tính bảng", "Điện thoại"][i]))
        .join("") +
      "</div>" +
      btnUI("dismiss", "X", "Đóng") +
      '</div><iframe sandbox="allow-scripts" title="Website"></iframe>';
    modal.showModal();
    $("#page").style.display = "none";
    $("iframe").srcdoc = website(p.pages?.length?{...p,homeId:p.pageId}:p);
    $("iframe").style.maxWidth = widths[bp] + "px";
    return;
  }
  if (["partPrompt", "sectionPrompt", "prompt"].includes(a)) {
    show(
      "Prompt cho AI",
      '<p class="note">Tạo trên máy từ thiết kế của bạn. Không gửi dữ liệu đi đâu.</p><div class="field">Mức chi tiết<select id="level">' +
        options({ quick: "Ngắn gọn", full: "Chi tiết", dev: "Lập trình viên" }, "full") +
        '</select></div><textarea readonly aria-label="Prompt"></textarea><div class="row"><small></small>' +
        btnUI("copyPrompt", "Copy", "Sao chép", false, "Sao chép") +
        "</div>",
    );
    const update = () => {
      let txt = promptFor(a, $("#level").value);
      $("#modal textarea").value = txt;
      $("#modal small").textContent = txt.length + " ký tự";
    };
    $("#level").onchange = update;
    update();
    return;
  }
  if (a === "png") {
    try {
      download("vietblock-" + widths[bp] + ".png", await snapshotPNG(bp));
    } catch {
      toast("Không dựng được PNG, dùng bản HTML để xem thử.");
    }
    return;
  }
  if (a === "project") {
    download("studio.vietblock", new Blob([JSON.stringify(p)], { type: "application/json" }));
    return;
  }
  let files = { "LICENSES.txt": DATA.licenses };
  if (a === "web" || a === "kit") {
    files["index.html"] = website(p);
    files["README.txt"] =
      "Giải nén và mở index.html trong Chrome. 3D cần WebGL 2. Giao diện tĩnh, tự nối xử lý dữ liệu nếu cần. Giữ file LICENSES.txt khi chia sẻ.";
    if (a === "kit") {
      for (const b of [0, 2])
        try {
          files["screenshots/" + widths[b] + ".png"] = new Uint8Array(
            await (await snapshotPNG(b)).arrayBuffer(),
          );
        } catch {
          toast("Bỏ qua ảnh xem trước, vẫn kèm HTML.");
        }
      files["PROMPT.md"] = promptFor("prompt", "dev");
      files["DESIGN.md"]="# "+p.title+"\n"+(p.description||"")+"\n\n"+bands(p).map(x=>"- "+x.name).join("\n");
      files["MOTION.md"]="# Chuyển động\n\n"+p.items.map(x=>[x.name,motions[x.motion],scrollNames[x.reveal],x.hover,x.press,x.time+"ms",x.delay+"ms"].filter(Boolean).join(" · ")).join("\n");
      files["RESPONSIVE.md"]="# Bố cục\n\nDưới 680 px dùng khung 390. Từ 680 đến 999 dùng 768. Từ 1000 dùng 1200. Giới hạn chiều rộng nội dung ở 1360. Đọc layouts trong layout.json và so với ảnh xuất. Thử văn bản dài, bàn phím và giảm chuyển động.";
      files["COMPONENTS.md"]=p.items.map(x=>"- "+x.id+" · "+(bands(p).find(y=>y.band===x.band)?.name||zones[x.zone])+" · "+x.name+" · "+(x.href||"")).join("\n");
      files["design-tokens.json"]=JSON.stringify({colors:p.palette||basePalette,typography:[...new Set(p.items.map(x=>x.font+" "+x.weight+" / "+x.box.size))]},null,2);
      files["layout.json"] = JSON.stringify(
        { ...p, files: undefined, pages:undefined,layouts: widths.map((w, i) => layout(p, i)) },
        null,
        2,
      );
      for(const x of p.items)for(const src of [x.src,x.render])if(src && p.files[src])files[fileName({src})]=Uint8Array.from(atob(p.files[src].split(",")[1]), c=>c.charCodeAt(0));
    }
  } else {
    files["package.json"] = JSON.stringify(
      {
        name: "vietblock-page",
        private: true,
        type: "module",
        scripts: { dev: "vite", build: "vite build" },
        dependencies: {
          react: "^19.0.0",
          "react-dom": "^19.0.0",
          vite: "^7.0.0",
          typescript: "^5.8.0",
          "@types/react": "^19.0.0",
          "@types/react-dom": "^19.0.0",
        },
      },
      null,
      2,
    );
    files["index.html"] =
      '<!doctype html><html lang="'+document.documentElement.lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      esc(show21(p).title) +
      '</title><div id="root"></div><script type="module" src="/main.tsx"></script></html>';
    files["main.tsx"] =
      'import React from "react"\nimport {createRoot} from "react-dom/client"\nimport Site from "./Site"\ncreateRoot(document.getElementById("root")!).render(<Site />)';
    files["Site.tsx"] =
      'import React, {useEffect,useRef} from "react"\nimport {mountBook} from "./runtime.js"\nimport project from "./project.json"\nimport "./style.css"\nexport default function Site(){\n const root=useRef<HTMLElement>(null)\n useEffect(()=>mountBook(root.current!,project,{eco:' +
      eco +
      '}),[])\n return <main className="web" ref={root}/>\n}';
    files["runtime.js"] =
      ([p,...p.pages||[]].some(q=>q.items.some(x=>x.type==="model")) ? DATA.object + ";\n" : "") +
      runtime14(p) +
      "\nexport {mountBook}";
    files["tsconfig.json"] = JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          noEmit: true,
          jsx: "react-jsx",
          target: "ES2022",
          module: "ESNext",
          moduleResolution: "Bundler",
          resolveJsonModule: true,
          allowSyntheticDefaultImports: true,
          skipLibCheck: true,
        },
        include: ["*.tsx", "*.d.ts"],
      },
      null,
      2,
    );
    files["runtime.d.ts"] = "export function mountBook(el:HTMLElement,p:unknown,options:{eco:boolean}):()=>void";
    files["project.json"] = JSON.stringify(show21(p,true), null, 2);
    files["style.css"] = "body{margin:0}" + module23(DATA.css,p);
    files["vite-env.d.ts"] = '/// <reference types="vite/client" />\ndeclare module "*.css";';
    files["README.md"] =
      "Node 22.12+ · npm install · npm run dev · npm run build. Site.tsx mounts the shared browser renderer from project.json. Connect your own data and callbacks.";
  }
  if(a==="react")reactSections(files);
  saveZip(files, "vietblock-" + a + ".zip");
}
async function snapshotPNG(b) {
  const { boxes, heights, width } = layout(p, b),
    height = heights.reduce((x, y) => x + y, 0);
  const scale = Math.min(1, 4000 / height, Math.sqrt(3200000 / (width * height)));
  const tree = $("#page").cloneNode(true);
  tree.className = "web still";
  tree.id = "";
  tree.style.width = width + "px";
  tree.querySelectorAll(".handle").forEach((el) => el.remove());
  tree.querySelectorAll(":scope > section").forEach((s, i) => (s.style.height = heights[i] + "px"));
  for (let x of p.items) {
    const el = tree.querySelector('[data-id="' + x.id + '"]');
    if(x.hidden23){el.remove();continue}
    el.hidden = !!x.desktopOnly && b === 2 || !!x.mobileOnly && b!==2;
    paintBox(el, x, boxes[x.id]);
    el.querySelector(".fx").style.transform = "";
    if (x.type === "model") {
      const img = document.createElement("img");
      img.src = node(x).querySelector("canvas").snapshot();
      el.querySelector("canvas").replaceWith(img);
    }
  }
  const style = document.createElement("style");
  style.textContent = DATA.css;
  tree.prepend(style);
  const xml = new XMLSerializer().serializeToString(tree);
  const image = new Image();
  image.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        width +
        '" height="' +
        height +
        '"><foreignObject width="100%" height="100%">' +
        xml +
        "</foreignObject></svg>",
    );
  await image.decode();
  const c = document.createElement("canvas");
  c.width = width * scale;
  c.height = height * scale;
  c.getContext("2d").drawImage(image, 0, 0, c.width, c.height);
  return new Promise((resolve, reject) => c.toBlob((result) => (result ? resolve(result) : reject())));
}
// Additional per-section entry points share geometry and effects with the full site.
function reactSections(files){
 const roots=[["Header",0,null],...bands(p).map((b,i)=>["Section"+(i+1),1,b]),["FreeLayers",1,null],["Footer",2,null]];
 files["runtime.js"]+="\nexport {mount}";
 files["runtime.d.ts"]+="\nexport const mount:typeof mountBook";
 let index=[];
 for(const [name,z,band] of roots){
  const selected=p.items.filter(x=>x.zone===z&&(band?x.band===band.band:!x.band));
  if(!selected.length)continue;
  const label=band?.name||name;
  const ids=selected.map(x=>x.id);
  const heights=band?[0,1,2].map(i=>boxAt(band,i).h):p.sections[z].heights;
  const offsets=band?[0,1,2].map(i=>boxAt(band,i).y):[0,0,0];
  const text=Object.fromEntries(selected.filter(x=>x.text&&!x.action).map(x=>[x.id,label21(x)]));
  files[name+".tsx"]=`import React,{useEffect,useRef} from "react"
import project from "./project.json"
import {mount} from "./runtime.js"
import "./style.css"

export const copy = ${JSON.stringify(text,null,2)}
const ids: string[] = ${JSON.stringify(ids)}
const y = ${JSON.stringify(offsets)}
type Props = { content?: Partial<typeof copy> }
export default function ${name}({content}:Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const items = project.items.filter(x=>ids.includes(x.id)).map(item=>{
      const x=structuredClone(item)
      x.text=content?.[item.id as keyof typeof copy] ?? x.text
      x.box.y-=y[0]
      for(const [bp,box] of Object.entries(x.over)) (box as {y:number}).y-=y[Number(bp)]
      return x
    })
    const sections=project.sections.map((section,i)=>({...section,heights:i===${z}?${JSON.stringify(heights)}:[0,0,0]}))
    const root = ref.current!
    const stop=mount(root,{...project,items,sections},{eco:${eco}})
    Array.from(root.children).forEach((section,i)=>{
      if(i!==${z}) section.removeAttribute('id')
      ${z===1?"else section.id="+JSON.stringify(name.toLowerCase()):""}
    })
    return stop
  },[content])
  return <div className="web" ref={ref}/>
}`;
  index.push("- "+name+".tsx · "+label)
 }
 files["README.md"]+="\n\n## Reusable sections\n\n"+index.join("\n")+"\n\nImport an individual section and pass content keyed by the layer IDs exported in copy. Keep project.json, runtime.js and style.css beside it. Update anchors when assembling a different page. Site.tsx preserves routing and effects for the complete site.";
}

function panelNotes(key){
 const d=key?.startsWith("ex")&&record21(key.slice(2));
 if(d)return d.hint+". "+d.body;
 return text21(sourceNotes21(key))
}
function sourceNotes21(key){
 if(Object.hasOwn(exNotes,key))return exNotes[key];
 if(typeof labDescriptions!=="undefined"&&labDescriptions[key])return labDescriptions[key];
 const info={
 storybay:"Buồm giữa các lớp núi trên vịnh, đổi ánh sáng.",storypixel:"Xe pixel xếp lớp xoay theo góc nhìn, chọn màu sơn.",storylift:"Mặt cắt thang máy và bộ chọn tầng.",storyposter:"Xấp áp phích tương tác, chọn tờ để xem chi tiết.",
 atlas:"Bản đồ địa hình phủ chiều rộng, cao bằng khung nhìn trừ thanh đầu trang. Nhấn từng trạm để bay vào cảnh 3D minh họa, kéo xoay và Esc để trở lại. Có 3 trạm, 3 chỉ số, CSV mẫu và phím điều hướng.",
 report:"Biểu đồ có thể chuyển kỳ, đổi chỉ số và chọn từng điểm.",tickets:"Đổi đêm diễn, chọn nhiều ghế, cộng giá từng hạng và xem vé mẫu.",phone:"Màu điều khiển mô hình, dung lượng đổi giá, giỏ hàng cục bộ.",work:"Chọn dự án để đổi thuyết minh và mô hình trưng bày.",
 freshmetro:"Chọn ga đi, ga đến hoặc đảo chiều để tính giá, thời gian và tô sáng tuyến tàu mẫu.",freshfilm:"Duyệt ảnh, chỉnh độ sáng và chế độ âm bản.",freshbep:"Đổi khẩu phần để tính lượng nguyên liệu, đánh dấu món đã mua.",freshset:"Chọn pha bóng và xem quỹ đạo phát lại.",freshchu:"Nhập chữ, đổi phông, độ nổi và khoảng cách.",
 eddesk:"Chọn bàn trống theo ca, hiển thị giá và soạn thư.",edplan:"Đổi giữa ảnh và bản vẽ mặt bằng.",edbreath:"Đếm sáu nhịp 4 giây hít vào, 6 giây thở ra. Cho phép dừng và giảm chuyển động.",edart:"Bấm tranh để xem lớn và thay dự án.",edpin:"Chạm điểm đánh dấu để hiện chú thích sản phẩm.",edrsvp:"Đổi số người và xe chung để soạn thư.",edroast:"Đổi loại hạt để thay hương vị, mức rang và giá.",edqueue:"Mô phỏng xử lý tuần tự ba tác vụ.",edpress:"Chuyển kiểu chữ trên áp phích.",origtrail:"Chọn điểm trên biểu đồ độ cao.",origrooms:"Chọn phòng và số đêm để tính giá.",origtrip:"Tính giá theo số khách."
 };
 return key+" · "+(info[key]||"Xem hình và hành vi tương tác trong HTML xuất của trang.")
}
