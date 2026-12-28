// One invitation clock for the gallery, including the offline dialog.
const invite17=(()=>{
 const key="vb.starInvite.v1",visited=new Set();
 let mounted=false,done=false,engaged=false,remaining=30000,start=null,timer,phase="wait";
 const root=()=>document.getElementById("gallery");
 const active=()=>!document.hidden&&root()?.querySelector(".gh .repo")&&!document.querySelector("dialog[open]:not(#gallery)")&&innerHeight>440;
 function muted(){
  try{const v=localStorage.getItem(key);return v==="opened"||Number(v)>Date.now()}catch{return false}
 }
 function remember(days){
  try{localStorage.setItem(key,days?String(Date.now()+days*86400000):"opened")}catch{}
 }
 function finish(days){
  if(days!==undefined)remember(days);
  done=true;phase="done";clearTimeout(timer);
  const pop=root()?.querySelector(".starInvite");
  if(pop?.contains(document.activeElement))root().querySelector(".repo")?.focus({preventScroll:true});
  pop?.remove()
 }
 function launch(e){
  const a=e.currentTarget,src=root().querySelector(".starJewel"),target=root().querySelector(".gh .repo"),to=target?.querySelector("svg");
  remember(0);
  if(phase==="retry"||!src||!to||e.altKey||e.metaKey||e.shiftKey||e.ctrlKey||matchMedia("(prefers-reduced-motion: reduce)").matches||!src.animate){
   setTimeout(()=>finish(),0);return
  }
  e.preventDefault();phase="fly";
  const initial=src.getBoundingClientRect(),end=to.getBoundingClientRect(),link=a.href;
  const x=initial.x+initial.width/2,y=initial.y+initial.height/2,dx=end.x+end.width/2-x,dy=end.y+end.height/2-y;
  const trail=document.createElement("div");trail.className="starTrail";trail.ariaHidden="true";
  trail.innerHTML=jewel17()+Array.from({length:10},(_,i)=>'<i style="opacity:'+(1-i*.095)+';width:'+(16-1.3*i)+'px"></i>').join("");
  root().append(trail);a.closest(".starInvite").remove();
  const frames=Array.from({length:25},(_,i)=>{
   const t=i/24,wave=Math.sin(Math.PI*t);
   return {visibility:"visible",transform:`translate3d(${x+dx*t-Math.min(118,innerWidth*.16)*wave}px,${y+dy*t*t-36*wave}px,0) translate(-50%,-50%) rotate(${t*360}deg) scale(${1+.45*wave-.74*t*t})`}
  });
  Array.from(trail.children).forEach((node,i)=>node.animate(frames,{duration:630,delay:i*9,easing:"cubic-bezier(.33,.06,.38,1)"}));
  setTimeout(()=>{
   trail.remove();if(!target.isConnected){finish();return}
   target.animate([{boxShadow:"0 0 0 0 #ff863abb"},{boxShadow:"0 0 0 18px #ff863a00"}],{duration:380});
   target.focus({preventScroll:true});
   const tab=window.open("about:blank","_blank");
   if(!tab){phase="retry";display();return}
   tab.opener=null;tab.location.replace(link);finish()
  },740)
 }
 function display(){
  const el=document.createElement("aside");el.className="starInvite";el.setAttribute("aria-labelledby","invite-title17");
  if(phase!=="retry"){phase="show";el.dataset.enter=""}
  el.innerHTML=`<button class="starClose" type="button" aria-label="Đóng">${glyph17("close")}</button>
   <span class="starJewel" aria-hidden="true">${jewel17()}<i></i><i></i><i></i></span>
   <div class="starCopy"><strong id="invite-title17">Bạn thích VietBlock chứ?</strong><p>Nếu tìm được mẫu ưng ý, bạn tặng mình một sao trên GitHub nhé!</p></div>
   <div class="starActions"><a href="${repo17}" target="_blank" rel="noopener noreferrer">${phase==="retry"?"Mở GitHub":"Tặng sao trên GitHub"}<span data-vb-stars></span>${glyph17("arrow")}</a><button type="button">Để sau</button></div>`;
  el.querySelector(".starClose").onclick=()=>finish(phase==="retry"?undefined:3);
  el.querySelector(".starActions button").onclick=()=>finish(phase==="retry"?undefined:7);
  el.querySelector("a").onclick=launch;
  root().append(el);localize16(el);counts17.paint()
 }
 function check(){
  clearTimeout(timer);
  if(start!==null)remaining=Math.max(0,remaining-(performance.now()-start));
  start=null;
  if(done||phase==="fly"||!active()||root().querySelector(".starInvite"))return;
  if(muted()){done=true;return}
  if(remaining>0){start=performance.now();timer=setTimeout(check,remaining+1)}
  else if(engaged)display()
 }
 function track(e){
  if(done||engaged||!root()?.querySelector(".gh .repo"))return;
  const k=e.target.closest?.("article[data-key]")?.dataset.key;
  if(k)visited.add(k);
  if(visited.size>=3||(e.type==="scroll"&&Math.max(window.scrollY,root().scrollTop)>=innerHeight)){
   engaged=true;check()
  }
 }
 function init(){
  counts17.paint();counts17.sync();
  if(!mounted){
   mounted=true;
   document.addEventListener("visibilitychange",check);
   document.addEventListener("close",()=>setTimeout(check,0),true);
   window.addEventListener("resize",check);
   window.addEventListener("storage",e=>{if(e.key===key&&muted())finish()});
   document.addEventListener("scroll",track,{capture:true,passive:true});
   document.addEventListener("pointerover",track);document.addEventListener("focusin",track);
   document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&active()&&root().querySelector(".starInvite")&&!e.target.matches("select")){
     e.preventDefault();e.stopPropagation();finish(phase==="retry"?undefined:3)
    }
   },true);
   root().addEventListener("click",e=>{
    if(e.target.closest(".gh .repo,.foot13 a[href='"+repo17+"']")){remember(0);setTimeout(()=>finish(),0)}
   },true)
  }
  check()
 }
 return {init,check}
})();
