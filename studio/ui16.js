// Keep one permutation per page load. Category pages retain the editor's order.
let deck16;
function ordered16(list,topic){
 if(!deck16){
  const fixed=list.map(v=>v[0]),random=fixed.slice();
  for(let i=random.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[random[i],random[j]]=[random[j],random[i]]
  }
  deck16={fixed,random}
 }
 const byKey=new Map(list.map(v=>[v[0],v]));
 return deck16[topic==="Tất cả"?"random":"fixed"].map(k=>byKey.get(k))
}
function sortGrid16(root,topic){
 const grid=root.querySelector(".covers"),mode=topic==="Tất cả"?"random":"fixed";
 if(!grid||grid.dataset.order===mode)return;
 const entries=Array.from(grid.children,el=>[el.dataset.key,el]);
 const sorted=ordered16(entries,topic);
 grid.dataset.order=mode;
 grid.replaceChildren(...sorted.map(v=>v[1]))
}

const languages16={vi:"Tiếng Việt",en:"English",ja:"日本語",ko:"한국어",zh:"简体中文"};
let lang16="vi";
const localeKey16="vietblock-ui-language";
const original16=new WeakMap();
const dictionary16=new Map(words16.trim().split(/\r?\n/).filter(Boolean).map(row=>{const v=row.split("|");return [v[0],v]}));
function tr16(v){
 if(!v||lang16==="vi")return v;
 const i=Object.keys(languages16).indexOf(lang16);
 const exact=k=>dictionary16.get(k)?.[i];
 if(exact(v))return exact(v);
 const digits=v.match(/\d+/);if(digits&&exact(v.replace(/\d+/,"#")))return exact(v.replace(/\d+/,"#")).replace("#",digits[0]);
 if(v.includes("　 /　 ")&&!v.startsWith('VIETBLOCK'))return v.split("　 /　 ").map(tr16).join("　 /　 ");
 const zone=v.match(/^Đổi toàn bộ (.+), gồm (\d+) phần\.$/);
 if(zone)return tr16(zone[1])+" · "+zone[2]+" "+tr16("Phần");
 const bg=v.match(/^Đổi nền (.*), giữ nguyên vị trí các lớp\.$/);
 if(bg)return tr16("Đổi nền")+" · "+tr16(bg[1]);
 if(v.includes(" · "))return v.split(" · ").map(tr16).join(" · ");
 const tail=v.match(/^(.+?)\s*([↗↑→↓…:])$/);
 if(tail&&exact(tail[1]))return exact(tail[1])+" "+tail[2];
 for(const prefix of ["Tải HTML của","Xem thử","Khám phá","Dùng mẫu","Xem","Lưu","Mẫu","Thêm","Đổi nền","Nền","Chọn","Tải","Chỉnh sửa","Sửa","Tô đen toàn bộ","Tô trắng toàn bộ","Đã chọn"]){
  if(v.startsWith(prefix+" ")&&exact(prefix))return exact(prefix)+" "+tr16(v.slice(prefix.length+1))
 }
 const count=v.match(/^VIETBLOCK\s*\/\s*(\d+) MẪU MÃ NGUỒN MỞ$/);
 if(count)return "VIETBLOCK　 /　 "+count[1]+" "+tr16("MẪU MÃ NGUỒN MỞ");

 return v
}
// Only translate interface nodes. Project data, editable text and preview DOM stay original.
const skip16="script,style,svg,iframe,textarea,code,pre,.web,.thumb,[contenteditable],.refs,[data-original]";
function translateNode16(node,attr){
 const v=attr?node.getAttribute(attr):node.data;if(!v?.trim())return;
 const saved=original16.get(node)||{},[source,last]=saved[attr]||[];
 const key=v===last?source:v;
 const target=key.replace(/\S(?:[\s\S]*\S)?/,s=>catalogText19(attr?node:node.parentElement,attr,s));
 if(v===target)return;
 saved[attr]=[key,target];original16.set(node,saved);
 if(attr)node.setAttribute(attr,target);else node.data=target
}
function localize16(root,restore=false){
 if(!root||(!restore&&lang16==="vi"))return;
 const el=root.nodeType===3?root.parentElement:root;
 if(!el||el.closest(skip16))return;
 if(root.nodeType===3){if(el.id==="file")return;translateNode16(root,"");return}
 function visit(node){
  if(node.nodeType===3){translateNode16(node,"");return}
  if(node.nodeType!==1||node.matches(skip16))return;
  if(node.tagName==="OPTION"&&!node.hasAttribute("value"))node.value=node.text;
  for(const attr of ["title","aria-label","placeholder","alt"])if(node.hasAttribute(attr))translateNode16(node,attr);
  if(node.id!=="file")for(const child of node.childNodes)visit(child)
 }
 visit(root)
}
function cover21(k){
 if(typeof DATA!=="undefined"&&DATA.covers21===null)return "/studio/covers/"+lang16+"/"+k+".webp";
 if(typeof DATA==="undefined")return "/vb14/"+(lang16==="vi"?"":lang16+"/")+k+".webp";
 const img=DATA.covers21[lang16]?.[k];
 return img?"data:image/webp;base64,"+img:DATA.covers[k]
}
function refreshCovers21(){
 for(const el of document.querySelectorAll('.poster img,img[data-cover19],.related img')){
  const k=el.dataset.cover19||el.closest('article[data-key]')?.dataset.key||el.closest('a')?.querySelector('[data-name19]')?.dataset.name19;
  if(!k||!Object.hasOwn(names19,k))continue;
  const src=cover21(k);if(src&&src!==el.getAttribute("src"))el.src=src
 }
}
function setup16(){
 const url=new URL(location.href),valid=v=>Object.hasOwn(languages16,v)?v:null;
 let saved;try{saved=localStorage.getItem(localeKey16)}catch{}
 lang16=valid(url.searchParams.get("lang")?.toLowerCase().split("-")[0])||valid(saved)||"vi";
 const bar=document.querySelector("#language16");if(bar)bar.innerHTML=picker16();
 const ui=document.querySelectorAll("#bar,#library,#dock,#properties,#menu,#toast,#guides,#modal,#gallery");
 const observer=new MutationObserver(records=>{
  if(lang16==="vi")return;
  for(const r of records){
   if(r.type==="childList"){for(const n of r.addedNodes)if(n.isConnected)localize16(n)}
   else if(r.type==="characterData")localize16(r.target);
   else if(!r.target.closest(skip16))translateNode16(r.target,r.attributeName)
  }
 });
 const title=document.title;
 function apply(){
  if(typeof active21!=="undefined")active21=lang16;
  stopHint13();
  const caption=document.querySelector("#gallery .paths13");
  if(caption)caption.innerHTML=paths13();
  refreshCovers21();
  for(const el of document.querySelectorAll("[data-copy21]")){
   const t=JSON.parse(el.dataset.copy21)[Object.keys(languages16).indexOf(lang16)];
   if(t&&el.textContent!==t)el.textContent=t
  }
  document.documentElement.lang=lang16==="zh"?"zh-Hans":lang16;document.title=catalogTitle19(title);
  try{localStorage.setItem(localeKey16,lang16)}catch{}
  updateTriggers18();
  for(const root of ui)localize16(root,true);
 }
 apply();
 for(const root of ui)observer.observe(root,{childList:true,subtree:true,characterData:true,attributeFilter:["title","aria-label","placeholder","alt"]});
 bindLanguages18(next=>{
  if(!valid(next))return;
  lang16=next;apply();counts17.paint()
  if(location.protocol!=="file:"||url.searchParams.has("lang")){
   const u=new URL(location.href);u.searchParams.set("lang",lang16);try{history.replaceState(history.state,"",u)}catch{}
  }
  if(typeof toolbar==="function"&&document.querySelector("#bar")&&!document.querySelector("#gallery[open]")){toolbar();draw()}
  if(document.querySelector("#topics13")&&typeof filterSites==="function")filterSites()
 });
}
