// Shared by the canvas, static export and React renderer.
const measured=new Map();
function typography(x){
 const kind=x.role||x.type;
 const body=kind==="text"||kind==="copy";
 return {lineHeight:String(x.leading|| (body?1.55:kind==="title"?1.16:1.26)),
 letterSpacing:(x.tracking??(body?0:kind==="title"?-.042:kind==="label"?.06:-.013))+"em"};
}
function adapted(project,b,out,target){
 const k=target/out.width;
 const flows=x=>b&&!x.band&&!x.lock&&(!x.over?.[b]||x.autoBox?.[b])&&
   (project.sections[x.zone].fitMode?.[b]||(project.sections[x.zone].smart?"smart":"free"))!=="free";
 if(measured.size>2500)measured.clear();
 const measure=[];
 const groups=[[],[],[]], shifts={},growth={};
 const probe=document.createElement("div");
 probe.style.cssText="position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none;contain:layout style";
 for(const x of project.items){
  const r=out.boxes[x.id];
  if(b===2?x.desktopOnly:x.mobileOnly)continue;
  const auto=(x.auto??project.auto)||flows(x);
  const type=["text","button","title"].includes(x.type)&&!x.action;
  const group=groups[x.zone]; group.push({x,r,orig:{...r}});
  if(!type||!auto)continue;
  const floor=x.role==="label"?11:x.type==="button"?14:x.type==="title"?22:14;
  const base=x.box.size, phone=x.over?.[2]?.size??r.size;
  if(k!==1 && !x.customSize && x.over?.[2]){
   const fluid=phone+(base-phone)*Math.min(1,Math.max(0,(target-390)/810));
   const ideal=fluid;
   r.size=Math.max(Math.min(floor,ideal),Math.min(Math.max(base,phone),ideal))/k;
  }
  const w=r.w*k,size=r.size*k;
  const key=[x.text,x.font,x.weight,size,w,x.role,x.type,x.leading,x.tracking].join("|");
  let node;
  if(!measured.has(key)){
    node=document.createElement("div");
    Object.assign(node.style,{whiteSpace:"pre-wrap",overflowWrap:"anywhere",width:w+"px",fontFamily:x.font,textWrap:x.font==="VSerif"?"balance":"wrap",fontSize:size+"px",fontWeight:x.weight,...typography(x)});
    node.textContent=x.text;probe.append(node);
  }
  measure.push({node,key,r,x});
 }
 if(probe.childElementCount)document.body.append(probe);

 for(const {node,key,r,x} of measure){
   if(node)measured.set(key,node.getBoundingClientRect().height);
   const h=measured.get(key),size=r.size*k;
   r.h=Math.max(r.h,(h+(x.type==="button"?12:x.type==="title"?Math.ceil(size*.22):3))/k,(x.type==="button"?42:0)/k);
 }
 probe.remove();
 for(const [z,items] of groups.entries()){
  const bands=new Map();
  for(const row of items){
    const id=row.x.band||"";
    if(!bands.has(id))bands.set(id,[]);
    bands.get(id).push(row);
  }
  let offset=0, bottom=0;
  const ordered=[...bands.values()].sort((a,b)=>Math.min(...a.map(e=>e.orig.y))-Math.min(...b.map(e=>e.orig.y)));
  for(const list of ordered){
    const base=list.find(row=>row.x.backdrop);
    const placed=[];
    let increase=0;
    for(const {r,x,orig} of list.sort((a,b)=>a.orig.y-b.orig.y)){
      let dy=x.band?offset:0;
      const pinned=b&&!x.band&&!x.packed&&(project.sections[z].fitMode?.[b]||project.sections[z].smart)&&!flows(x);
      if(!x.backdrop && !pinned && ((x.auto??project.auto)||flows(x))){
       for(const a of placed){
         if(orig.y+.01>=a.orig.y+a.orig.h && ((x.packed&&x.bundle&&x.bundle===a.bundle)||orig.x<a.orig.x+a.orig.w && orig.x+orig.w>a.orig.x))
           dy=Math.max(dy,a.r.y+a.r.h-a.orig.h-a.orig.y);
       }
       placed.push({orig,r,bundle:x.packed&&x.bundle});
      }
      r.y+=dy;shifts[x.id]=dy;growth[x.id]=r.h-orig.h;
      if(!x.backdrop)increase=Math.max(increase,dy-(x.band?offset:0)+growth[x.id]);
      if((x.auto??project.auto)||flows(x))bottom=Math.max(bottom,r.y+r.h);
    }
    if(base){
      base.r.h+=increase;
      for(const row of list)if(row.x.stretch&&!row.x.backdrop)row.r.h+=increase;
      offset+=increase;
    }
  }
  out.heights[z]=Math.max(out.heights[z]+offset,bottom);
 }
 return {...out,shifts,growth};
}
if(document.fonts)document.fonts.addEventListener("loadingdone",()=>measured.clear());
function remapLinks(items,ids){
 const rewrite=s=>s.replace(/#layer-([a-f0-9-]{36})/g,(m,key)=>ids.has(key)?"#layer-"+ids.get(key):m);
 for(const el of items){
  el.href=rewrite(el.href);
  if(el.urls22)el.urls22=el.urls22.map(s=>s?rewrite(s):s);
  if(["side","links"].includes(el.action))el.text=rewrite(el.text);
 }
}
