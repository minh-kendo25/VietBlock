// The gallery is a modal on disk and a normal page on the web. Keep the
// picker beside its trigger and the transition inside the active surface.
const locale18=code=>code==="zh"?"zh-Hans":code;
function picker16(){
 return `<button type="button" class="lang16" aria-haspopup="menu" aria-expanded="false" data-original aria-label="${tr16("Ngôn ngữ")} · ${languages16[lang16]}">
  ${glyph17("language")}<b aria-hidden="true">${lang16.toUpperCase()}</b><i aria-hidden="true"></i></button>`
}
function updateTriggers18(){
 for(const trigger of document.querySelectorAll("button.lang16")){
  trigger.querySelector("b").textContent=lang16.toUpperCase();
  trigger.setAttribute("aria-label",tr16("Ngôn ngữ")+" · "+languages16[lang16]);
 }
}

function bindLanguages18(change){
 const codes=Object.keys(languages16);
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let menu,anchor,flight,openAt;
 const scrollOffset=()=>window.scrollY+(anchor?.closest("dialog[open]")?.scrollTop||0);
 function close(refocus=false){
  if(!menu)return;
  const owner=anchor;
  menu.remove();menu=null;anchor=null;
  owner.setAttribute("aria-expanded","false");owner.removeAttribute("aria-controls");
  if(refocus&&owner.isConnected)owner.focus({preventScroll:true})
 }
 function focusRow(i){
  const row=menu.querySelectorAll("[data-locale]")[(i+codes.length)%codes.length];
  row.focus({preventScroll:true});
  const r=row.getBoundingClientRect(),m=menu.getBoundingClientRect();
  if(r.top<m.top+5)menu.scrollTop+=r.top-m.top-6;
  if(r.bottom>m.bottom-5)menu.scrollTop+=r.bottom-m.bottom+6
 }
 function position(){
  if(!menu)return;
  if(!anchor.isConnected){close();return}
  const r=anchor.getBoundingClientRect(),w=menu.offsetWidth;
  const right=document.documentElement.clientWidth;
  const left=Math.max(10,Math.min(right-w-10,r.right-w+9));
  menu.style.left=left+"px";menu.style.top=(r.bottom+9)+"px";
  menu.style.maxHeight=Math.max(72,innerHeight-r.bottom-22)+"px";
  menu.style.setProperty("--edge18",r.left+r.width/2-left+"px")
 }
 function open(owner,at=codes.indexOf(lang16)){
  close();anchor=owner;
  const other=document.querySelector("#menu");if(other)other.hidden=true;
  const panel=document.createElement("div");
  panel.id="locales18";panel.dataset.original="";panel.setAttribute("role","menu");
  panel.setAttribute("aria-label",tr16("Ngôn ngữ"));
  panel.innerHTML=`<div class="menuTitle18" aria-hidden="true">${tr16("Ngôn ngữ")}<i></i></div>`+codes.map(k=>
   `<button type="button" data-locale="${k}" lang="${locale18(k)}" role="menuitemradio" aria-checked="${k===lang16}" tabindex="-1">
    <i aria-hidden="true"><b>${k.toUpperCase()}</b></i><span>${languages16[k]}</span>
    ${k===lang16?'<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="m4 10 4 4 8-9"/></svg>':""}</button>`
  ).join("");
  anchor.setAttribute("aria-expanded","true");anchor.setAttribute("aria-controls",panel.id);
  menu=panel;anchor.after(panel);position();focusRow(at);openAt=scrollOffset()
 }
 function choose(next){
  const trigger=anchor;close(true);
  if(next===lang16||!codes.includes(next))return;
  if(reduced.matches||!Element.prototype.animate){change(next);return}
  const layer=document.createElement("div"),host=trigger.closest("dialog[open]")||document.body;
  layer.className="deal18";layer.dataset.original="";layer.setAttribute("aria-hidden","true");
  const r=trigger.getBoundingClientRect();
  layer.style.setProperty("--launch-x",r.x+r.width/2-innerWidth/2+"px");
  layer.style.setProperty("--launch-y",r.y+r.height/2-innerHeight/2+"px");
  layer.innerHTML=localeBlock20(lang16,next);
  host.append(layer);
  const abort=new AbortController(),opts={signal:abort.signal};
  let applied=false,finished=false;
  function commit(){if(!applied){applied=true;change(next)}}
  function finish(){
   if(finished)return;
   finished=true;abort.abort();clearTimeout(safety);
   try{commit()}finally{layer.remove();flight=null}
  }
  flight=finish;
  // The two faces meet at the centre at 44%. Bind the swap to the animation
  // clock so the background changes underneath a fully opaque veil.
  const safety=setTimeout(finish,1850);
  layer.addEventListener("animationend",e=>{
   if(e.animationName==="edge18")commit();
   if(e.animationName==="veil18")finish()
  },opts);
  reduced.addEventListener("change",finish,opts);
  document.addEventListener("visibilitychange",finish,opts);
  window.addEventListener("pagehide",finish,opts)
 }
 document.addEventListener("pointerdown",e=>{
  if(menu&&!menu.contains(e.target)&&!anchor.contains(e.target))close()
 },true);
 document.addEventListener("focusin",e=>{
  if(menu&&!menu.contains(e.target)&&!anchor.contains(e.target))close()
 },true);
 document.addEventListener("click",e=>{
  const owner=e.target.closest("button.lang16");
  if(owner){
   e.stopPropagation();if(!flight){if(owner===anchor)close(true);else open(owner)}
  }else if(menu?.contains(e.target)){
   e.stopPropagation();const row=e.target.closest("[data-locale]");if(row)choose(row.dataset.locale)
  }
 },true);
 document.addEventListener("keydown",e=>{
  if(flight){
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   e.preventDefault();e.stopImmediatePropagation();if(e.key==="Escape"||e.key==="Tab")flight();return
  }
  const owner=e.target.closest("button.lang16");
  if(!menu&&!owner)return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const key=e.key;
  if(!menu){
   if(["ArrowUp","ArrowDown","Home","End"].includes(key)){
    e.preventDefault();e.stopPropagation();open(owner,key==="Home"?0:key==="End"?-1:undefined)
   }else if([" ","Enter"].includes(key))e.stopPropagation();
   return
  }
  e.stopImmediatePropagation();
  if(key==="Tab"){close(true);return}
  e.preventDefault();
  if(key==="Escape"){close(true);return}
  const code=e.target.closest("[data-locale]")?.dataset.locale;
  if(key==="Enter"||key===" "){if(code&&!e.repeat)choose(code);return}
  const i=codes.indexOf(code||lang16);
  if(key==="Home"||key==="End")focusRow(key==="Home"?0:-1);
  else if(key==="ArrowDown"||key==="ArrowUp")focusRow(i+(key==="ArrowDown"?1:-1));
  else if(key.length===1){
   const k=codes.findIndex(c=>c.startsWith(key.toLowerCase())||languages16[c].toLowerCase().startsWith(key.toLowerCase()));
   if(k>=0)focusRow(k)
  }
 },true);
 document.addEventListener("scroll",e=>{
  // A pending scroll event from before the click mustn't dismiss the new menu.
  if(menu&&!menu.contains(e.target)&&scrollOffset()!==openAt)close()
 },true);
 window.addEventListener("resize",position);
 window.addEventListener("blur",()=>close())
}

