const bands=q=>q.items.filter(x=>x.backdrop&&x.zone===1).sort((a,b)=>a.box.y-b.box.y);
const boxAt=(x,i)=>i?x.over[i]:x.box;
const basePalette=["#ffffff","#191a20","#d24614"];
let fromSite="an",syncStyles=true;
function bindBand(x){
 if(x.zone!==1||x.band)return;
 const parent=bands(p).find(y=>x.box.y>=y.box.y&&x.box.y<y.box.y+y.box.h);
 if(!parent)return;
 x.band=parent.band;
 for(let b of [1,2])if(!x.over[b]){
  const o=boxAt(parent,b),k=widths[b]/1200;
  const r=x.box;
  x.over[b]={x:r.x*k,w:r.w*k,h:Math.min(o.h,r.h*k),y:o.y+(r.y-parent.box.y)*o.h/parent.box.h,size:Math.max(12,r.size*k)}
 }
}
function sectionChooser(){
 return heading("Lấy một phần từ mẫu")+`<div class="kit"><select id="pickSite" aria-label="Website nguồn">${options(Object.fromEntries(sites.map(s=>[s[0],s[1]])),fromSite)}</select><label>Đồng bộ màu<input id="syncStyle" type="checkbox" ${syncStyles?"checked":""}></label>
 ${["Header",...bands(makeSite(fromSite)).map(r=>text21(r.name)),"Footer"].map((s,i)=>'<button class="line" data-do="insert-'+i+'">'+icon("Plus")+esc(s)+'</button>').join("")}
 <button data-do="structure">${icon("Layers3")}Sắp xếp các phần</button></div>`
}
function bandList(){
 if(zone!==1)return "";
 return heading("Cấu trúc trang")+`<div class="kit"><button class="line" data-do="structure">Sắp xếp và xóa phần</button></div>`+bands(p).map((a,i)=>'<button class="list" data-do="locate-'+i+'">'+icon("Layers3")+esc(a.name)+'</button>').join("");
}
function structure(){
 const rows=bands(p);
 show("Các phần trong Body",'<p class="note">Di chuyển cả nội dung và nền. Các lớp tự do bên ngoài từng phần giữ nguyên vị trí.</p>'+
 rows.map((a,i)=>'<div class="bandrow">'+btnUI("locate-"+i,"Layers3","Đi đến phần",false,a.name)+btnUI("earlier-"+i,"ArrowUp","Lên")+btnUI("later-"+i,"ArrowDown","Xuống")+btnUI("slice-"+i,"Download","Xuất phần này")+btnUI("remove-"+i,"Trash2","Xóa phần")+'</div>').join("")+
 '<button data-do="tab2" class="primary">Thêm phần từ mẫu</button>')
}
function shiftGroup(anchor,deltas){
 for(const x of p.items.filter(x=>x.band===anchor.band))for(const i of [0,1,2]){
  const r=boxAt(x,i);if(r)r.y=Math.max(0,r.y+deltas[i])
 }
}
function clearFiles(q){
 for(const f of Object.keys(q.files))if(!q.items.some(x=>x.src===f||x.render===f))delete q.files[f];
 if(!q.items.some(x=>x.poster))delete q.poster
}
function broken(items,removed){
 return items.filter(x=>!removed.includes(x)&&removed.some(y=>x.href==="#layer-"+y.id||x.urls22?.includes("#layer-"+y.id)||x.action==="links"&&x.text.includes("#layer-"+y.id)))
}
function moveSection(kind,index){
 const list=bands(p),anchor=list[index]; if(!anchor)return;
 const group=p.items.filter(x=>x.band===anchor.band);
 if(kind==="locate"){
   if(modal.open)modal.close();
   zone=1;select(group.filter(x=>!x.lock).map(x=>x.id));fit();arriveAt(anchor);document.body.classList.remove("drawer");return;
 }
 if(kind==="slice")return fragment(group);
 if(kind==="remove"){
   const links=broken(p.items,group);
   if(!confirm("Xóa "+anchor.name+" và "+group.length+" lớp? "+(links.length?links.length+" liên kết sẽ chuyển về đầu nội dung.":"")))return;
   commit(()=>{
    const diff=[0,1,2].map(b=>-boxAt(anchor,b).h);
    list.slice(index+1).forEach(x=>shiftGroup(x,diff));
    p.sections[1].heights=p.sections[1].heights.map((h,i)=>Math.max(1,h+diff[i]));
    for(const x of links)for(const y of group){
     if(x.href==="#layer-"+y.id)x.href="#body";
     relink23(x,"#layer-"+y.id,"#body");
     if(x.action==="links")x.text=x.text.replaceAll("#layer-"+y.id,"#body")
    }
    p.items=p.items.filter(x=>!group.includes(x));clearFiles(p);sel=[];
   })
 }else{
   const dir=kind==="later"?1:-1,other=list[index+dir];if(!other)return;
   commit(()=>{
    shiftGroup(anchor,[0,1,2].map(i=>dir*boxAt(other,i).h));
    shiftGroup(other,[0,1,2].map(i=>-dir*boxAt(anchor,i).h))
   });
 }
 structure()
}
function recolor(q,before,after){
 const color=c=>before.includes(c)?after[before.indexOf(c)]:c;
 for(const s of q.sections)s.bg=color(s.bg);
 for(const x of q.items){x.bg=color(x.bg);x.fg=color(x.fg);if(x.border)x.border=color(x.border)}
 q.palette=after
}
function insertSection(i,direct=false){
 const q=makeSite(fromSite),list=bands(q),z=i===0?0:i===list.length+1?2:1,anchor=list[i-1];
 const group=q.items.filter(x=>z===1?x.band===anchor.band:x.zone===z);
 const old=p.items.filter(x=>x.zone===z),replace=z!==1;
 if(!direct&&replace&&old.length&&!confirm("Thay "+zones[z]+" hiện tại bằng phần của "+projectLabel19(q)+"?"))return;
 if(!direct&&syncStyles&&p.palette){recolor(q,q.palette,p.palette);if(p.headingFont)group.filter(x=>x.type==="title").forEach(x=>x.font=p.headingFont)}
 const start=old.length?p.sections[z].heights.map(h=>h||p.sections[z].heights[0]):[0,0,0];
 const heights=replace?q.sections[z].heights:start.map((y,b)=>y+boxAt(anchor,b).h);
 if(Math.max(...heights)>30000||p.items.length+group.length>=1500||p.items.concat(group).filter(x=>x.type==="model").length>3)return toast("Đã đạt giới hạn trang. Hãy tách sang trang khác.");
 const origin=replace?[]:[0,1,2].map(i=>boxAt(anchor,i).y);
 const files={};for(const x of group){
  if(x.render&&q.files[x.render])files[x.render]=q.files[x.render];
  if(x.src){
   const same=Object.keys(p.files).find(k=>p.files[k]===q.files[x.src]);
   if(same)x.src=same;else files[x.src]=q.files[x.src]
  }
  if(!replace)for(const b of [0,1,2])boxAt(x,b).y+=start[b]-origin[b];
  if(x.href.startsWith("#layer-")&&!group.some(y=>x.href==="#layer-"+y.id)){
    const source=list.find(y=>x.href==="#layer-"+y.id),dest=bands(p).find(y=>y.name===source?.name)||bands(p)[list.indexOf(source)];
    x.href=dest?"#layer-"+dest.id:"#body"; if(dest&&x.type==="text")x.text=dest.name;else if(!dest){const next=group.some(v=>v!==x&&v.href==="#body");x.text=next?(z?"Về đầu ↑":"Liên hệ"):"Nội dung";if(next)x.href=z?"#header":"#footer"}
  }
 }
 if(bookSize(p)+Object.values(files).reduce((sum,s)=>sum+s.length,0)>32*1024*1024)return toast("Hãy giảm dung lượng tài nguyên trước khi thêm.");
 commit(()=>{
   if(replace){
     p.items=p.items.filter(x=>x.zone!==z);p.sections[z]=q.sections[z];
     for(const x of p.items)for(const removed of old){
       const hash="#layer-"+removed.id,fallback=z?"#footer":"#header";
       if(x.href===hash)x.href=fallback;
       relink23(x,hash,fallback);
       if(["links","side"].includes(x.action))x.text=x.text.replaceAll(hash,fallback)
     }
   }
   p.sections[z].heights=heights;zone=z;
   if(!direct&&syncStyles&&p.theme10)group.forEach(x=>useTokens(x,p));p.palette??=q.palette;p.items.push(...group);Object.assign(p.files,files);
   if(group.some(x=>x.poster))p.poster=DATA.poster;
   clearFiles(p);sel=[]
 });
 document.body.classList.remove("drawer");arriveAt(group[0]);toast("Đã thêm "+(anchor?.name||zones[z]))
}
function contentRows(){
 const rows=p.items.filter(x=>["text","title","button"].includes(x.type)&&!x.action&&!x.lock);
 if(!rows.length)return toast("Trang chưa có văn bản để sửa");
 show("Sửa nội dung",`<div class="kit"><label>Phần<select id="scope">${options({"":"Toàn trang",...Object.fromEntries(bands(p).map(x=>[x.band,x.name]))},"")}</select></label>
 <details><summary>Nhập và xuất JSON / CSV</summary><textarea class="bulk" aria-label="JSON"></textarea>
 <button id="jsonRead">Đọc vào bảng</button><button id="jsonSave">Tải JSON</button><button id="csvSave">Tải CSV</button><small>Dán dữ liệu vào ô trên, giữ nguyên cột id.</small><p role="alert" id="badJSON"></p></details>
 <button id="changeRows" class="primary">Lưu thay đổi</button>
 ${rows.map((x,i)=>'<div data-entry="'+(x.band||"")+'"><small>'+esc(x.name)+'</small><textarea maxlength="15000" aria-label="Nội dung '+i+'">'+esc(label21(x))+'</textarea></div>').join("")}</div>`);
 const fields=$$("[data-entry] textarea"),data=()=>Object.fromEntries(rows.map((x,i)=>[x.id,fields[i].value]));
 $(".bulk").value=JSON.stringify(data(),null,2);
 $("#scope").onchange=e=>$$("[data-entry]").forEach(r=>r.hidden=!!e.target.value&&r.dataset.entry!==e.target.value);
 $("#jsonSave").onclick=()=>download("content.json",new Blob([JSON.stringify(data(),null,2)],{type:"application/json"}));
 $("#csvSave").onclick=()=>{const lines=Object.entries(data()).map(([k,v])=>k+',"'+(/^[=+@\-\t\r]/.test(v)?"'":"")+v.replaceAll('"','""')+'"');download("content.csv",new Blob(["\uFEFFid,text\r\n"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"}))};
 $("#jsonRead").onclick=()=>{try{
  const raw=$(".bulk").value.trim();const values=raw.startsWith("{")?JSON.parse(raw):readCSV(raw);
  const keys=Object.keys(values);if(!keys.length||!keys.every(k=>rows.some(x=>x.id===k)&&typeof values[k]==="string"&&values[k].length<=15000))throw Error();
  rows.forEach((x,i)=>fields[i].value=values[x.id]??fields[i].value);$("#badJSON").textContent="Đã đọc "+keys.length+" mục.";
 }catch{$("#badJSON").textContent="Kiểm tra mã lớp và định dạng JSON hoặc CSV."}};
 $("#changeRows").onclick=()=>{commit(()=>rows.forEach((x,i)=>{if(label21(x)!==fields[i].value)x.text=fields[i].value}));modal.close()}
}
function swapPhoto(slot){
 const target=selected(),file=document.createElement("input");
 file.type="file";file.accept="image/jpeg,image/png,image/webp";
 file.onchange=async()=>{const f=file.files[0];if(!f)return;
 if(!/^image\/(jpeg|webp|png)$/.test(f.type)||f.size>8388608)return toast("Dùng ảnh JPEG, PNG hoặc WebP tối đa 8 MB");
 const r=new FileReader();r.onload=async()=>{
  const img=new Image();img.src=r.result;try{await img.decode()}catch{return toast("Không đọc được ảnh")}
  if(!p.items.includes(target))return;
  let image=r.result;
  if(slot!=null&&target.panel==="exmode"){
    if(!Number.isInteger(slot)||slot<0||slot>2)return;
    const original=new Image();original.src=p.files[target.src];
    try{await original.decode()}catch{return toast("Không đọc được ảnh gốc")}
    if(!p.items.includes(target))return;
    const c=document.createElement("canvas"),g=c.getContext("2d");
    c.width=1800;c.height=900;g.drawImage(original,0,0,1800,900);
    const k=Math.max(600/img.width,900/img.height),left=slot*600;
    g.beginPath();g.rect(left,0,600,900);g.clip();g.fillStyle="#171719";g.fillRect(left,0,600,900);
    g.drawImage(img,left+(600-img.width*k)/2,(900-img.height*k)/2,img.width*k,img.height*k);
    image=c.toDataURL("image/webp",.92);c.width=c.height=0
  }else if(slot!=null){
    if(!Number.isInteger(slot)||slot<0||slot>4||target.panel!=="labfold")return;
    const original=new Image();original.src=p.files[target.src];
    try{await original.decode()}catch{return toast("Không đọc được album")}
    if(!p.items.includes(target))return;
    const c=document.createElement("canvas"),g=c.getContext("2d");
    c.width=1080;c.height=3600;
    g.drawImage(original,0,0,1080,3600);
    const k=Math.max(1080/img.width,720/img.height),y=slot*720;
    g.beginPath();g.rect(0,y,1080,720);g.clip();g.fillStyle="#161614";g.fillRect(0,y,1080,720);
    g.drawImage(img,(1080-img.width*k)/2,y+(720-img.height*k)/2,img.width*k,img.height*k);
    image=c.toDataURL("image/webp",.94);
    c.width=c.height=0
  }
  const src=id(),used=new Set(p.items.filter(x=>x!==target).flatMap(x=>[x.src,x.render]));
  if(bookSize(p)-Object.entries(p.files).reduce((s,[k,v])=>s+(used.has(k)?0:v.length),0)+image.length>32*1024*1024)return toast("Dự án đã đầy");
  const pos=form.scrollTop;
  commit(()=>{target.src=src;p.files[src]=image;if(slot==null)target.text=f.name;clearFiles(p)});
  if(slot!=null&&form.querySelector(".album8")){form.querySelector(".album8").open=true;form.scrollTop=pos}
 };r.readAsDataURL(f)};
 file.click()
}
function studioAction(a,el){
 if(a==="tab2"&&modal.open)modal.close();
 const [kind,n]=a.split("-");
 const fn={edge:()=>edgeShelf(+n),pages:pagePanel,insert:()=>insertSection(+n),structure,design:designOptions,contentRows,swapImage:swapPhoto,swapFold:()=>swapPhoto(+n),fragment:()=>fragment(p.items.filter(x=>sel.includes(x.id)))};
 if(["locate","remove","slice","later","earlier"].includes(kind)){moveSection(kind,+n);return true}
 if(!Object.hasOwn(fn,kind))return false;
 $("#menu").hidden=true;fn[kind]();return true
}
document.addEventListener("change",e=>{
 if(e.target.id==="pickSite"){fromSite=e.target.value;assets()}
 if(e.target.id==="syncStyle")syncStyles=e.target.checked
});
function bookSize(q){
 return [q,...q.pages||[]].reduce((n,v)=>n+Object.values(v.files).reduce((m,x)=>m+x.length,0),0)
}
function pagePanel(){
 const pages=[p,...p.pages||[]];
 show("Trang trong website",'<div class="kit">'+pages.map((v,i)=>`<div class="bandrow"><button data-jump="${i}" ${i?"":"disabled"}><span data-original>${esc(projectLabel19(v))}</span>${i?"":" · "+tr16("Trang đang sửa")}</button><button data-home="${i}" title="Đặt trang chủ" class="${v.pageId===p.homeId?"active":""}">${icon("Star")}</button>${i?'<button data-drop="'+i+'" title="Xóa trang">'+icon("Trash2")+'</button>':""}</div>`).join("")+
 '<label>Thêm từ<select id="pageKind">'+options(Object.fromEntries([["blank","Trang trắng"],...sites.map(x=>[x[0],x[1]])]),"blank")+'</select></label><button class="primary" id="newPage">Thêm trang và mở</button><p class="note">Dấu sao chọn trang chủ. Chọn nút hoặc chữ, mở Hình dáng & liên kết để trỏ đến trang khác. Website xuất dùng đường dẫn # trong cùng tệp HTML.</p></div>');
 function go(i,extra){
   const other=pages.filter((_,j)=>i!==j);
   if(extra&&bookSize(p)+bookSize(extra)>32*1024*1024)return alert("Dự án quá lớn. Hãy giảm tài nguyên trước khi thêm.");
   commit(()=>{
    const homeId=p.homeId||p.pageId||id();p.pageId??=homeId;
    const target=extra||pages[i];target.pageId??=id();
    delete p.pages;delete p.homeId;
    p={...target,homeId,pages:other};
    sel=[];zone=1;zoom=0
   });modal.close();$("#desk").scrollTop=0;
 }
 $("#newPage").onclick=()=>go(-1,$("#pageKind").value==="blank"?empty():makeSite($("#pageKind").value));
 $$("#modal [data-jump]").forEach(el=>el.onclick=()=>go(+el.dataset.jump));
 $$("#modal [data-home]").forEach(el=>el.onclick=()=>{commit(()=>{p.pageId??=id();p.homeId=pages[+el.dataset.home].pageId});pagePanel()});
 $$("#modal [data-drop]").forEach(el=>el.onclick=()=>{
  const target=pages[+el.dataset.drop];
  if(!confirm("Xóa "+projectLabel19(target)+"? Các nút trỏ đến trang này sẽ về đầu trang."))return;
  commit(()=>{
    if(target.pageId===p.homeId)p.homeId=p.pageId;
    p.pages=p.pages.filter(x=>x!==target);
    for(const page of [p,...p.pages])for(const x of page.items){relink23(x,"#page-"+target.pageId,"#header");if(x.href==="#page-"+target.pageId)x.href="#header";if(x.action==="links")x.text=x.text.replaceAll("#page-"+target.pageId,"#header")}
  });pagePanel()
 })
}
function linkPicker(x){
 const choices=[["","Tùy chỉnh"],["#header","Đầu trang"],["#body","Nội dung"],["#footer","Chân trang"],...bands(p).map(v=>["#layer-"+v.id,v.name]),...(p.pages||[]).map(page=>["#page-"+page.pageId,tr16("Trang")+" · "+projectLabel19(page)])];
 return '<div class="field">Đích<select aria-label="Đích liên kết" id="dest">'+options(Object.fromEntries(choices),x.href)+'</select></div>'
}
document.addEventListener("change",e=>{
 if(e.target.id==="dest"&&selected()){
  const value=e.target.value;commit(()=>selected().href=value);
  const url=form.querySelector('[data-field=href]');url.closest("details").open=true;url.focus()
 }
});
function fragment(items){
 if(!items.length)return toast("Chọn lớp trên trang hoặc mở Các phần để tải một phần.");
 const q=empty();q.title=items[0].name;q.items=structuredClone(items);
 const layouts=widths.map((_,b)=>layout(p,b));
 for(const x of q.items){
  if(x.render)q.files[x.render]=p.files[x.render];if(x.src)q.files[x.src]=p.files[x.src];if(x.poster)q.poster=p.poster;
  if(x.href.startsWith("#layer-")&&!q.items.some(o=>x.href==="#layer-"+o.id))x.href="#body";
  if(x.band&&!items.some(v=>v.backdrop&&v.band===x.band))delete x.band
 }
 for(const [z,s] of q.sections.entries()){
  s.bg=p.sections[z].bg;s.heights=[1,1,1];
  for(let i=0;i<3;i++){
   const subset=q.items.filter(x=>x.zone===z);if(!subset.length)continue;
   const boxes=layouts[i].boxes;
   const start=Math.min(...subset.map(x=>boxes[x.id].y));
   for(const x of subset){
     const r={...boxes[x.id]};r.y-=start;
     if(i)x.over[i]=r;else x.box=r;
     s.heights[i]=Math.max(s.heights[i],r.y+r.h)
   }
  }
 }
 saveZip({"index.html":website(q),"section.vietblock":JSON.stringify(q),"LICENSES.txt":DATA.licenses},"vietblock-section.zip")
}
function auditAll(layouts){
 const results=new Map();
 const report=(key,msg)=>results.set(key+"|"+msg,[key,msg]);
 for(let b=0;b<3;b++){
  const l=layouts?.[b]||layout(p,b),seen=[];
  for(const x of p.items){
    if((b===2&&x.desktopOnly)||(b!==2&&x.mobileOnly))continue;
    const r=l.boxes[x.id],where=widths[b]+" px · ";
    if(r.x+r.w>l.width+.5||r.y+r.h>l.heights[x.zone]+.5)report(x.id,where+"Ngoài vùng");
    if(["title","text","button"].includes(x.type)&&x.text.trim()){
      if(r.size<11)report(x.id,where+"Chữ dưới 11 px");
      if(seen.some(a=>a.z===x.zone&&Math.min(r.x+r.w,a.x+a.w)-Math.max(r.x,a.x)>4&&Math.min(r.y+r.h,a.y+a.h)-Math.max(r.y,a.y)>4))report(x.id,where+"Hai khung chữ chồng nhau");
      seen.push({...r,z:x.zone})
    }
    if(x.href?.startsWith("#")&&!["#header","#body","#footer"].includes(x.href)&&!p.items.some(y=>"#layer-"+y.id===x.href)&&!p.pages?.some(y=>"#page-"+y.pageId===x.href))report(x.id,"Không tìm thấy đích liên kết");
    if(/@example\.com/.test(x.href))report(x.id,"Địa chỉ email minh họa")
  }
 }
 return [...results.values()].map(([key,msg])=>[p.items.find(x=>x.id===key),msg])
}
function readCSV(raw){
 const records=[];let row=[],cell="",quoted=false;
 for(let i=0;i<=raw.length;i++){
  const ch=raw[i]??"\n";
  if(ch==='"'){
   if(quoted&&raw[i+1]==='"'){cell+='"';i++}
   else quoted=!quoted
  }else if(!quoted&&(ch===","||ch==="\n")){
   row.push(cell);cell="";
   if(ch==="\n"){records.push(row);row=[]}
  }else if(ch!=="\r")cell+=ch;
 }
 if(quoted||records.shift()?.join(",")!=="id,text"||records.some(r=>r.length!==2))throw Error();
 return Object.fromEntries(records)
}
