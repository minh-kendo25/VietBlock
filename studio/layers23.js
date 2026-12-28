// Layer order is front-to-back in the list, back-to-front in the document.
function changeLayers23(fn,focusId,control="focus"){
 const input=$(".rowFind22 input"),term=input?.value;
 commit(fn);
 if(!input)return;
 const next=$(".rowFind22 input");
 if(term&&next){next.value=term;next.dispatchEvent(new Event("input",{bubbles:true}))}
 const btn=$("#assets [data-"+control+'="'+focusId+'"]');
 if(btn&&btn.offsetWidth){btn.focus({preventScroll:true});btn.scrollIntoView({block:"nearest"})}
}
function reorder23(source,target,above){
 const x=p.items.find(m=>m.id===source),y=p.items.find(m=>m.id===target);
 if(!x||!y||x===y||x.lock||x.zone!==y.zone)return;
 const a=p.items.filter(m=>m.zone===x.zone);
 a.splice(a.indexOf(x),1);a.splice(a.indexOf(y)+Number(above),0,x);
 let i=0;
 const next=p.items.map(m=>m.zone===x.zone?a[i++]:m);
 if(next.some((m,j)=>p.items[j]!==m))changeLayers23(()=>p.items=next,x.id)
}
document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-eye23]");
 if(!btn||gallery.open||modal.open)return;
 const x=p.items.find(m=>m.id===btn.dataset.eye23);
 if(!x)return;
 changeLayers23(()=>{
  if(x.hidden23)delete x.hidden23;
  else{x.hidden23=true;sel=sel.filter(k=>k!==x.id)}
 },x.id,"eye23")
});
document.addEventListener("keydown",e=>{
 if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||gallery.open||modal.open||e.isComposing||
    !["ArrowUp","ArrowDown"].includes(e.key)||e.target.closest("input,textarea,select,[contenteditable]"))return;
 const key=e.target.closest("[data-layer22]")?.dataset.layer22||(sel.length===1&&sel[0]);
 if(!key)return;
 const list=p.items.filter(x=>x.zone===zone),i=list.findIndex(x=>x.id===key),above=e.key==="ArrowUp";
 if(i===-1)return;
 e.preventDefault();e.stopImmediatePropagation();
 reorder23(key,list[i+(above?1:-1)]?.id,above)
},true);
{
 const box=$("#assets");let source,marked;
 const clear=()=>{marked?.removeAttribute("data-insert23");marked=null};
 box.addEventListener("dragstart",e=>{
  const row=e.target.closest(".layer22");
  if(!row||!row.draggable)return;
  source=row.dataset.layer22;
  e.dataTransfer.setData("application/x-viet-order",source);e.dataTransfer.effectAllowed="move"
 });
 box.addEventListener("dragover",e=>{
  if(!source)return;
  e.preventDefault();const row=e.target.closest(".layer22");clear();
  if(!row||row.dataset.layer22===source)return;
  marked=row;
  const r=row.getBoundingClientRect();
  row.dataset.insert23=e.clientY-r.top<r.height/2?"top":"bottom"
 });
 box.addEventListener("dragleave",e=>{if(!box.contains(e.relatedTarget))clear()});
 box.addEventListener("drop",e=>{
  if(!source)return;
  e.preventDefault();
  const x=source,target=marked?.dataset.layer22,above=marked?.dataset.insert23==="top";
  clear();source=null;
  if(target)reorder23(x,target,above)
 });
 document.addEventListener("dragend",()=>{source=null;clear()});
}
function relink23(x,from,to){
 if(x.urls22?.includes(from))x.urls22=x.urls22.map(url=>url===from?to:url)
}
