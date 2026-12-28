// A section can contain several full-width template backgrounds above its base.
const solidInk = s => /^#[\da-f]{6}$/i.test(s);
const isDye = x => ["labportrait","labtype","labscatter"].includes(x?.panel);
function surfaceScope(x) {
  return x?.band && bands(p).some(b=>b.band===x.band) ? "part" : String(x?.zone??zone);
}
function surfaceTargets(scope, layer=selected()){
  const part=scope==="part",all=scope==="all";
  const regions=part?[]:all?[0,1,2]:[Number(scope)];
  const includes=x=>part?x.band===layer?.band:regions.includes(x.zone);
  const layers=p.items.filter(includes);
  const blocks=layers.filter(x=>x.backdrop);
  const dyes=layers.filter(isDye);
  const paints=[...regions.map(i=>p.sections[i].bg),...blocks.map(x=>x.gradient||x.bg||p.sections[x.zone].bg)];
  return {regions,blocks,dyes,layers,part,bg:paints[0],mixed:new Set(paints).size>1,
    name:part?blocks[0]?.name||"Phần này":all?"Cả trang":zones[Number(scope)]};
}
function surfaceButton(scope,x){
  const s=surfaceTargets(scope,x);
  const bg=s.mixed?"linear-gradient(135deg,#fafafa 50%,#202122 50%)":s.bg;
  const heading=scope==="part"?"Nền phần":"Nền "+s.name;
  const title=scope==="part"?"Đổi nền riêng phần "+s.name:"Đổi nền "+s.name;
  return '<button type="button" class="surface-open" data-do="'+(x?'layerSurface':'background')+'" aria-haspopup="dialog" title="'+esc(title)+'"><i style="background:'+esc(bg)+'"></i><span>'+heading+'</span>'+icon("ChevronDown")+'</button>'
}
function surfaceBar(){
 return surfaceButton(String(zone))+'<button type="button" class="surface-fast" data-do="inkBlack" title="Tô đen toàn bộ '+zones[zone]+'"><i></i>Đen</button><button type="button" class="surface-fast" data-do="inkWhite" title="Tô trắng toàn bộ '+zones[zone]+'"><i></i>Trắng</button>'
}
function surfaceInspector(x) {
 const scope=surfaceScope(x);
 const shortcut=solidInk(x.bg)&&!x.backdrop?x.bg:null;
 return '<div class="surface-tools">'+surfaceButton(scope,x)+
  (shortcut?'<button type="button" class="surface-match" data-do="matchSurface" title="Tô nền '+(scope==="part"?"phần này":zones[x.zone])+' theo màu nền của lớp đang chọn"><i style="background:'+shortcut+'"></i>Khớp nền</button>':"")+'</div>'
}
function surfaceLowContrast(t,bg){
 if(!solidInk(bg))return [];
 const l=luminance(bg);
 return t.layers.filter(x=>{
  if(!["title","text","icon"].includes(x.type)||x.lock||x.bg||x.gradient||x.material!=="none"||!solidInk(x.fg))return false;
  const f=luminance(x.fg);
  return (Math.max(f,l)+.05)/(Math.min(f,l)+.05)<3
 })
}
function fitNewInk(x){
 if(!["title","text","icon"].includes(x.type)||x.bg||x.gradient)return;
 const layer=x.band&&p.items.find(b=>b.backdrop&&b.band===x.band);
 const bg=layer?.gradient||layer?.bg||p.sections[x.zone].bg;
 if(surfaceLowContrast({layers:[x]},bg).length)x.fg=luminance(bg)>.18?"#16161a":"#ffffff"
}
function applySurface(t,paint,merge,adjust){
 const {bg,dynamic=false,fx=""}=paint;
 const low=surfaceLowContrast(t,bg);
 commit(()=>{
   for(const i of t.regions)Object.assign(p.sections[i],{bg,dynamic,fx});
   for(const x of t.blocks){
     x.bg=solidInk(bg)?bg:"";
     // Gradients spanning a whole region must not restart at each band.
     x.gradient=t.part&&!solidInk(bg)?bg:""
   }
   if(merge)for(const x of t.dyes){x.bg="";x.gradient=""}
   if(adjust)for(const x of low)x.fg=luminance(bg)>.18?"#16161a":"#ffffff";
 });
 toast("Đã đổi nền "+t.name+(low.length&&!adjust?" · Kiểm tra độ tương phản chữ":" · Ctrl+Z để hoàn tác"))
}
function quickSurface(mode){
 const x=selected(),match=mode==="matchSurface";
 const t=surfaceTargets(match?surfaceScope(x):String(zone));
 const bg=match?(solidInk(x?.bg)?x.bg:"#09090a"):mode==="inkBlack"?"#000000":"#ffffff";
 applySurface(t,{bg},!match&&(isDye(x)||t.layers.length===1&&t.dyes.length===1),false)
}
function background(scope=String(zone)){
 const x=selected(),slot=surfaceScope(x),part=slot==="part";
 const colors=["#000000","#09090a","#ffffff","#f8f2e7","#1b2335","#15443d","#d9d1fe","#ff6432"];
 const paints=presets.filter(a=>a.type==="paint"&&a.group===7);
 const html='<div class="surf-scope">'+zones.concat("Cả trang").map((label,i)=>'<button type="button" data-area-bg="'+(i===3?"all":i)+'">'+label+'</button>').join("")+'</div>'+
 (part?'<button type="button" class="surf-part" data-area-bg="part">Chỉ phần '+esc(surfaceTargets("part",x).name)+'</button>':"")+
 '<div id="surfStatus" aria-live="polite"></div>'+
 '<div class="surf-hex"><input type="color" id="solid" aria-label="Chọn màu nền"><input id="surfHex" maxlength="7" aria-label="Mã màu HEX" spellcheck="false" placeholder="#000000">'+
 (solidInk(x?.bg)?'<button type="button" data-color="'+x.bg+'">Màu lớp</button>':"")+'</div>'+
 '<div class="surf-palette">'+colors.map((c,i)=>'<button type="button" data-color="'+c+'" style="--ink-bg:'+c+'" title="'+["Đen","Đen chân dung","Trắng","Kem","Xanh đêm","Xanh rừng","Tím sương","Cam"][i]+' · '+c+'"></button>').join("")+'</div>'+
 '<div class="surf-presets">'+paints.map((a,i)=>'<button type="button" title="'+esc(a.name)+'" data-preset-bg="'+i+'" style="--ink-bg:'+esc(a.gradient)+'"></button>').join("")+'</div>'+
 '<label class="surf-check"><input id="surfMove" type="checkbox">Nền chuyển động</label>'+
 '<label class="surf-check"><input id="surfJoin" type="checkbox">Hòa nền chân dung vào vùng này</label>'+
 '<label class="surf-check"><input id="surfText" type="checkbox"><span></span></label>'+
 '<div class="surf-actions"><button type="button" data-do="dismiss">Hủy</button><button type="button" class="primary" id="applySurface">Áp dụng</button></div>';
 show("Nền trang",html);
 modal.className="surface-modal";
 if(form.hidden)modal.classList.add("surf-left");
 const q=id=>modal.querySelector("#"+id),hex=q("surfHex"),solid=q("solid"),join=q("surfJoin"),text=q("surfText"),motion=q("surfMove"),apply=q("applySurface");
 let t,paint,dirty=false;
 // Preview by changing paint only. Never rebuild canvases or save drafts while scrubbing.
 const rollback=new Map();
 function restore(){for(const undo of rollback.values())undo();rollback.clear()}
 function style(el,key,value){
  if(!el)return;
  if(!rollback.has(el)){
    const css=el.style.cssText,cls=el.className;
    rollback.set(el,()=>{el.style.cssText=css;el.className=cls})
  }
  el.style[key]=value
 }
 function preview(){
  restore();
  const bg=paint.bg,low=surfaceLowContrast(t,bg);
  text.parentElement.hidden=!low.length;
  text.nextElementSibling.textContent="Tăng tương phản cho "+low.length+" lớp chữ";
  join.parentElement.hidden=!t.dyes.some(a=>a.bg||a.gradient);
  motion.parentElement.hidden=t.part||solidInk(bg);
  q("surfStatus").textContent=(t.mixed&&!dirty?"Nhiều màu nền · ":"")+
   (scope==="all"?"Đổi cả Header, Body và Footer trên trang này.":t.part?"Chỉ đổi phần đang chọn trong Body.":t.blocks.length?"Đổi toàn bộ "+t.name+", gồm "+t.blocks.length+" phần.":"Đổi nền "+t.name+", giữ nguyên vị trí các lớp.");
  apply.disabled=!dirty||hex.getAttribute("aria-invalid")==="true";
  modal.querySelectorAll("[data-area-bg]").forEach(b=>b.setAttribute("aria-pressed",scope===b.dataset.areaBg));
  modal.querySelectorAll("[data-color],[data-preset-bg]").forEach(b=>b.setAttribute("aria-pressed",(!t.mixed||dirty)&&bg===(b.dataset.color||paints[b.dataset.presetBg]?.gradient)));
  if(!dirty)return;
  for(const i of t.regions){
    const el=$("#page > section[data-zone='"+i+"'] > .back");
    style(el,"background",bg);
    el.className="back"+(motion.checked&&!solidInk(bg)?" wave":"")+(paint.fx?" vb-"+paint.fx+(motion.checked?"":" still-layer"):"")
  }
  for(const b of t.blocks)style(node(b)?.querySelector(".face"),"background",t.part||solidInk(bg)?bg:"transparent");
  if(join.checked)for(const a of t.dyes)style(node(a)?.querySelector(".face"),"background","transparent");
  if(text.checked)for(const a of low)style(node(a)?.querySelector(".face"),"color",luminance(bg)>.18?"#16161a":"#ffffff")
 }
 function choose(next,input=false){
  paint=next;dirty=true;
  hex.setAttribute("aria-invalid","false");
  if(!input)hex.value=solidInk(next.bg)?next.bg.toUpperCase():"";
  if(solidInk(next.bg))solid.value=next.bg;
  motion.checked=!t.part&&!!next.dynamic;preview()
 }
 function changeScope(value){
  scope=value;t=surfaceTargets(scope,x);
  if(!dirty){
   const s=p.sections[t.regions[0]];
   paint={bg:t.bg,fx:s?.fx||"",dynamic:s?.dynamic};
   solid.value=solidInk(t.bg)?t.bg:"#000000";hex.value=!t.mixed&&solidInk(t.bg)?t.bg.toUpperCase():"";
   motion.checked=!t.part&&!!paint.dynamic;
  }
  join.checked=t.dyes.includes(x)||t.layers.length===1&&t.dyes.length===1;text.checked=false;preview()
 }
 modal.querySelectorAll("[data-area-bg]").forEach(b=>b.onclick=()=>changeScope(b.dataset.areaBg));
 modal.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>choose({bg:b.dataset.color}));
 modal.querySelectorAll("[data-preset-bg]").forEach(b=>b.onclick=()=>{const a=paints[b.dataset.presetBg];choose({bg:a.gradient,fx:a.fx,dynamic:a.dynamic})});
 solid.oninput=()=>choose({bg:solid.value});
 hex.oninput=()=>{
  const v=hex.value.trim().replace(/^#/,"");
  if(!/^[\da-f]{6}$/i.test(v)){hex.setAttribute("aria-invalid","true");apply.disabled=true;return}
  choose({bg:"#"+v.toLowerCase()},true)
 };
 hex.onkeydown=e=>{if(e.key==="Enter")apply.click()};
 motion.onchange=join.onchange=text.onchange=()=>{dirty=true;preview()};
 modal.addEventListener("close",()=>{restore();modal.classList.remove("surface-modal","surf-left")},{once:true});
 apply.onclick=()=>{
  restore();modal.close();
  applySurface(t,{bg:paint.bg,fx:t.part?"":paint.fx,dynamic:!t.part&&!solidInk(paint.bg)&&motion.checked},join.checked,text.checked)
 };
 changeScope(scope)
}
