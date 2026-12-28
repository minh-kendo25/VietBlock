// These blocks share their renderer and behavior across Studio, HTML and React.
// Content is stored as editable lines. The catalogue and localized defaults stay in Studio.
function isLink22(s){
 return typeof s==="string"&&/^(#|https?:\/\/|mailto:|tel:)/i.test(s)&&!/[\s<>"\\]/.test(s)
}
function block22(x){
 const key=x.widget22, raw=x.text.split("\n"),[a,b,c,d,e,f]=Array.from({length:6},(_,i)=>esc(raw[i]||"—"));
 const txt=i=>esc(raw[i]||"—"),opts=(indices,current=0)=>indices.map((v,i)=>`<button data-choice="${i}" aria-pressed="${i===current}">${txt(v)}</button>`).join("");
 const steps=(val,min,max,u=1)=>`<div class="step22"><button data-step="-1" aria-label="−" ${val<=min?"disabled":""}>−</button><output data-count="${val}" data-min="${min}" data-max="${max}" data-unit="${u}">${val*u}</output><button data-step="1" aria-label="+" ${val>=max?"disabled":""}>+</button></div>`;
 const addr=(i,hash)=>isLink22(x.urls22?.[i])?esc(x.urls22[i]):"#"+hash;
 if(key.endsWith("23"))return block23(x,addr);
 const link=(i,hash)=>`<a href="${addr(i,hash)}">${txt(i)}</a>`;
 const spin=`<button data-turn="-1" aria-label="←">←</button><button data-turn="1" aria-label="→">→</button>`;
 const barcode='<ins class="barcode22"></ins>';
 const dot='<i class="live22"></i>',num=(i,def)=>Number.isFinite(+raw[i])&&+raw[i]>0?Math.min(1e7,+raw[i]):def;
 const arc=(val,fg)=>`<svg class="meter22" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" fill="none" stroke="currentColor" opacity=".13" stroke-width="8"/><circle cx="40" cy="40" r="33" fill="none" stroke="${fg}" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${val} 100" transform="rotate(-90 40 40)"/></svg>`;
 const rail=(indices,classes="")=>`<div class="rail22 ${classes}">${opts(indices)}</div>`;
 const output=(i,cls="")=>`<output class="${cls}" data-out>${txt(i)}</output>`;
 let h="";
 switch(key){
 case "dispatch":h=`<div class="line22">${dot}<b>${a}</b>${output(1)}${spin}</div>`;break;
 case "chapters":h=`<div class="line22"><b>✳ ${a}</b>${link(1,"header")}${link(2,"body")}${link(3,"footer")}</div>`;break;
 case "zones":h=`<div class="line22"><big data-clock>09:41</big>${rail([0,1,2])}</div>`;break;
 case "crumb":h=`<div class="line22">${link(0,"header")}<em>╱</em>${link(1,"body")}<em>╱</em><b>${c}</b></div>`;break;
 case "status":h=`<div class="line22">${dot}<b>${a}</b><span></span><button data-check aria-pressed="true">${b}</button></div>`;break;
 case "edition":h=`<div class="line22"><div class="sun22">✺</div><div><b>${a}</b><small data-date>2026.12.28</small></div><button data-turn="1" data-out>${b} ↻</button></div>`;break;
 case "dock":h=`<div class="line22">${["header","body","footer"].map((k,i)=>`<a href="${addr(i,k)}"><strong>${["⤒","◫","⤓"][i]}</strong>${txt(i)}</a>`).join("")}</div>`;break;
 case "folio":h=`<div class="line22">${barcode}<b>${a}</b><button data-copy>${b} ⧉</button></div>`;break;
 case "ticket":h=`<div class="line22"><b>${a}</b>${barcode}</div><big>${b}</big><small>${c}</small><div class="cut22"></div><div class="line22">${steps(2,1,9)}<strong><output data-total>${2*num(3,24)}</output> ${e}</strong></div>`;break;
 case "tide":h=`<div class="line22"><b>${a}</b><small>${b}</small></div><div class="lake22">${arc(72,"#99f3d7")}<big data-out>72%</big></div><input type="range" min="0" max="100" value="72" aria-label="${a}">`;break;
 case "plans":h=`<div class="line22"><b>${a}</b>${rail([1,2])}</div>${output(3,"rate22")}<hr><div class="line22"><small>${f}</small>${link(6,"footer")}</div>`;break;
 case "brief":h=`<div class="line22"><small>${a}</small><output data-out>1 / 3</output></div>${[1,2,3].map((i)=>`<button class="task22" aria-pressed="${i===1}" data-task><i></i>${txt(i)}</button>`).join("")}<div class="linebar22"><ins style="width:33.33%"></ins></div>`;break;
 case "flow":h=`<div class="line22"><b>${a}</b><output data-out>1 / 3</output></div><div class="flow22">${[1,2,3].map(i=>`<button data-choice="${i-1}" aria-pressed="${i===1}"><i>0${i}</i>${txt(i)}</button>`).join("")}</div><strong data-info>${e}</strong>`;break;
 case "playlist":h=`<div class="line22"><div class="disc22"></div><div><small>${a}</small>${output(1,"song22")}<div class="line22">${spin}<span data-count-label>01 / 03</span></div></div></div>`;break;
 case "stock":h=`<div class="line22"><b>${a}</b><big data-out>${txt(1)}</big></div><div class="bars22">${[1,2,3,4,5,6,7].map((v,i)=>`<button data-choice="${i}" aria-pressed="${!i}"><i style="height:${Math.min(100,num(v,50))}%"></i><small>0${v}</small></button>`).join("")}</div>`;break;
 case "agenda":h=`<div class="line22"><small>${a}</small>${rail([1,2,3])}</div><div class="line22"><big data-out>${e}</big><span>✳</span></div><hr><strong data-info>${txt(7)}</strong>`;break;
 case "donate":h=`<div class="line22"><b>${a}</b>${dot}</div><big><output data-out>${num(1,10)}</output> ${e}</big>${rail([1,2,3])}<div class="linebar22"><ins style="width:20%"></ins></div>`;break;
 case "index":h=`<div class="line22"><b>${a}</b><small>01 — 03</small></div>${[1,2,3].map((v,i)=>`<button class="line22" data-choice="${i}" aria-pressed="${!i}"><small>0${v}</small><strong>${txt(v)}</strong><span>↗</span></button>`).join("")}<small data-out>${e}</small>`;break;
 case "timer":h=`<div class="line22">${dot}<b>${a}</b><small>MIN / SEC</small></div><big data-time>25:00</big><div class="line22"><button data-tick>${b}</button><button data-reset>${d} ↺</button></div>`;break;
 case "vote":h=`<b>${a}</b><div class="stars22">${[1,2,3,4,5].map(i=>`<button data-choice="${i-1}" aria-label="${i} / 5" aria-pressed="${i===4}" class="${i<=4?"lit22":""}">★</button>`).join("")}</div>${output(4)}`;break;
 case "swatches":h=`<div class="line22"><b>${a}</b><button data-copy>${b} ⧉</button></div><div class="paints22">${[2,3,4,5].map((v,i)=>`<button aria-label="${txt(v)}" style="background:${/^#[0-9a-f]{6}$/i.test(raw[v])?raw[v]:"#888888"}" data-choice="${i}" aria-pressed="${!i}"></button>`).join("")}</div>${output(2)}`;break;
 case "calc":h=`<small>${a}</small><div class="line22"><b>${b}</b>${steps(3,1,50)}</div><hr><div class="line22"><small>${c}</small><big><output data-total>${3*num(3,50)}</output> ${e}</big></div>`;break;
 case "faq":h=`<div class="line22"><b>${a}</b>${spin}</div><strong data-out>${b}</strong><p data-info>${c}</p>`;break;
 case "studio":h=`<div class="line22">${dot}<b>${a}</b><small>UTC+7</small></div>${rail([1,2,3])}${output(4)}`;break;
 case "return":h=`<a href="${addr(0,"header")}" class="line22"><b>${a}</b><span>↑</span></a>`;break;
 case "contact":h=`<div class="line22"><div><small>${a}</small><strong>${b}</strong></div><button data-copy>${c} ⧉</button></div>`;break;
 case "legal":h=`<div class="line22"><b>${a}</b>${rail([1,2])}</div>${output(3)}`;break;
 case "directory":h=`<div class="line22"><b>${a}</b>${[1,2,3].map((v,i)=>link(v,["header","body","footer"][i])).join("")}</div>`;break;
 case "credits":h=`<div class="line22"><span>✷</span><small>${a}</small>${output(1)}${spin}</div>`;break;
 case "print":h=`<button data-print class="line22">${barcode}<b>${a}</b><small>${b} ↗</small></button>`;break;
 }
 return `<div class="unit22" data-unit22="${key}"><div class="canvas22" style="font-size:min(${1600/x.uw22}cqw,${1600/x.uh22}cqh);width:${x.uw22/16}em;height:${x.uh22/16}em">${h}</div></div>`
}
function startBlock22(face,x,reduce){
 const host=face.querySelector(".unit22"),key=x.widget22,lines=x.text.split("\n"),q=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)];
 if(key.endsWith("23"))return start23(host,x,reduce);
 const out=q("[data-out]"),info=q("[data-info]"),label=q("[data-count-label]"),counter=q("[data-count]"),tick=q("[data-time]");
 let idx=0,handle=0,left=1500,end=0,disposed=false;
 const value=i=>lines[i]||"—",n=(i,d)=>+lines[i]>0&&Number.isFinite(+lines[i])?Math.min(+lines[i],1e7):d;
 if(out)out.setAttribute("aria-live","polite");
 function drawCount(){
  const count=+counter.dataset.count;
  counter.textContent=count;
  q('[data-step="-1"]').disabled=count<=+counter.dataset.min;
  q('[data-step="1"]').disabled=count>=+counter.dataset.max;
  q("[data-total]").textContent=Math.round(count*n(3,key==="ticket"?24:50)*100)/100
 }
 function clock(){
  const el=q("[data-clock]");
  if(el)el.textContent=new Date().toLocaleTimeString("en-GB",{timeZone:["Asia/Ho_Chi_Minh","Asia/Tokyo","Europe/Paris"][idx],hour:"2-digit",minute:"2-digit"});
  if(q("[data-date]"))q("[data-date]").textContent=new Date().toLocaleDateString(active21);
  handle=setTimeout(clock,60100-Date.now()%60000)
 }
 function timer(){
  if(end)left=Math.max(0,Math.ceil((end-Date.now())/1000));
  tick.textContent=[Math.floor(left/60),left%60].map(v=>String(v).padStart(2,"0")).join(":");
  if(!left)end=0;
  q("[data-tick]").textContent=value(end?2:1);
  if(end)handle=setTimeout(timer,1000)
 }
 function pick(i){
  idx=i;
  all("[data-choice]").forEach((el,j)=>{
   el.setAttribute("aria-pressed",j===i);
   if(key==="vote")el.classList.toggle("lit22",j<=i)
  });
  if(key==="zones"){clearTimeout(handle);clock()}
  if(!out)return;
  if(key==="flow"){out.textContent=(i+1)+" / 3";info.textContent=value(i+4)}
  else if(key==="agenda"){out.textContent=value(i+4);info.textContent=value(i+7)}
  else if(key==="faq"){out.textContent=value(i*2+1);info.textContent=value(i*2+2)}
  else if(key==="donate"){
   out.textContent=n(i+1,10);q("ins").style.width=100*n(i+1,10)/Math.max(n(1,10),n(2,10),n(3,10))+"%"
  }
  const start=({plans:3,legal:3,studio:4,index:4,swatches:2})[key]||1;
  if(!["flow","agenda","faq","donate"].includes(key))out.textContent=value(start+i)+(key==="edition"?" ↻":"");
  if(label)label.textContent="0"+(idx+1)+" / 03";
  if(!reduce&&out.animate)out.animate([{opacity:.48,translate:"0 4px"},{opacity:1,translate:"none"}],{duration:210});
  if(key==="playlist"&&!reduce)q(".disc22").animate([{rotate:"0deg"},{rotate:"360deg"}],{duration:920,easing:"cubic-bezier(.18,.62,.22,1)"})
 }
 if(key==="zones"||key==="edition")clock();
 if(key==="donate"||key==="stock")pick(0);
 if(key==="tide")q("input").oninput=e=>{
  out.textContent=e.target.value+"%";q("circle:last-child").setAttribute("stroke-dasharray",e.target.value+" 100")
 };
 host.onclick=async e=>{
  const el=e.target.closest("button");if(!el)return;
  const ds=el.dataset;
  if(ds.step){counter.dataset.count=+counter.dataset.count+Number(ds.step);drawCount()}
  if(ds.choice!=null)pick(+ds.choice);
  if(ds.turn)pick((idx+3+Number(ds.turn))%3);
  if(ds.task!=null||ds.check!=null){
   const was=el.getAttribute("aria-pressed")==="true";el.setAttribute("aria-pressed",!was);
   if(ds.task!=null){const size=all('[data-task][aria-pressed="true"]').length;out.textContent=size+" / 3";q("ins").style.width=100*size/3+"%"}
   else{el.textContent=value(was?2:1);q(".live22").style.opacity=was?".23":"1";q("b").textContent=value(was?3:0)}
  }
  if(ds.tick!=null||ds.reset!=null){
   clearTimeout(handle);
   if(ds.reset!=null){end=0;left=1500}else end=end?0:Date.now()+(left||1500)*1000;
   timer()
  }
  if(ds.print!=null)window.print();
  if(ds.copy!=null){
   const val=key==="swatches"?value(2+idx):value(key==="contact"?1:2);
   try{await navigator.clipboard.writeText(val);if(disposed)return;el.textContent="✓";clearTimeout(handle);handle=setTimeout(()=>el.textContent=value(key==="contact"?2:1)+" ⧉",1450)}
   catch{window.prompt(value(key==="contact"?2:1),val)}
  }
 };
 return ()=>{disposed=true;clearTimeout(handle);host.onclick=null}
}