function localeBlock20(from,to){
 const mark='<svg aria-hidden="true" viewBox="0 0 100 100" class="vMark18">'+wire19()+'</svg>';
 const label=(code,side)=>'<div class="plane20 '+side+'" lang="'+locale18(code)+'">'+mark+
  '<small>VIETBLOCK</small><strong>'+languages16[code]+'</strong><i class="slots20"></i></div>';
 const ends='<i class="plane20 lid20"></i><i class="plane20 base20"></i>';
 const sides='<i class="plane20 left20"></i><i class="plane20 rear20"></i>'+ends;
 const sparks=[[-27,-12,4.7,0],[-31,1,2.7,1],[-25,11,5.9,2],[25,-11,5.7,3],[31,2,2.9,4],[26,12,4.2,5]]
  .map(([x,y,size,i])=>'<div class="orbit20" style="--x:'+x+'em;--y:'+y+'em;--size:'+size+'em;--delay:'+(i%3*44)+'ms;--a:'+(i%2?-1:1)+'"><div class="solid20">'+
  '<i class="plane20 front20"></i><i class="plane20 right20"></i>'+sides+'</div></div>').join("");
 return '<div class="shade18"></div><div class="stage20"><div class="ground20"></div>'+sparks+
  '<div class="carrier20"><div class="solid20">'+label(from,"front20")+label(to,"right20")+sides+
  '</div></div></div><div class="swap18"></div>'
}
