// Only free layers on an opted-in canvas. Do not reorder authored bands or explicit breakpoint positions.
function fitFreeLayers(section,items,boxes,b,width,k) {
 const mode=section.fitMode?.[b]||(section.smart?"smart":"free");
 if(mode==="free")return false;
 const gap=Number.isFinite(section.gap)?Math.max(0,Math.min(96,section.gap)):16;
 const edge=b===2?16:24,room=width-edge*2;
 const candidates=items.filter(x=>!x.band&&!x.backdrop&&!(b===2?x.desktopOnly:x.mobileOnly)&&(x.type!=="shape"||x.widget22||x.panel));
 const custom=x=>x.lock||!!(x.over?.[b]&&!x.autoBox?.[b]);
 const fixed=candidates.filter(custom);
 const flow=candidates.filter(x=>!custom(x));
 if(!flow.length)return false;
 const byPosition=(u,v)=>u.box.y-v.box.y||u.box.x-v.box.x;
 const rows=[];
 for(const x of flow.sort(byPosition)){
   const box=x.box;
   const prev=rows.at(-1);
   if(prev&&mode!=="stack"&&Math.min(prev.end,box.y+box.h)-box.y>Math.min(box.h,prev.end-prev.top)*.32){
     prev.items.push(x);prev.end=Math.max(prev.end,box.y+box.h)
   }else rows.push({top:box.y,end:box.y+box.h,items:[x]})
 }
 let bottom=0,last=0;
 const allFixed=fixed.map(x=>boxes[x.id]);
 for(const row of rows){
   const layers=row.items.sort((a,b)=>a.box.x-b.box.x);
   const overlap=layers.some((x,i)=>i&&layers.slice(0,i).some(y=>y.box.x+y.box.w>x.box.x+3&&y.box.y+y.box.h>x.box.y+3&&x.box.y+x.box.h>y.box.y+3));
   if(overlap&&mode!=="stack"){
    const minY=Math.min(...layers.map(x=>boxes[x.id].y));
    const dy=bottom?Math.max(0,bottom+gap-minY):0;
    for(const x of layers){const r=boxes[x.id];r.y+=dy;bottom=Math.max(bottom,r.y+r.h)}
    last=row.end;continue
   }
   const dims=layers.map(x=>{
    const r=boxes[x.id],d=x.box;
    const panel=x.panel,visual=panel||x.widget22||x.type==="image"||x.type==="model";
    const text=["text","title"].includes(x.type);
    if(x.widget22){r.w=Math.min(room,d.w);r.h=d.h*r.w/d.w}
    if(!visual){
      const ratio=Math.min(1,Math.max(b===2?.72:.78,k));
      r.w=Math.min(room,Math.max(r.w,d.w*ratio));
      r.size=Math.min(x.type==="title"?(b===2?62:84):32,Math.max(Math.min(d.size,14),d.size*ratio));
      r.h=Math.max(30,d.h*ratio);
      if(text)r.h=Math.min(r.h,Math.max(26,r.size*(x.type==="title"?1.4:1.65)));
      if(x.type==="button"||x.type==="input")r.h=Math.max(r.h,44)
    }
    return {x,r,text,visual}
   });
   let top=bottom+(bottom?Math.max(gap,Math.min(72,(row.top-last)*k)):Math.max(edge,Math.min(64,row.top*k)));
   const combined=dims.reduce((n,e)=>n+e.r.w,0)+gap*(dims.length-1);
   const stack=mode==="stack"||combined>room+.01;
   let cursor=edge;
   for(let i=0;i<dims.length;i++){
     const {x,r,text,visual}=dims[i],d=x.box;
     if(stack||dims.length===1){
       if(text||visual)r.w=Math.min(room,Math.max(r.w,Math.min(room,d.w)));
       if(visual){
         const phone=!!(x.autoBox?.[b]&&x.over?.[b]);
         const h=phone?x.over[b].h:d.h*r.w/d.w;
         r.h=x.panel?Math.max(212,Math.min(h,b===2?540:630)):Math.min(h,room*1.25)
       }
       const cx=d.x+d.w/2;
       r.x=stack?(x.align==="left"&&text||x.type==="button"&&d.x<120?edge:(width-r.w)/2):Math.min(width-edge-r.w,Math.max(edge,cx*k-r.w/2));
     }else{
       const remaining=dims.slice(i+1).reduce((n,e)=>n+gap+e.r.w,0);
       r.x=Math.min(width-edge-remaining-r.w,Math.max(cursor,(d.x+d.w/2)*k-r.w/2));cursor=r.x+r.w+gap
     }
     r.y=top;
     for(const q of allFixed.slice().sort((a,b)=>a.y-b.y)){
      if(r.x<q.x+q.w&&r.x+r.w>q.x&&r.y<q.y+q.h+gap&&r.y+r.h+gap>q.y)r.y=q.y+q.h+gap
     }
     bottom=Math.max(bottom,r.y+r.h);
     if(stack)top=bottom+gap
   }
   last=row.end
 }
 return Math.max(bottom+edge,...allFixed.map(r=>r.y+r.h),0)
}
