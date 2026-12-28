function contrast10(a,b){
 const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}
function surfaceBelow(x,below,l){
 if(x.gradient||x.opacity<100||["glass","chrome"].includes(x.material))return "";
 if(x.bg)return x.bg;
 const r=l.boxes[x.id];
 for(let i=below.length-1;i>=0;i--){
   const y=below[i],b=l.boxes[y.id];
   if(y.zone!==x.zone||b.x>=r.x+r.w||b.y>=r.y+r.h||b.x+b.w<=r.x||b.y+b.h<=r.y)continue;
   if(!y.bg&&!y.gradient&&!y.panel&&["text","title","icon"].includes(y.type))continue;
   if(y.type!=="shape"||y.panel||y.angle||y.gradient||y.opacity<100||y.material!=="none"||
    b.x>r.x||b.y>r.y||b.x+b.w<r.x+r.w||b.y+b.h<r.y+r.h)return "";
   return y.bg
 }
 const s=p.sections[x.zone];return s.fx||s.dynamic?"":s.bg
}
function findIssues10(){
 const layouts=widths.map((w,i)=>layout(p,i)),issues=[];
 const add=(x,b,text,fix="",value=null)=>issues.push({x,b,text,fix,value});
 for(const [x,msg] of auditAll(layouts)){
   const k=widths.findIndex(w=>msg.startsWith(w+" px"));
   const b=k<0?(x.mobileOnly?2:0):k;
   if(k>=0)add(x,b,msg.replace(/^\d+ px · /,""));else for(let i=0;i<3;i++)if(!(i===2?x.desktopOnly:x.mobileOnly))add(x,i,msg)
 }
 const probe=document.createElement("div"),checks=[];
 probe.className="web";probe.style.cssText="position:fixed;left:-50000px;top:0;visibility:hidden;contain:layout;pointer-events:none";
 for(const [b,l] of layouts.entries()){
   const below=[];
   for(const x of p.items){
     if(b===2?x.desktopOnly:x.mobileOnly)continue;
     const r=l.boxes[x.id];
     if(!x.action&&["text","title","button"].includes(x.type)&&x.text.trim()){
       const bg=surfaceBelow(x,below,l);
       if(solidInk(bg)&&solidInk(x.fg)){
        const ratio=contrast10(bg,x.fg),limit=r.size>=24||r.size>=18.67&&x.weight>=700?3:4.5;
        if(ratio<limit)add(x,b,"Chữ khó đọc · "+ratio.toFixed(1)+":1",x.lock?"":"Đổi màu chữ",contrast10(bg,"#ffffff")>contrast10(bg,"#000000")?"#ffffff":"#000000")
       }
       const holder=document.createElement("div");
       holder.className="piece";holder.innerHTML='<div class="face"></div>';
       const t=holder.firstChild;t.textContent=x.text;paintBox(holder,x,r);
       t.style.height="auto";t.style.width="100%";t.style.display="block";
       probe.append(holder);checks.push({x,b,r,t})
     }
     below.push(x)
   }
 }
 document.body.append(probe);
 for(const {x,b,r,t} of checks)if(t.scrollHeight>r.h+3||t.scrollWidth>r.w+3)
   add(x,b,"Chữ tràn khung",x.lock?"":"Giãn khung",Math.ceil(t.scrollHeight+5));
 probe.remove();
 for(const x of p.items){
  const common=text=>{for(let i=0;i<3;i++)if(!(i===2?x.desktopOnly:x.mobileOnly))add(x,i,text)};
  if(x.type==="button"&&!x.action&&!x.href)common("Nút chưa có liên kết");
  if(x.href&&!/^(https?:\/\/|mailto:|tel:|#)/i.test(x.href))common("Kiểm tra định dạng liên kết");
  if(x.type==="model"&&node(x)?.querySelector(".face.failed"))add(x,bp,"Không tải được vật thể");
  if(["side","links"].includes(x.action)){
    for(const row of x.text.split("\n")){
     const dest=row.split("|")[1]||"";
     if(!/^(https?:\/\/|mailto:|tel:|#)/i.test(dest)||dest.startsWith("#")&&!["#header","#body","#footer"].includes(dest)&&!p.items.some(y=>"#layer-"+y.id===dest)&&!p.pages?.some(y=>"#page-"+y.pageId===dest))
      common("Kiểm tra mục “"+row.split("|")[0].slice(0,32)+"”")
    }
  }
 }
 return issues.sort((a,b)=>a.b-b.b)
}
function checkLayout(scope=-1){
 const issues=findIssues10();
 show("Kiểm tra trước khi xuất",'<div class="v10-tabs" id="checks10"></div><div class="v10-scroll"><p class="note">Trang đang sửa · Bấm vào lỗi để đến đúng lớp và khổ màn hình. Tương phản chỉ kiểm tra được trên nền màu đơn. Chồng lớp có thể là chủ ý.</p><div id="issues10"></div></div>');
 modal.className="tools10";
 const list=$("#issues10"),tabs=$("#checks10");
 function render(){
  tabs.innerHTML=[-1,0,1,2].map(i=>'<button data-check="'+i+'" class="'+(scope===i?'active':'')+'">'+(i<0?'Tất cả':widths[i]+' px')+' <small>'+issues.filter(v=>i===-1||i===v.b).length+'</small></button>').join("");
  list.innerHTML=issues.map(({x,b,text,fix},i)=>scope!==-1&&scope!==b?'':'<article><button data-goto10="'+i+'"><small>'+widths[b]+' px  /  '+zones[x.zone]+'  ·  '+esc((x.text||x.name).slice(0,26))+'</small><b>'+esc(text)+ ' ↗</b></button>'+(fix?'<button data-fix10="'+i+'">'+fix+'</button>':'')+'</article>').join("")||'<p class="v10-empty">'+icon("CheckCheck")+' Chưa phát hiện lỗi trong các mục đã kiểm tra.</p>';
  list.parentElement.scrollTop=0
 }
 tabs.onclick=e=>{const btn=e.target.closest("[data-check]");if(btn){scope=+btn.dataset.check;render()}};
 list.onclick=e=>{
  const btn=e.target.closest("button");if(!btn)return;
  const {x,b,value}=issues[Number(btn.dataset.goto10??btn.dataset.fix10)];
  if(btn.dataset.fix10!=null){
   commit(()=>{
    if(typeof value==="string")x.fg=value;
    else{
      const l=layout(p,b),r=l.boxes[x.id];
      x.auto=true;
      if(b){x.over[b]={...r,y:Math.max(0,r.y-(l.shifts?.[x.id]||0)),h:Math.min(30000,Math.max(value,r.h))};if(x.autoBox)delete x.autoBox[b]}
      else x.box.h=Math.min(30000,Math.max(x.box.h,value))
    }
   });
   checkLayout(scope);toast("Đã chỉnh · Ctrl + Z để hoàn tác");return
  }
  modal.close();document.body.classList.remove("drawer");sel=[x.id];zone=x.zone;bp=b;zoom=0;draw();arriveAt(x)
 };render()
}
