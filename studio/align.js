// Manipulate only the visible, unlocked selection. All coordinates use the active artboard.
function alignTools(){
 const rows=arrangeItems();
 if(!rows.length)return "";
 if(rows.some(a=>a.zone!==rows[0].zone))return '<p class="note">Chọn các lớp cùng vùng để căn đều.</p>';
 const actions=[["left","AlignStartVertical","Căn trái"],["cx","AlignCenterVertical","Giữa ngang"],["right","AlignEndVertical","Căn phải"],["top","AlignStartHorizontal","Căn trên"],["cy","AlignCenterHorizontal","Giữa dọc"],["bottom","AlignEndHorizontal","Căn dưới"]];
 const tools=actions.map(([k,i,l])=>btnUI("place-"+k,i,l)).join("");
 const cap=rows.length===1?"Căn trong vùng":"Căn các lớp";
 const gaps=rows.length<2?"":'<div class="vb-gaps">'+btnUI("place-spaceX","AlignHorizontalSpaceAround","Chia đều ngang",false,"Đều ngang")+btnUI("place-spaceY","AlignVerticalSpaceAround","Chia đều dọc",false,"Đều dọc")+'</div>';
 return '<div class="vb-place" role="group" aria-label="'+cap+'"><div>'+tools+'</div>'+gaps+'</div>'
}
function arrangeItems(){
 const ids=new Set(sel);
 return p.items.filter(x=>ids.has(x.id)&&!x.lock&&!x.backdrop&&!(bp===2?x.desktopOnly:x.mobileOnly))
}
function placeSelection(cmd){
 const items=arrangeItems();if(!items.length||items.some(x=>x.zone!==items[0].zone))return;
 const l=layout(p,bp),a=["left","right","cx","spaceX"].includes(cmd)?"x":"y",dim=a==="x"?"w":"h";
 const span=a==="x"?l.width:l.heights[items[0].zone];
 const rows=items.map(x=>({x,r:{...l.boxes[x.id]}})).sort((u,v)=>u.r[a]-v.r[a]||u.r[dim]-v.r[dim]);
 let lo=0,hi=span;
 if(rows.length>1){
   lo=rows[0].r[a];hi=Math.max(...rows.map(o=>o.r[a]+o.r[dim]))
 }else if(items[0].band){
   const part=bands(p).find(v=>v.band===items[0].band);
   if(part){const r=l.boxes[part.id];lo=r[a];hi=lo+r[dim]}
 }
 if(cmd.startsWith("space")){
   if(rows.length<2)return;
   const total=rows.reduce((n,o)=>n+o.r[dim],0);
   if(total>span+.1)return toast("Không đủ chỗ. Hãy thu nhỏ lớp hoặc tăng chiều cao vùng.");
   if(rows.length===2||total>hi-lo){
     const m=Math.min(24,(span-total)/(rows.length+1));lo=m;hi=span-m
   }
   const gap=(hi-lo-total)/(rows.length-1);let cursor=lo;
   for(const {r} of rows){r[a]=cursor;cursor+=r[dim]+gap}
 }else for(const {r} of rows){
   const f=["left","top"].includes(cmd)?0:["cx","cy"].includes(cmd)?.5:1;
   r[a]=clamp(lo+(hi-lo-r[dim])*f,0,Math.max(0,span-r[dim]))
 }
 commit(()=>{for(const {x,r} of rows)changeBox(x,r,l)})
}
function equalSpaceSnap(r,x,m,a,dim,tolerance){
 const other=a==="x"?"y":"x",cross=a==="x"?"h":"w";
 const peers=m.peerBoxes??=p.items.filter(y=>y.zone===x.zone&&y!==x&&!y.backdrop&&!(bp===2?y.desktopOnly:y.mobileOnly)).map(y=>m.l.boxes[y.id]);
 let left,right;
 for(const q of peers){
   if(Math.min(q[other]+q[cross],r[other]+r[cross])-Math.max(q[other],r[other])<Math.min(q[cross],r[cross])*.28)continue;
   if(q[a]+q[dim]<=r[a]+tolerance&&(!left||q[a]+q[dim]>left[a]+left[dim]))left=q;
   if(q[a]>=r[a]+r[dim]-tolerance&&(!right||q[a]<right[a]))right=q
 }
 if(!left||!right)return;
 const start=left[a]+left[dim],gap=(right[a]-start-r[dim])/2,delta=start+gap-r[a];
 if(gap<1||Math.abs(delta)>tolerance)return;
 return {delta,start,gap}
}
function gapLines(a,r,win,top,k){
 const el=document.createElement("div");el.dataset.ruler=a;el.className="gap-guide";
 const horiz=a==="x",offset=horiz?r.y+r.h*.5+top:r.x+r.w*.5;
 for(const start of [win.start,win.start+win.gap+(horiz?r.w:r.h)]){
   const bar=document.createElement("span");
   bar.style.cssText=horiz?"top:"+offset+"px;left:"+start+"px;width:"+win.gap+"px;height:2px":"left:"+offset+"px;top:"+(top+start)+"px;height:"+win.gap+"px;width:2px";
   const label=document.createElement("b");label.textContent=+win.gap.toFixed(1);label.style.fontSize=Math.min(24,11/k)+"px";
   bar.append(label);el.append(bar)
 }
 $("#guides").append(el)
}
function layoutTools(){
 return '<button class="vb-fit" data-do="smartLayout" title="Tự xếp lớp cho từng màn hình">'+icon("PanelsTopLeft")+'Bố cục thích ứng'+icon("ChevronRight")+'</button>'
}
function layoutSettings(){
 const z=zone,s=p.sections[z],isTemplate=p.items.some(x=>x.zone===z&&x.band);
 show("Bố cục · "+zones[z],'<div id="fit-options"><p class="note">Tự cân khoảng cách và xếp các lớp tự do khi màn hình hẹp. Các phần dựng sẵn và vị trí đã chỉnh tay được giữ nguyên.</p>'+
 [1,2].map(i=>'<label>'+icon(i===1?"Tablet":"Smartphone")+["","Máy tính bảng","Điện thoại"][i]+'<select data-mode="'+i+'">'+options({smart:"Tự sắp xếp",stack:"Một cột",free:"Tự do"},s.fitMode?.[i]||(s.smart?"smart":"free"))+'</select></label>').join("")+
 '<label>Khoảng cách<input id="fit-space" type="number" min="0" max="96" step="1" value="'+(s.gap??16)+'"> px</label>'+
 (isTemplate?'<p class="note">Vùng này có bố cục riêng từ mẫu. Thay đổi áp dụng cho các lớp tự do nằm ngoài phần mẫu.</p>':'')+
 '<button type="button" id="fit-apply" class="primary">Áp dụng</button></div>');
 $("#fit-apply").onclick=()=>{
  const gap=$("#fit-space");if(!gap.reportValidity())return;
  const modes=[null,...$$('#fit-options [data-mode]').map(el=>el.value)];
  commit(()=>{s.fitMode=modes;s.gap=clamp(Math.round(+gap.value),0,96)});
  modal.close();toast("Đã cập nhật "+zones[z]+" · Ctrl+Z để hoàn tác")
 }
}
