// A lightweight index. Only fetch the chosen revision, not every project's assets.
function shelfRead(key){
 return new Promise((resolve,reject)=>{
  const r=db.transaction("projects").objectStore("projects").get(key);
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 })
}
function shelfWrite(op){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("projects","readwrite"),s=tx.objectStore("projects"),get=s.get("shelf10");
  tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);
  get.onsuccess=()=>{try{
    const rows=get.result||[];op(rows,s);s.put(rows,"shelf10")
  }catch(e){tx.abort();reject(e)}}
 })
}
function shelfError(){
 const info=$("#vaultStatus");const msg="Chưa lưu được. Kiểm tra dung lượng trình duyệt hoặc tải dự án .vietblock.";
 if(info)info.textContent=msg;else toast(msg)
}
function makeClip(){
 const items=p.items.filter(x=>sel.includes(x.id));
 if(!items.length||items.some(x=>x.zone!==items[0].zone||x.backdrop))throw Error("Chọn lớp cùng vùng, bỏ lớp nền của mẫu.");
 const q=empty();q.title=items[0].name;q.items=structuredClone(items);
 const ids=new Set(items.map(x=>x.id));
 for(const x of q.items){
  for(const k of ["src","render"])if(x[k])q.files[x[k]]=p.files[x[k]];
  if(x.poster)q.poster=p.poster;
  delete x.band;delete x.full;delete x.autoBox;delete x.stretch;x.lock=false;
  const clean=t=>t.replace(/#(page|layer)-([a-f0-9-]{36})/g,(m,k,n)=>k==="layer"&&ids.has(n)?m:"#body");
  x.href=clean(x.href);if(["side","links"].includes(x.action))x.text=clean(x.text);
 }
 widths.forEach((w,b)=>{
  const l=layout(p,b),all=q.items.map(x=>l.boxes[x.id]);
  const visible=all.filter((r,i)=>!(b===2?q.items[i].desktopOnly:q.items[i].mobileOnly));
  if(!visible.length)return;
  const left=Math.min(...visible.map(r=>r.x)),top=Math.min(...visible.map(r=>r.y));
  const shift=(w-(Math.max(...visible.map(r=>r.x+r.w))-left))/2-left;
  q.items.forEach((x,i)=>{
   const r=all[i],o={...r,x:Math.max(0,r.x+shift),y:Math.max(0,r.y-top)};
   if(b)x.over[b]=o;else x.box=o
  })
 });
 return validate(q)
}
function addClip(q){
 const items=q.items,z=zone,ids=new Map(items.map(x=>[x.id,id()])),bundle=id();
 if(p.items.length+items.length>=1500||[...p.items,...items].filter(x=>x.type==="model").length>3)return alert("Quá giới hạn số lớp hoặc 3 vật thể trên trang.");
 const extra={},assets=new Map();
 for(const [key,v] of Object.entries(q.files)){
  const old=Object.keys(p.files).find(k=>p.files[k]===v),next=old||id();
  if(!old)extra[next]=v;assets.set(key,next)
 }
 if(bookSize(p)+Object.values(extra).reduce((s,v)=>s+v.length,0)>32*1024*1024)return alert("Không đủ chỗ trong dự án cho nhóm này.");
 const heights=widths.map((w,b)=>{
  const l=layout(p,b),visible=x=>!(b===2?x.desktopOnly:x.mobileOnly);
  const prev=p.items.filter(x=>x.zone===z&&visible(x)).map(x=>l.boxes[x.id]);
  const top=Math.max(0,...prev.map(r=>r.y+r.h))+20;
  const rows=items.filter(visible).map(x=>boxAt(x,b)||x.box);
  for(const r of rows)r.y+=top;
  return Math.max(l.heights[z],...rows.map(r=>r.y+r.h+20))
 });
 if(Math.max(...heights)>30000)return alert("Vùng này đã đạt giới hạn chiều cao.");
 remapLinks(items,ids);
 for(const x of items){
  x.id=ids.get(x.id);x.zone=z;x.bundle=items.length>1?bundle:"";
  for(const k of ["render","src"])if(x[k])x[k]=assets.get(x[k])
 }
 modal.close();
 commit(()=>{Object.assign(p.files,extra);if(q.poster)p.poster=q.poster;p.sections[z].heights=heights;p.items.push(...items);sel=items.map(x=>x.id)});
 arriveAt(selected());toast("Đã thêm vào "+zones[z])
}
function vault(kind="site",saving=false){
 if(!db)return toast("Cần cho phép lưu trữ trên trình duyệt này.");
 const clip=kind==="clip",word=clip?"nhóm":"dự án";
 const tab=(k,t)=>'<button data-vtab="'+k+'" class="'+(k===kind?'active':'')+'">'+t+'</button>';
 show("Thư viện của tôi",'<div class="v10-tabs">'+tab("site","Dự án")+tab("clip","Nhóm đã lưu")+'</div><div class="v10-scroll"><form id="vSave"><input aria-label="Tên '+word+'" required maxlength="72" placeholder="Tên '+word+'"><button class="primary">'+icon("Plus")+'Lưu '+word+'</button></form><p id="vaultStatus" class="note" role="status"></p><div id="vList"></div></div>');
 modal.className="tools10";
 const form=$("#vSave"),list=$("#vList"),note=$("#vaultStatus");
 form.hidden=clip&&!sel.length;
 form.querySelector("input").value=(clip?selected()?.name||"":p.title).slice(0,72);
 if(saving&&!form.hidden)form.querySelector("input").select();
 const hint=clip?"Chọn lớp rồi lưu nhóm. Khi chèn vào "+zones[zone]+", các lớp được sao chép độc lập.":"Bản nháp vẫn tự lưu. Bấm Lưu phiên bản để giữ tối đa 5 mốc gần nhất cho mỗi dự án. Dữ liệu chỉ ở trình duyệt này.";
 const act=(k,label,ic)=>'<button type="button" data-vact="'+k+'">'+icon(ic)+label+'</button>';
 const date=t=>new Date(t).toLocaleString("vi-VN");
 let rows=[];
 async function refresh(){
  note.textContent=hint;
  rows=(await shelfRead("shelf10")||[]).filter(x=>x.kind===kind);
  list.innerHTML=rows.map((r,i)=>'<article data-vi="'+i+'"><b>'+esc(r.name)+'</b><small>'+r.count+' lớp · '+date(r.versions[0].date)+'</small>'+
   (r.versions.length>1?'<select aria-label="Phiên bản">'+r.versions.map(({date:t},j)=>'<option value="'+j+'">'+(j?'Bản cũ · ':'Mới nhất · ')+date(t)+'</option>').join("")+'</select>':'')+
   '<div>'+act("open",clip?"Chèn vào "+zones[zone]:"Mở","FolderOpen")+(clip?"":act("version","Lưu phiên bản","Save"))+(clip?"":act("file","Tải tệp","Download"))+act("copy","Nhân bản","Copy")+act("rename","Đổi tên","Pencil")+act("delete","Xóa","Trash2")+'</div></article>').join("")||'<p class="v10-empty">Chưa có '+word+' nào được lưu.</p>'
 }
 async function put(name,q,key){
   const v={date:Date.now(),key:"snapshot-"+id()};
   await shelfWrite((rows,s)=>{
    const i=rows.findIndex(r=>r.id===key);
    if(key&&i<0)throw Error("missing");
    const entry=key?rows.splice(i,1)[0]:{id:id(),kind,name,versions:[]};
    entry.count=[q,...q.pages||[]].reduce((n,t)=>n+t.items.length,0);
    entry.versions.unshift(v);s.put(q,v.key);
    for(const old of entry.versions.splice(5))s.delete(old.key);
    rows.unshift(entry)
   });
   await refresh();note.textContent="Đã lưu “"+name+"” trên máy."
 }
 form.onsubmit=async e=>{
  e.preventDefault();const name=form.querySelector("input").value.trim();if(!name)return;
  const button=form.querySelector("button");button.disabled=true;
  try{
   if(clip&&p.items.some(x=>sel.includes(x.id)&&(x.zone!==selected().zone||x.backdrop))){note.textContent="Chọn lớp cùng vùng, bỏ lớp nền của mẫu.";return}
   await put(name,clip?makeClip():snapshot());
  }catch{ shelfError() }finally{button.disabled=false}
 };
 list.onclick=async e=>{
  const a=e.target.closest("[data-vact]");if(!a)return;
  const box=a.closest("article"),r=rows[+box.dataset.vi],k=a.dataset.vact;
  const v=r.versions[+(box.querySelector("select")?.value||0)];
  a.disabled=true;
  try{
   if(k==="open"||k==="copy"||k==="file"){
    const q=validate(await shelfRead(v.key));
    if(k==="file")return download("studio.vietblock",new Blob([JSON.stringify(q)],{type:"application/json"}));
    if(k==="copy")return await put(r.name.slice(0,60)+" · bản sao",q);
    if(clip)addClip(q);else if(switchProject(q))modal.close();
   }else if(k==="version"){
    if(confirm("Lưu trang đang sửa thành phiên bản mới của “"+r.name+"”?"+(r.versions.length>=5?" Mốc cũ nhất sẽ bị thay thế.":"")))await put(r.name,snapshot(),r.id)
   }else{
    const name=k==="rename"?prompt("Tên "+word,r.name)?.trim().slice(0,72):null;
    if(k==="rename"?!name:!confirm("Xóa “"+r.name+"” và mọi phiên bản đã lưu? Bản đang sửa được giữ nguyên."))return;
    await shelfWrite((rows,s)=>{
     const i=rows.findIndex(y=>y.id===r.id);if(i<0)return;
     if(name)rows[i].name=name;else for(const old of rows.splice(i,1)[0].versions)s.delete(old.key)
    });await refresh()
   }
  }catch{shelfError()}finally{a.disabled=false}
 };
 for(const el of $$("#modal [data-vtab]"))el.onclick=()=>vault(el.dataset.vtab);
 refresh().catch(shelfError)
}
