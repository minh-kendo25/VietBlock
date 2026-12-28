function clipTools(x){
 if(x.backdrop)return "";
 return '<div class="bundle10">'+(sel.length>1&&!x.lock?btnUI("pack10","PanelsTopLeft","Xếp nhóm",false,"Xếp nhóm"):"")+btnUI("saveClip","Save","Lưu lại để dùng ở trang khác",false,sel.length>1?"Lưu nhóm":"Lưu vào thư viện")+"</div>"
}
function packDialog(){
 const items=arrangeItems();
 if(items.length<2||items.length!==sel.length||items.some(x=>x.zone!==zone||x.band||x.desktopOnly||x.mobileOnly))
   return toast("Chọn từ 2 lớp tự do, chưa khóa, cùng vùng và có mặt ở cả 3 khổ.");
 const prior=items[0].packed;
 show("Xếp nhóm",'<div class="v10-scroll"><div id="diagram10"></div><form class="kit" id="pack10">'+
 '<label>Hướng xếp<select name="axis">'+options({row:"Ngang · tự xuống dòng",column:"Dọc"},prior?.axis||"row")+'</select></label>'+
 '<label>Vị trí<select name="side">'+options({left:"Trái",center:"Giữa",right:"Phải"},prior?.side||"center")+'</select></label>'+
 '<label>Điện thoại<select name="phone">'+options({stack:"Một cột",follow:"Như máy tính"},prior?.phone||"stack")+'</select></label>'+
 '<label>Khoảng cách (px)<input name="gap" type="number" required min="0" max="160" value="'+(prior?.gap??16)+'"></label>'+
 '<label>Lề bên (px)<input name="margin" type="number" required min="0" max="96" value="'+(prior?.margin??20)+'"></label>'+
 '<p class="note">Xếp '+items.length+' lớp trên cả ba khổ. Nhóm giữ thứ tự đọc và tự giãn theo chữ. Bạn vẫn có thể chỉnh từng lớp trong tab Lớp.</p><button class="primary">Áp dụng</button></form></div>');
 modal.className="tools10 compact10";
 const f=$("#pack10"),layouts=widths.map((w,b)=>layout(p,b)),original=layouts[0].boxes;
 const ordered=items.slice().sort((x,y)=>{
  if(prior&&x.bundle&&x.bundle===y.bundle&&y.packed&&x.packed)return x.packed.order-y.packed.order;
  const a=original[x.id],b=original[y.id];
  return Math.abs(a.y-b.y)<Math.min(a.h,b.h)*.45?a.x-b.x:a.y-b.y
 });
 function plan(){
   const v=Object.fromEntries(new FormData(f));v.gap=+v.gap;v.margin=+v.margin;
   const steps=layouts.map((l,b)=>{
    const col=v.axis==="column"||b===2&&v.phone==="stack";
    const left=v.margin,room=l.width-2*left,lines=[];
    let y=Math.min(...items.map(x=>l.boxes[x.id].y)),line,rects={};
    for(const x of ordered){
      const r={...l.boxes[x.id]};r.w=Math.min(r.w,room);
      if(!line||col||line.width+v.gap+r.w>room+.1){line={width:0,h:0,boxes:[]};lines.push(line)}
      r.x=line.width+(line.boxes.length?v.gap:0);line.width=r.x+r.w;
      line.h=Math.max(line.h,r.h);line.boxes.push(r);rects[x.id]=r
    }
    for(const line of lines){
      const align=v.side==="left"?0:v.side==="center"?.5:1;
      for(const r of line.boxes){r.x+=left+(room-line.width)*align;r.y=y}
      y+=line.h+v.gap
    }
    return {rects,bottom:y-v.gap+left,lines:lines.length}
   });
   return {v,steps}
 }
 f.oninput=()=>{
   if(!f.checkValidity())return;
   const {steps}=plan();
   $("#diagram10").innerHTML=steps.map(({rects,lines},b)=>{
    const rows=Object.values(rects),y=Math.min(...rows.map(r=>r.y)),height=Math.max(...rows.map(r=>r.y+r.h))-y;
    return '<div><svg viewBox="0 0 '+widths[b]+' '+Math.max(height,1)+'">'+rows.map((r,i)=>'<rect fill="currentColor" opacity="'+(i%2?.55:1)+'" x="'+r.x+'" y="'+(r.y-y)+'" width="'+r.w+'" height="'+r.h+'"/>').join("")+'</svg>'+widths[b]+' px · '+lines+' dòng</div>'
   }).join("")
 };f.oninput();
 f.onsubmit=e=>{
  e.preventDefault();const {v,steps}=plan(),key=id();
  if(steps.some(t=>t.bottom>30000))return alert("Nhóm vượt giới hạn chiều cao.");
  commit(()=>{
   for(const [order,x] of ordered.entries()){
    x.bundle=key;x.packed={...v,order};x.auto=true;delete x.autoBox;
    x.box=steps[0].rects[x.id];x.over={1:steps[1].rects[x.id],2:steps[2].rects[x.id]}
   }
   for(const [b,t] of steps.entries())p.sections[zone].heights[b]=Math.max(p.sections[zone].heights[b],t.bottom)
  });modal.close()
 }
}
// Relate each edge to the nearest intersecting neighbour. Reuse the four marks during drag.
function measureEdges(r,x,m,disabled){
 const root=$("#guides");
 if(disabled){root.querySelector(".measure10")?.remove();return}
 let g=root.querySelector(".measure10");
 if(!g){g=document.createElement("div");g.className="measure10";g.innerHTML="<i><b></b></i>".repeat(4);root.append(g)}
 const top=m.l.heights.slice(0,x.zone).reduce((s,n)=>s+n,0),k=m.scale;
 const peers=m.peerBoxes||[];
 let i=0;
 for(const hor of [true,false]){
  const [a,d,c,f]=hor?["x","w","y","h"]:["y","h","x","w"];
  let min=0,max=hor?m.l.width:m.l.heights[x.zone];
  for(const q of peers){
   if(q[c]+q[f]<=r[c]||q[c]>=r[c]+r[f])continue;
   if(q[a]+q[d]<=r[a])min=Math.max(min,q[a]+q[d]);
   if(q[a]>=r[a]+r[d])max=Math.min(max,q[a])
  }
  const other=r[c]+r[f]/2+(hor?top:0);
  const skip=root.querySelector('[data-ruler="'+a+'"]');
  for(const [start,gap] of [[min,r[a]-min],[r[a]+r[d],max-r[a]-r[d]]]){
   const bar=g.children[i++];bar.hidden=!!skip||gap*k<32;
   if(bar.hidden)continue;
   bar.style.cssText=hor?'left:'+start+'px;top:'+other+'px;width:'+gap+'px;border-top:1px dashed':'top:'+(start+top)+'px;left:'+other+'px;height:'+gap+'px;border-left:1px dashed';
   bar.firstChild.style.fontSize=Math.min(32,11/k)+"px";bar.firstChild.textContent=Math.round(gap)
  }
 }
}
