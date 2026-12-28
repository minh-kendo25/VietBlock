const catalogFX22=[
 ["spring22","Nén và bật",900],["fold22","Gập bản lề",920],["iris22","Mở khẩu độ",1050],["blinds22","Rèm lá dọc",950],["stamp22","Đóng dấu",620],
 ["glide22","Lướt phanh",780],["jolt22","Nhiễu số",530],["sail22","Xòe quạt",850],["prism22","Lật trục ngang",880],["flare22","Mở từ tâm",1000],
 ["pendulum22","Con lắc",2900],["pulse22","Nhịp đôi",2300],["loop22","Quỹ đạo tròn",4500],["bob22","Nhún nhảy",2100]
];
for(const [k,name,ms] of catalogFX22){motions[k]=name;times[k]=ms}
const tracks22=[
 ["Vào cảnh",["spring22","fold22","iris22","blinds22","stamp22","glide22","jolt22","sail22","prism22","flare22","letters","pop","up"]],
 ["Lặp",["pendulum22","pulse22","loop22","bob22","shimmer","float","showcase","wave","spin"]],
 ["Tương tác",["tilt","ripple","magnet","lift","scroll"]]
];
let track22=0;
function focusTrack22(k){
 const t=tracks22.findIndex(([,keys])=>keys.includes(k));
 if(t>=0)track22=t
}
function stagger22(ms){
 const l=layout(p,bp),items=p.items.filter(x=>sel.includes(x.id)&&!x.lock);
 items.sort((a,b)=>a.zone-b.zone||l.boxes[a.id].y-l.boxes[b.id].y||l.boxes[a.id].x-l.boxes[b.id].x);
 if(items.length>1)commit(()=>{items.forEach((x,i)=>x.delay=Math.min(3000,i*ms));still=false})
}
const art22={
 spring22:["Box","M14 15Q28 15 39 53Q52 20 65 43T102 55M20 57H101"],
 fold22:["PanelsTopLeft","M46 12V60L20 49V17L46 12L94 18V51L46 60M77 14Q101 37 79 54"],
 iris22:["Aperture","M40 10H25V25M80 10H95V25M25 47V62H40M80 62H95V47M32 36A28 28 0 1 0 88 36A28 28 0 1 0 32 36"],
 blinds22:["AlignHorizontalSpaceAround","M24 17V54M32 14V57M40 11V60M48 9V62M72 9V62M80 11V60M88 14V57M96 17V54"],
 stamp22:["Check","M60 6V16M27 20L39 26M93 20L81 26M20 46L34 42M100 46L86 42M30 57H90M41 62H79"],
 glide22:["Zap","M8 25H34M23 32H45M11 39H36M18 47H41M92 19L82 53M101 19L91 53"],
 jolt22:["Command","M19 14H68M30 19H99M19 25H39M84 28H104M12 37H34M25 45H41M80 43H99M26 52H73M52 57H94"],
 sail22:["Layers3","M34 53L27 23L66 9L85 45ZM34 53L44 16L87 26L78 60ZM34 53L58 11L98 37L81 59Z"],
 prism22:["RotateCw","M28 36L44 10H76L92 36L76 62H44ZM19 36H101M33 19H88M33 53H88"],
 flare22:["Maximize","M24 25V13H96V25M24 47V59H96V47M13 36H107M52 8L60 2L68 8M52 64L60 70L68 64"],
 pendulum22:["Bell","M60 4L30 48Q60 72 90 48L60 4V38M44 4H76"],
 pulse22:["Heart","M7 38H19L25 25L32 48L38 35H79L84 44L94 20L99 38H113"],
 loop22:["Orbit","M36 36A24 24 0 1 0 84 36A24 24 0 1 0 36 36M30 36A30 30 0 1 1 90 36"],
 bob22:["Sparkles","M23 57H97M36 15L43 21M60 8V16M84 15L77 21M32 32L22 29M88 32L98 29"],
 letters:["Type","M19 51H101M19 57H101M26 15V49M93 15V49"],
 pop:["Plus","M60 4V67M20 36H100M32 11L88 61M32 61L88 11"],
 up:["ArrowUp","M32 61V19L25 26M88 61V19L95 26M48 59H72M54 65H66"],
 shimmer:["Sparkles","M39 9L18 62M50 9L29 62M86 9L65 62M99 9L78 62"],
 float:["Plane","M18 42Q27 20 53 35T102 27M18 52Q27 30 53 45T102 37"],
 showcase:["Hexagon","M24 18L60 5L96 18V52L60 66L24 52ZM24 18L60 31L96 18M60 31V66"],
 wave:["Leaf","M12 32Q26 9 60 32T108 32M12 41Q26 18 60 41T108 41"],
 spin:["RotateCw","M32 40A28 28 0 0 1 85 23L74 21M88 32A28 28 0 0 1 35 49L46 51"],
 tilt:["Box","M26 16L97 6L91 60L29 54ZM35 6L88 16L96 56L23 61Z"],
 ripple:["MousePointerClick","M31 36A29 29 0 1 0 89 36A29 29 0 1 0 31 36M38 36A22 22 0 1 0 82 36A22 22 0 1 0 38 36"],
 magnet:["MousePointer2","M19 24Q35 4 60 34T101 46M19 46Q35 66 60 36T101 24M14 35H106"],
 lift:["Layers3","M23 40L60 55L97 40M23 48L60 63L97 48M23 32L60 47L97 32"],
 scroll:["MoveDown","M42 6V65M78 6V65M33 25V47M87 25V47"]
};
function motionTile22(k,i){
 const [symbol,trail]=art22[k]||["Zap",""];
 return `<button class="mt22" data-motion="${k}" aria-pressed="false" draggable="true">
 <span class="frame22 web c${i%6}" aria-hidden="true"><svg viewBox="0 0 120 72"><path d="${trail}"/></svg>
 <b class="inside" style="--time:${Math.min(1800,times[k]||750)}ms;--power:.64;--delay:0s;--radius:10px">${k==="letters"?'<span style="--i:0">A</span><span style="--i:3">a</span>':icon(symbol)}</b>
 <i>${icon("Check")}</i></span><span>${esc(motions[k])}</span></button>`
}
function light22(b,on){
 const inner=b?.querySelector(".inside");if(!inner)return;
 inner.className="inside"+(on&&!still&&!p.quiet?" "+b.dataset.motion:"")
}
for(const event of ["pointerover","pointerout","focusin","focusout"])$("#assets").addEventListener(event,e=>{
 const b=e.target.closest(".mt22");
 if(b&&!b.contains(e.relatedTarget))light22(b,event==="focusin"||event==="pointerover")
});
function effectHead22(){
 const x=selected(),count=p.items.filter(v=>sel.includes(v.id)&&!v.lock).length;
 const selectedLabel=count>1?count+" × "+tr16("Lớp"):x?layerName22(x):tr16("Chọn lớp trên trang");
 return `<div class="target22"><button data-act22="choose" title="Chọn lớp trên trang">${icon("Layers3")}<strong data-original>${esc(selectedLabel)}</strong>${icon("ChevronDown")}</button>
 <button data-act22="replay" title="Phát lại" aria-label="Phát lại" ${count?"":"disabled"}>${icon("RotateCw")}</button>
 <button data-motion="none" title="Gỡ chuyển động" aria-label="Gỡ chuyển động" ${count?"":"disabled"}>${icon("X")}</button></div>
 ${count&&x.motion!=="none"&&!["lift","tilt","magnet","scroll"].includes(x.motion)?`<div class="pace22"><span>${esc(motions[x.motion])}</span>${[.5,1,2].map(v=>`<button data-speed22="${v}" aria-pressed="${x.time===duration22(x.motion,v)}">${v}×</button>`).join("")}</div>`:""}
 ${count>1?`<div class="pace22"><span>Lệch nhịp</span>${[0,90,180].map(ms=>`<button data-stagger22="${ms}">${ms} ms</button>`).join("")}</div>`:""}
 <div class="pick8 fxTabs22">${tracks22.map(([n,arr],i)=>`<button data-fx22="${i}" aria-pressed="${track22===i}">${n} <small>${arr.length}</small></button>`).join("")}</div>`
}
function motionMenu22(){
 return '<div class="motionGrid22">'+tracks22[track22][1].map(motionTile22).join("")+'</div>'
}
function syncEffects22(){
 if(tab!==3)return;
 $("#libHead").innerHTML=effectHead22();
 const layers=p.items.filter(v=>sel.includes(v.id)&&!v.lock);
 $$(".mt22").forEach(b=>b.setAttribute("aria-pressed",!!layers.length&&layers.every(x=>x.motion===b.dataset.motion)))
}
function duration22(k,v){return clamp(Math.round((times[k]||750)/v),150,15000)}
function batchFx22(k,one,speed){
 if(k&&!Object.hasOwn(motions,k))return;
 const targets=(one?[one]:p.items.filter(x=>sel.includes(x.id))).filter(x=>!x.lock);
 if(!targets.length){if(!one&&p.items.length)return palette22(true,k);return toast("Hãy chọn một lớp chưa khóa trên trang")}
 const list=targets.filter(x=>k!=="letters"||["title","text","button"].includes(x.type));
 if(!list.length)return toast("Hiệu ứng này dùng cho chữ");
 if(k)focusTrack22(k);
 const keyboard=document.activeElement?.matches(".mt22:focus-visible,[data-speed22]:focus-visible");
 commit(()=>{
  for(const x of list){
   if(k){x.motion=k;
    if(k==="none")x.delay=0;
    if(["lift","magnet","tilt"].includes(k))x.hover="none";
    if(k==="ripple")x.press="none";
   }
   x.time=duration22(x.motion,speed||1);
  }
  if(one)sel=[one.id];
  still=false
 });
 if(keyboard)$(speed?'[data-speed22="'+speed+'"]':'.mt22[data-motion="'+k+'"]')?.focus({preventScroll:true});
 if(list.length!==targets.length)toast("Hiệu ứng này dùng cho chữ");
 if(k&&innerWidth<=680)document.body.classList.remove("drawer")
}
