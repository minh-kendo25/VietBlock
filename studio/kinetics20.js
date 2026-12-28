// Seconds and SVG units; no simulation runs when the sculpture is at rest.
let releaseRibbon19;
function ribbon16(box){
 releaseRibbon19?.();
 if(!box)return;
 const art=box.querySelector("svg"),motion=matchMedia("(prefers-reduced-motion: reduce)");
 const shadows=art.querySelectorAll(".floor20 ellipse");
 const bodies=Array.from(art.querySelectorAll(".ribbon13>g"),(g,i)=>{
  const [x,w,lift,yaw,tilt,roll]=solids20[i],shadow=shadows[i];
  const delay=.57*(x+10)/611;
  return {g,shadow,x,w,lift,yaw,tilt,roll,delay,center:g.getAttribute("transform"),
    faces:Array.from(g.children).slice(1),rest:project20(w,yaw,tilt,roll).faces,shade:shadow.getAttribute("opacity")}
 });
 let frame=0,start=null,first=true;
 function rest(){
  cancelAnimationFrame(frame);frame=0;first=false;
  for(const o of bodies){
   o.g.removeAttribute("opacity");o.g.setAttribute("transform",o.center);
   o.faces.forEach((face,i)=>face.setAttribute("transform",o.rest[i]));
   o.shadow.setAttribute("cx",o.x);o.shadow.setAttribute("opacity",o.shade)
  }
  art.style.transform=""
 }
 function pose(o,x,gap,bend,opacity){
  const {g,w,yaw,tilt,roll,shadow}=o;
  const result=project20(w,yaw+11*bend,tilt+6*bend,roll+17*bend);
  const y=plane20-gap-result.bottom;
  g.setAttribute("transform","translate("+f20(x)+" "+f20(y)+")");
  g.setAttribute("opacity",f20(opacity));
  o.faces.forEach((face,i)=>face.setAttribute("transform",result.faces[i]));
  shadow.setAttribute("cx",f20(x));
  shadow.setAttribute("opacity",f20(opacity*Math.exp(-gap/55)))
 }
 function tick(now){
  if(!box.isConnected){frame=0;return}
  start??=now;
  const sec=(now-start)/1000;
  if(sec>=1.82||motion.matches||document.hidden){rest();return}
  for(const o of bodies){
   const {delay,lift,w,x}=o;
   const t=sec-delay;
   if(t<0){
    if(first){o.g.setAttribute("opacity","0");o.shadow.setAttribute("opacity","0")}
    continue
   }
   const height=Math.min(lift+Math.min(102,125-.53*w),plane20+10-1.74*w);
   const gravity=1960;
   const up=first?0:Math.sqrt(2*gravity*(height-lift));
   const impact=Math.sqrt(2*gravity*height);
   const duration=(up+impact)/gravity;
   const age=t-duration;
   if(age<0){
    const p=t/duration;
    const gap=(first?height:lift)+up*t-gravity*t*t/2;
    const shift=first?-Math.min(45+w*.21,x+53-.87*w)*(1-p)**2:-14*Math.sin(Math.PI*p);
    const spin=first?-1+p*1.26:-.82*Math.sin(Math.PI*p)+p*.26;
    pose(o,x+shift,gap,spin,first?Math.min(1,t/.058):1)
   }else{
    // Recover a fraction of impact speed, then damp translation and rotation.
    const k=8.6,omega=16.2,restitution=.49;
    const fade=Math.exp(-k*age);
    const gap=lift+fade*(-lift*Math.cos(omega*age)+(impact*restitution-k*lift)/omega*Math.sin(omega*age));
    const swing=Math.exp(-8*age);
    pose(o,x+9*swing*Math.sin(19*age),Math.max(0,gap),swing*(.26*Math.cos(21*age)-.61*Math.sin(21*age)),1)
   }
  }
  frame=requestAnimationFrame(tick)
 }
 function play(){
  if(motion.matches||frame)return;
  art.style.transform="";start=null;frame=requestAnimationFrame(tick)
 }
 function sync(){
  if(motion.matches){rest();box.removeAttribute("role");box.tabIndex=-1}
  else{box.setAttribute("role","button");box.tabIndex=0}
 }
 sync();
 motion.addEventListener("change",sync);
 releaseRibbon19=()=>{cancelAnimationFrame(frame);motion.removeEventListener("change",sync);releaseRibbon19=null};
 box.onclick=play;
 box.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!e.repeat)play()}};
 box.onpointermove=e=>{
  if(motion.matches||frame||e.pointerType==="touch")return;
  const r=box.getBoundingClientRect();
  art.style.transform="perspective(1100px) rotateX("+(.5-(e.clientY-r.top)/r.height)*6+"deg) rotateY("+((e.clientX-r.left)/r.width-.5)*-11+"deg)"
 };
 box.onpointerleave=()=>art.style.transform="";
 if(!window.scrollY&&(typeof scrollTopSaved==="undefined"||scrollTopSaved<280))play();else rest()
}
