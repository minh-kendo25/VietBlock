function start23(host,x,reduce){
 const key=x.widget22, l=x.text.split("\n"), q=s=>host.querySelector(s), all=s=>Array.from(host.querySelectorAll(s)),value=i=>l[i]||"—";
 const out=q("output"),input=q("input"),rolling=q(".rail22");
 const press=(el,on)=>el.setAttribute("aria-pressed",on),select=(selector,el)=>all(selector).forEach(b=>press(b,b===el));
 let idx=0,choice=0,side=false,frame,scope;
 const set=(s,v)=>q(s).textContent=v;
 const animate=(el,from,ms=320)=>{
  if(reduce||!el?.animate)return;
  el.animate([from,{transform:"none",opacity:1}],{duration:ms,easing:"cubic-bezier(.17,.8,.24,1)"})
 };
 const updateFee=()=>{
  out.textContent=input.value;
  set("strong span",Number((input.value*Math.min(1000000,Math.max(0,Number(l[choice+3])||0))).toFixed(2)))
 };
 const calendar=()=>{
  const date=new Date();date.setHours(12,0,0,0);
  const fmt=new Intl.DateTimeFormat(active21,{day:"numeric",weekday:"long",month:"short"});
  all(".days23 button").forEach((b,i)=>{
   const d=new Date(date);d.setDate(date.getDate()+idx*7+i);
   b.textContent=String(d.getDate()).padStart(2,"0");b.setAttribute("aria-label",fmt.format(d));press(b,choice===i);
   if(choice===i)out.textContent=[d.getDate(),d.getMonth()+1].map(n=>String(n).padStart(2,"0")).join(" / ")
  })
 };
 function daylight(){
  const t=+input.value,night=t<6||t>18,z=night?(t+5)%24:t-6,offset=z/12;
  out.textContent=String(t).padStart(2,"0")+":00";
  const sky=q(".sky23"),orb=q(".sun23"),sunset=Math.abs(12-t)>=4;
  orb.setAttribute("cx",32+300*offset);orb.setAttribute("cy",82-53*Math.sin(offset*Math.PI));
  orb.setAttribute("fill",night?"#d3ebff":"#ffefb3");
  sky.style.background=night?"linear-gradient(#191537,#466192)":sunset?"linear-gradient(#dd735a,#ffcf80)":"linear-gradient(#5bb5da,#fff9cc)";
  q(".stars23").style.opacity=night?"1":"0";
  q(".glow23").style.transform="translateX("+(32+300*offset-218)+"px)";
  sky.dataset.time=night?"night":sunset?"dusk":"day";
 }
 const onRead=()=>{
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   const doc=scope===window?document.scrollingElement:scope;
   const length=doc.scrollHeight-doc.clientHeight;
   const pct=length>0?Math.round(Math.max(0,Math.min(1,doc.scrollTop/length))*100):100;
   out.textContent=pct+"%";q("ins").style.width=pct+"%"
  })
 };
 if(key==="read23"){
  scope=host.closest("#wall22")||window;
  onRead();scope.addEventListener("scroll",onRead,{passive:true});window.addEventListener("resize",onRead)
 }
 if(key==="dates23")calendar();
 if(key==="sun23")daylight();
 if(key==="fee23")updateFee();
 host.oninput=()=>{
  if(key==="compare23")q(".scene23").style.setProperty("--cut",input.value+"%");
  if(key==="sun23")daylight();
  if(key==="fee23")updateFee();
  if(key==="mail23")q("a").href=mailLink23(l[1],input.value);
 };
 // Keep the range control for keyboard use and allow direct manipulation of the artwork.
 const plane=q(".scene23,.pixelGrid23");
 let dragged=false;
 if(plane){
  const pixels=all(".pixelGrid23 button");
  let pid,paint,prev;
  function point(e){
   if(pid!==e.pointerId)return;
   const r=plane.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;
   if(key==="compare23"){
    input.value=Math.round(100*Math.max(0,Math.min(1,u)));
    host.oninput();return
   }
   if(u<0||u>=1||v<0||v>=1){prev=null;return}
   const col=Math.floor(u*8),row=Math.floor(v*8),n=col+8*row;
   if(prev===n)return;
   // Fill cells skipped between pointer events, including fast diagonal strokes.
   const cx=prev==null?col:prev%8,cy=prev==null?row:Math.floor(prev/8);
   const steps=Math.max(Math.abs(cx-col),Math.abs(cy-row),1);
   for(let j=1;j<=steps;j++)press(pixels[Math.round(cx+(col-cx)*j/steps)+8*Math.round(cy+(row-cy)*j/steps)],paint);
   prev=n
  }
  plane.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   if(pixels.length){
    const b=e.target.closest("button");if(!b)return;
    paint=b.getAttribute("aria-pressed")!=="true";
    for(const el of pixels)el.tabIndex=el===b?0:-1;
    b.focus({preventScroll:true})
   }
   dragged=true;pid=e.pointerId;prev=null;
   plane.setPointerCapture(pid);point(e)
  };
  plane.onpointermove=point;
  plane.onlostpointercapture=()=>pid=null
 }
 if(key==="pixels23"||key==="seats23")host.onkeydown=e=>{
  const b=e.target.closest("button"),d=({ArrowLeft:-1,ArrowRight:1,ArrowDown:8,ArrowUp:-8})[e.key];
  if(!d||!b?.closest(".pixelGrid23,.seatGrid23"))return;
  e.preventDefault();
  const cells=all(".pixelGrid23 button,.seatGrid23 button");
  let i=Number(b.dataset.b23);
  do{i=(i+d+cells.length)%cells.length}while(cells[i].disabled&&cells[i]!==b);
  if(key==="pixels23"){b.tabIndex=-1;cells[i].tabIndex=0}
  cells[i].focus()
 };
 host.onclick=e=>{
  const a=e.target.closest("a");
  if(key==="nav23"&&a){
   all("a").forEach(v=>v.removeAttribute("aria-current"));a.setAttribute("aria-current","location");
   animate(a,{transform:"scale(.85)"})
  }
  const b=e.target.closest("button");if(!b)return;
  const cmd=b.dataset.b23,n=Number(cmd),delta=cmd==="next"?1:-1;
  switch(key){
   case "route23":
    idx=1-idx;set("[data-change]",value(1+idx));out.textContent=value(3+idx);
    animate(q("[data-change]"),{transform:"perspective(150px) rotateX(-85deg)",opacity:.3});
    animate(q("i"),{transform:"translate(-16px,7px)",opacity:0});break;
   case "bell23":
    idx=(idx+1)%4;set("b",value(idx===3?4:idx+1));b.textContent=idx===3?"↺":3-idx+"  ✓";
    animate(q("i"),{transform:"rotate(-48deg) scale(.6)"});break;
   case "line23":
    select("button",b);q(".railmap23").style.setProperty("--station",n);
    out.textContent=[0,7,16,21][n]+" "+value(5);break;
   case "pixels23":
    if(dragged&&e.detail&&b.closest(".pixelGrid23")){dragged=false;return}
    if(cmd==="reset"||cmd==="clear")all(".pixelGrid23 button").forEach((el,i)=>press(el,cmd==="reset"&&pixel23[i]==="1"));
    else{press(b,b.getAttribute("aria-pressed")!=="true");animate(b,{transform:"scale(.44)"},160)}
    break;
   case "sound23":
    select("button",b);out.textContent=value(1+n);
    q(".phones23").style.setProperty("--case",["#ff6428","#9faeb7","#8873f7"][n]);
    animate(q(".phones23"),{transform:"perspective(290px) rotateY(30deg) rotate(-8deg)"},490);break;
   case "seats23":{
    press(b,b.getAttribute("aria-pressed")!=="true");
    const count=all('[aria-pressed="true"]').length;
    set("b span",count);out.textContent=Number((count*Math.max(0,Math.min(+l[3]||0,1000000))).toFixed(2));
    animate(b,{transform:"scale(.68)"},190);break
   }
   case "dates23":
    if(rolling.contains(b))select(".rail22 button",b);
    else{if(Number.isFinite(n))choice=n;else idx+=delta;calendar();animate(q(".days23"),{transform:"translateX("+(-delta*4)+"px)",opacity:.6})}
    break;
   case "bars23":
    select("button",b);set("em",market23[n][0]);out.textContent=market23[n][1];break;
   case "cards23":
    if(cmd==="flip")side=!side;else{idx=(3+idx+delta)%3;side=false}
    set("strong",value(1+idx*2+Number(side)));set("small","0"+(idx+1)+" / 03");
    press(q("[data-b23=flip]"),side);animate(q("strong"),{transform:"perspective(300px) rotateY(85deg)",opacity:.35},400);break;
   case "fee23":select("button",b);choice=n;updateFee();break;
   case "vcard23":{
    const safe=v=>v.replace(/[\r\n]/g," ").replace(/[\\;,]/g,m=>"\\"+m);
    const text=["BEGIN:VCARD","VERSION:3.0","N:;"+safe(value(0))+";;;","FN:"+safe(value(0)),"EMAIL:"+safe(value(1)),"END:VCARD",""].join("\r\n");
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([text],{type:"text/vcard;charset=utf-8"}));link.download="contact.vcf";link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1200);break
   }
   case "badge23":
    out.textContent=String(2+idx++).padStart(3,"0");
    if(!reduce)b.animate([{scale:1.32,rotate:"-23deg",opacity:.2},{scale:.87,offset:.58},{scale:1.06,offset:.8},{scale:1}],{duration:340});
    break;
   case "weave23":
    idx=(idx+1)%3;q(".rope23").innerHTML=waveMark23(idx);
    animate(q(".rope23"),{transform:"scaleY(.14)"},530);break
  }
 };
 return ()=>{
  host.onclick=host.oninput=host.onkeydown=null;
  if(plane)plane.onpointerdown=plane.onpointermove=plane.onlostpointercapture=null;
  if(scope){scope.removeEventListener("scroll",onRead);window.removeEventListener("resize",onRead);cancelAnimationFrame(frame)}
 }
}
