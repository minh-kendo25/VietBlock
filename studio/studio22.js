// The studio uses the existing selection/history and saved project, not a second workspace.
materials.push(...parts22);
let copiedStyle22=null;
function shortcut22(){
 return '<button class="close22" data-act22="closeLib" title="Đóng" aria-label="Đóng">'+icon("X")+'</button><button class="find22" title="Tìm nhanh · Ctrl K" aria-label="Tìm nhanh · Ctrl K" aria-keyshortcuts="Control+k Meta+k" data-act22="palette">'+icon("Command")+'</button>'
}
function layerRows22(){
 return `<label class="find rowFind22">${icon("Search")}<input placeholder="Tìm lớp" aria-label="Tìm lớp" type="search"></label><div class="rows22">`+
 p.items.filter(x=>x.zone===zone).reverse().map(x=>`<div class="layer22 ${sel.includes(x.id)?"chosen22":""}" data-layer22="${x.id}" draggable="${!x.lock}" data-off23="${!!x.hidden23}">
 <button data-focus="${x.id}" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown" title="${esc(tr16("Kéo để đổi thứ tự"))} · Alt ↑ ↓" data-original>${icon("GripVertical")}${icon(x.widget22?"Box":x.type==="image"?"Image":["title","text"].includes(x.type)?"Type":"Layers3")}<span>${esc(layerName22(x))}</span></button>
 <button data-eye23="${x.id}" title="${x.hidden23?"Hiện lớp":"Ẩn lớp"}" aria-label="${x.hidden23?"Hiện lớp":"Ẩn lớp"}">${icon(x.hidden23?"EyeOff":"Eye")}</button><button data-rename22="${x.id}" title="Đổi tên lớp" aria-label="Đổi tên lớp">${icon("Pencil")}</button><button data-lock22="${x.id}" title="${x.lock?"Mở khóa":"Khóa"}" aria-label="${x.lock?"Mở khóa":"Khóa"}">${icon(x.lock?"LockKeyhole":"LockKeyholeOpen")}</button></div>`).join("")+"</div>"
}
$("#assets").addEventListener("input",e=>{
 if(!e.target.matches(".rowFind22 input"))return;
 for(const item of $$(".rows22 .layer22"))item.hidden=!norm(item.textContent).includes(norm(e.target.value.trim()))
});
function nameDialog22(x){
 show("Đổi tên lớp",`<form id="name22"><input autocomplete="off" aria-label="Đổi tên lớp" maxlength="64" value="${esc(layerName22(x))}"><button class="primary">${icon("Check")} Lưu</button></form>`);
 const input=$("#name22 input");input.select();
 $("#name22").onsubmit=e=>{
  e.preventDefault();
  modal.close();
  commit(()=>{x.rename22=input.value.trim()})
 }
}
function style22(paste){
 const x=selected();
 if(!x)return toast("Chọn lớp trên trang");
 if(!paste){
  copiedStyle22={};
  for(const k of ["bg","fg","material","opacity","radius","gradient","blur","font","weight","motion","power","delay","time","hover","press","reveal"])copiedStyle22[k]=x[k];
  return toast("Đã chép kiểu và chuyển động")
 }
 if(!copiedStyle22)return toast("Chép kiểu trước khi dán");
 const xs=p.items.filter(v=>sel.includes(v.id)&&!v.lock);
 if(!xs.length)return toast("Hãy chọn một lớp chưa khóa trên trang");
 commit(()=>{for(const y of xs){
  const style={...copiedStyle22};
  if(style.motion==="letters"&&!["title","text","button"].includes(y.type))style.motion="none";
  Object.assign(y,style)
 }});
 toast("Đã dán kiểu")
}
function styleButtons22(){
 return `<div class="paste22"><button data-act22="copy" title="Ctrl + Alt + C">${icon("Copy")} <span>Chép kiểu</span></button><button data-act22="paste" title="Ctrl + Alt + V">${icon("Palette")} <span>Dán kiểu</span></button></div>`
}
function palette22(onlyLayers=false,applyKey){
 if(gallery.open||modal.open)return;
 const rows=[], load=(kind,name,ico,action,words="")=>rows.push({kind:tr16(kind),name,ico,action,words:norm([kind,tr16(kind),name,words].join(" "))});
 const layers=()=>p.items.slice().reverse().forEach(x=>load(zones[x.zone],layerName22(x),x.lock?"LockKeyhole":"Layers3",()=>{
  select([x.id]);if(applyKey)batchFx22(applyKey,x);fit();arriveAt(x);document.body.classList.remove("drawer");
 },types[x.type]+" "+tr16(types[x.type])+" "+x.name));
 if(onlyLayers)layers();
 else{
  load("Công cụ",tr16("Ghép nhanh"),"WandSparkles",compose23,"quick compose mix build");
  load("Khối",tr16("Khối tương tác"),"Maximize",()=>wide22(),"widgets gallery");
  for(const [act,name,ico] of [["tab0","Vật liệu","Box"],["tab3","Hiệu ứng","Sparkles"],["pageSurface","Nền trang","Palette"],["preview","Xem thử","Play"],["audit","Kiểm tra bố cục","Eye"],["tab2","Mẫu","PanelTop"],["tab1","Lớp","Layers3"],["fit","Tự căn","Maximize"]])
    load("Công cụ",tr16(name),ico,()=>action(act),name);
  if(selected()){
    load("Lớp",tr16("Chép kiểu"),"Copy",()=>style22(false));
    load("Lớp",tr16("Dán kiểu"),"Palette",()=>style22(true));
    load("Lớp",tr16("Đổi tên lớp"),"Pencil",()=>nameDialog22(selected()));
  }
  for(const a of parts22)load("Khối",tr16(a.name),"Box",()=>add(a),a.tags+" "+displayBlock22(a).text);
  layers();
  for(const [k,name] of Object.entries(motions))load("Hiệu ứng",tr16(name),"Zap",()=>batchFx22(k),k+" "+name);
  for(const a of presets)load("Vật liệu",tr16(a.name),"Plus",()=>add(a),a.name+" "+a.tags+" "+types[a.type]);
 }
 show(onlyLayers?"Chọn lớp trên trang":"Tìm nhanh",`<label class="find">${icon("Search")}<input id="seek22" placeholder="Tên lớp, khối hoặc lệnh" autocomplete="off" aria-label="Tìm nhanh" aria-controls="hits22"><kbd>Esc</kbd></label><div id="hits22" data-original></div>`);
 modal.className="palette22";
 const input=$("#seek22"),list=$("#hits22");
 let active=0,results=[];
 function refresh(){
  const term=norm(input.value.trim()),bits=term.split(/\s+/);
  results=rows.filter(v=>bits.every(s=>v.words.includes(s)));
  if(term)results.sort((a,b)=>Number(norm(b.name).startsWith(term))-Number(norm(a.name).startsWith(term)));
  results=results.slice(0,100);
  list.innerHTML=results.map((v,i)=>`<button data-result22="${i}" class="${i?"":"sel22"}">${icon(v.ico)}<span>${esc(v.name)}</span><small>${esc(v.kind)}</small></button>`).join("")||'<p class="note">'+esc(tr16("Không có kết quả"))+'</p>';
  active=0;list.scrollTop=0
 }
 function go(i){if(!results[i])return;const run=results[i].action;modal.addEventListener("close",()=>queueMicrotask(run),{once:true});modal.close()}
 input.oninput=refresh;
 list.onclick=e=>{const el=e.target.closest("[data-result22]");if(el)go(+el.dataset.result22)};
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==="Enter"){e.preventDefault();e.stopPropagation();return go(active)}
  if(!["ArrowUp","ArrowDown"].includes(e.key)||!results.length)return;
  e.preventDefault();
  list.children[active].classList.remove("sel22");
  active=(active+(e.key==="ArrowDown"?1:-1)+results.length)%results.length;
  list.children[active].classList.add("sel22");
  list.children[active].scrollIntoView({block:"nearest"})
 };
 refresh();input.focus()
}
document.addEventListener("keydown",e=>{
 if(gallery.open||modal.open||e.isComposing||!(e.ctrlKey||e.metaKey))return;
 const k=e.key.toLowerCase();
 if(k==="k"){e.preventDefault();palette22()}
 else if(e.altKey&&["c","v"].includes(k)&&!e.target.closest("input,textarea,[contenteditable]")){
  e.preventDefault();e.stopImmediatePropagation();style22(k==="v")
 }
},true);
document.addEventListener("click",e=>{
 if(gallery.open)return;
 const el=e.target.closest("button");if(!el)return;
 const d=el.dataset;
 if(d.fx22!=null){
  track22=Number(d.fx22);assets();syncEffects22();
  if(e.detail===0)$('[data-fx22="'+track22+'"]').focus()
 }
 if(d.stagger22!=null)return stagger22(+d.stagger22);
 if(d.speed22)batchFx22(null,null,+d.speed22);
 if(d.live22)demo22(d.live22);
 if(d.keep22!=null){favoritesOnly22=d.keep22==="1";assets();$("#assets").scrollTop=0}
 if(d.pin22){
  const k=d.pin22;
  if(pinned22.has(k))pinned22.delete(k);else pinned22.add(k);
  try{localStorage.setItem(store22,JSON.stringify([...pinned22]))}catch{}
  el.setAttribute("aria-pressed",pinned22.has(k));
  if(modal.open&&modal.classList.contains("wide22")){assets();$("#wall22")?.dispatchEvent(new Event("pinchange"))}
  else if(shelfMode==="kits"&&!query){assets();if(!e.detail)$('[data-pin22="'+k+'"]')?.focus({preventScroll:true})}
 }
 if(d.rename22)nameDialog22(p.items.find(x=>x.id===d.rename22));
 if(d.lock22){const x=p.items.find(y=>y.id===d.lock22);if(x)commit(()=>x.lock=!x.lock)}
 switch(d.act22){
  case "choose":return p.items.length?palette22(true):chooseTab(0);
  case "closeLib":return document.body.classList.remove("drawer");
  case "palette":return palette22();
  case "wide":return wide22();
  case "compose":return compose23();
  case "replay":return action("replay");
  case "copy":return style22(false);
  case "paste":return style22(true);
  case "resetText":{const x=selected();if(x?.widget22&&!x.lock)commit(()=>x.text=x.original21);break}
 }
});
