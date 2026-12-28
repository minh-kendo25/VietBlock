const vbAtlasStations = [
  {name:"Hồ thượng",code:"A01",point:[319,261],coord:"21°36′ N   104°12′ E",values:["78%","1,2 m","26 °C"]},
  {name:"Rừng đệm",code:"B02",point:[743,347],coord:"21°28′ N   104°24′ E",values:["91%","0,6 m","23 °C"]},
  {name:"Cửa sông",code:"C03",point:[1086,536],coord:"21°15′ N   104°40′ E",values:["47%","2,8 m","30 °C"]}
];
const vbAtlasRiver = "M-50 127 C 66 109 29 233 132 210 S 220 164 230 210 S 219 311 285 277 S 366 277 392 302 S 470 307 479 254 S 538 225 551 275 S 514 389 565 422 S 645 448 664 386 S 732 323 790 367 S 802 484 868 464 S 904 402 968 409 S 999 514 1086 536 S 1116 628 1185 667 S 1268 569 1336 599 S 1357 738 1472 753";
function atlasMarkup(src,layer){
  const stations=stationData(layer).map(a=>({...a,name:esc(a.name),coord:esc(a.coord)}));
  const relief=typeof src==="string"&&/^data:image\/(?:webp|png|jpeg);base64,/.test(src)?esc(src):"";
  const topography=[
    ["NÚI MÂY",673,201,31],["TẢ NGẠN",977,208,-19],
    ["KHE GIÓ",718,677,-41],["PHÙ SA",1014,677,12],
    ["QUẦN SƠN",1200,372,11],["ĐÔNG LĨNH",1134,67,-18]
  ];
  const summits=[[650,121,988],[1132,251,1729],[615,544,1250],[1064,768,610]];
  const label=["Vạn Hạ","Làng Núi","Tân Lâm","Bản Mới","Phố Đá","Long Vân"];
  const graph='<svg viewBox="0 0 1400 800" preserveAspectRatio="none" aria-hidden="true">'
    +Array.from({length:7},(_,i)=>'<path stroke="#182e2740" stroke-width="1" d="M'+(166+i*210)+' 0v800M0 '+(44+i*140)+'h1400" />').join("")
    +'<path class="va-current" stroke="#fff" stroke-width="1.5" stroke-dasharray="14 20" opacity=".78" fill="none" d="'+vbAtlasRiver+'"/>'
    +'</svg>';
  const pos=(x,y)=>'--pl:'+x/14+'%;--pt:'+y/8+'%;';
  const pin=(s,i)=>'<button type="button" class="va-pin" style="'+pos(...s.point)+'" data-pick="r'+i+'" aria-pressed="'+(i===0)+'" title="Mở cảnh 3D" aria-label="Trạm '+s.code+' '+s.name+' · Mở cảnh 3D"><i></i><span>'+s.code+'　'+s.name+'</span></button>';
  const tools=[["in","Phóng to","M4 12h16M12 4v16"],["out","Thu nhỏ","M4 12h16"],["home","Đặt lại góc nhìn","M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6M9 12h6M12 9v6"]];
  return '<div class="vbAtlas" role="region" aria-label="Bản đồ tương tác lưu vực Vân Hà">'+
   '<div class="va-field" tabindex="-1" aria-label="Dùng dấu cộng và trừ để thu phóng, phím mũi tên để di chuyển.">'+
   '<div class="va-map"><img draggable="false" src="'+relief+'" alt="Địa hình mô phỏng từ hồ thượng đến cửa sông Vân Hà.">'+graph+
   topography.map(([s,x,y,r])=>'<span class="va-range" aria-hidden="true" style="'+pos(x,y)+'rotate:'+r+'deg">'+s+'</span>').join("")+
   summits.map(([x,y,v])=>'<span class="va-peak" aria-hidden="true" style="'+pos(x,y)+'">▲ '+v+' m</span>').join("")+
   [[165,210],[429,255],[570,300],[703,313],[869,354],[1104,423]].map(([x,y],i)=>'<b class="va-town" aria-hidden="true" style="'+pos(x,y-25)+'">'+label[i]+'</b>').join("")+
   '<em aria-hidden="true" class="va-river">Sông Vân Hà</em>'+stations.map(pin).join("")+'</div></div>'+
   '<div class="va-scene" hidden></div><div class="va-guide" hidden><button type="button" data-view="leave">←　Bản đồ</button><span>3D　/　Kéo để xoay</span><button type="button" data-view="pause"></button></div>'+
   '<header class="va-title"><span class="va-id">ATLAS　/　03 TRẠM</span><h1>Lưu vực Vân Hà</h1></header>'+
   '<div class="va-rose" aria-hidden="true"><b>N</b><svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="22" stroke="currentColor"/><path d="M30 0L40 47L30 40L20 47Z" fill="currentColor"/><path d="M30 1V40L20 47Z" fill="#fff8db"/><path d="M0 30h14M46 30h14M30 46v14" stroke="currentColor"/></svg></div>'+
   '<div class="va-tools">'+tools.map(([v,t,path])=>'<button type="button" data-view="'+v+'" title="'+t+'" aria-label="'+t+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="'+path+'"/></svg></button>').join("")+'</div>'+
   '<div class="va-sheet">'+
   '<div class="va-line"><span class="va-id">ĐIỂM ĐO　/　A01</span><span class="va-counter"><button aria-label="Trạm trước" type="button" data-view="prev">←</button><button type="button" aria-label="Trạm tiếp theo" data-view="next">→</button></span></div>'+
   '<div class="va-line va-read" aria-live="polite" aria-atomic="true"><div><strong>'+stations[0].name+'</strong><small>'+stations[0].coord+'</small></div><output>'+stations[0].values[0]+'</output></div>'+
   '<div class="va-metrics">'+["Tán cây","Mực nước","Nhiệt độ"].map((m,i)=>'<button type="button" data-pick="metric'+i+'" aria-pressed="'+(i===0)+'">'+m+'</button>').join("")+'</div>'+
   '<div class="va-line va-download"><span>Dữ liệu minh họa</span><button type="button" data-pick="csv">Tải CSV ↓</button></div>'+
   '</div><div class="va-scale" aria-hidden="true"><span>5 km</span></div></div>';
}
function startAtlas(f,root,layer){
  const stations=stationData(layer);
  const a=f.querySelector(".vbAtlas");
  if(!a)return;
  const map=a.querySelector(".va-map"),field=a.querySelector(".va-field"),pins=[...a.querySelectorAll(".va-pin")];
  const metrics=[...a.querySelectorAll(".va-metrics button")];
  let station=0,metric=0,zoom=1,dx=0,dy=0,drag=null;
  let valley=null, saved, paused=false;
  const scene=a.querySelector(".va-scene"),guide=a.querySelector(".va-guide");
  const pause=guide.querySelector('[data-view=pause]');
  function showPause(playing){
    const label=playing?"Tạm dừng hiệu ứng":"Phát hiệu ứng";
    pause.setAttribute("aria-label",label);pause.title=label;
    pause.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="'+(playing?"M4 3h4v14H4ZM12 3h4v14h-4Z":"M5 2v16l12-8Z")+'"/></svg>'
  }
  function enter(){
    const quiet=root.classList.contains("still")||matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first=!valley;
    if(first)saved={zoom,station,dx,dy};
    else valley.dispose();
    scene.hidden=guide.hidden=false;
    a.classList.add("va-flying");field.inert=true;
    zoom=4;center();
    valley=enterValley(scene,station,quiet);
    pause.hidden=!valley.canPause;
    if(paused&&valley.canPause)valley.toggle();
    showPause(!paused);
    if(first)valley.canvas.focus({preventScroll:true});
    a.querySelector('[data-view="in"]').removeAttribute('aria-disabled');
    a.querySelector('[data-view="out"]').removeAttribute('aria-disabled');
  }
  function leave(){
    if(!valley)return;
    valley.dispose();valley=null;
    scene.hidden=guide.hidden=true;
    a.classList.remove("va-flying");field.inert=false;
    ({dx,dy,zoom}=saved);
    if(station===saved.station)view();else center();
    pins[station].focus({preventScroll:true});
  }
  field.tabIndex=0;
  function view(){
    const low=1-zoom;
    dx=Math.max(low,Math.min(0,dx));dy=Math.max(low,Math.min(0,dy));
    map.style.setProperty("--va-zoom",zoom);map.style.setProperty("--va-inverse",1/zoom);
    map.style.transform="translate("+dx*100+"%,"+dy*100+"%) scale("+zoom+")";
    a.classList.toggle("va-detail",zoom>1);
    a.querySelector(".va-scale span").textContent=(5/zoom).toLocaleString("vi-VN",{maximumFractionDigits:1})+" km";
    a.querySelector('[data-view="out"]').setAttribute("aria-disabled",zoom===1);
    a.querySelector('[data-view="in"]').setAttribute("aria-disabled",zoom===4);
  }
  function center(){
    const point=pins[station];
    dx=.5-point.offsetLeft/Math.max(1,map.offsetWidth)*zoom;
    dy=.45-point.offsetTop/Math.max(1,map.offsetHeight)*zoom;view();
  }
  function change(key){
    if(key==="leave")return leave();
    if(key==="pause"&&valley){paused=!valley.toggle();showPause(!paused);return}
    if(valley&&["home","in","out"].includes(key))return valley.key(key);
    const go=/^r[0-2]$/.test(key)||valley&&["next","prev"].includes(key);
    if(key==="in"||key==="out"){
      zoom=Math.max(1,Math.min(4,zoom*(key==="in"?Math.SQRT2:1/Math.SQRT2)));
      if(zoom<1.01)zoom=1;if(zoom>3.99)zoom=4;
      center();return;
    }
    if(key==="home"){zoom=1;center();return}
    if(key==="csv"){
      const link=document.createElement("a");
      link.download="luu-vuc.csv";
      link.href="data:text/csv;charset=utf-8,"+encodeURIComponent("\ufeffKhu vực,Che phủ (%),Mực nước (m),Nhiệt độ (C)\n"+(layer?.rows9||dataRows("atlas")).map(([name,,...values])=>'"'+name.replace(/^[=+\-@]/,"'$&").replaceAll('"','""')+'",'+values.join(",")).join("\n"));
      link.click();return;
    }
    if(key.startsWith("metric"))metric=+key.slice(6);
    else {
      station=key==="next"?(station+1)%3:key==="prev"?(station+2)%3:+key.slice(-1);
      center();
    }
    const item=stations[station];
    pins.forEach((b,i)=>b.setAttribute("aria-pressed",i===station));
    metrics.forEach((b,i)=>b.setAttribute("aria-pressed",i===metric));
    a.querySelector(".va-sheet .va-id").textContent="ĐIỂM ĐO　/　"+item.code;
    a.querySelector(".va-read strong").textContent=item.name;
    a.querySelector(".va-read small").textContent=item.coord;
    a.querySelector("output").textContent=item.values[metric];
    if(go)enter();
  }
  a.onclick=e=>{const b=e.target.closest("button");if(b)change(b.dataset.pick||b.dataset.view)};
  a.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const key={"+":"in","=":"in","-":"out","Home":"home"}[e.key];
    if(key){e.preventDefault();change(key);return}
    if(valley){
      if(e.key==="Escape"){e.preventDefault();e.stopPropagation();leave()}
      else if(e.key.startsWith("Arrow")){e.preventDefault();valley.key(e.key)}
      return
    }
    if(e.target!==field||!e.key.startsWith("Arrow"))return;
    e.preventDefault();
    if(zoom===1)change(["ArrowLeft","ArrowUp"].includes(e.key)?"prev":"next");
    else{dx+=({ArrowLeft:.12,ArrowRight:-.12}[e.key]||0);dy+=({ArrowUp:.12,ArrowDown:-.12}[e.key]||0);view()}
  };
  field.onpointerdown=e=>{
    if(zoom===1||!e.isPrimary||e.button!==0||e.target.closest("button"))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,box:field.getBoundingClientRect()};
    field.setPointerCapture(e.pointerId);a.classList.add("va-drag");
  };
  field.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    dx=drag.dx+(e.clientX-drag.x)/drag.box.width;dy=drag.dy+(e.clientY-drag.y)/drag.box.height;view();
  };
  field.onlostpointercapture=()=>{drag=null;a.classList.remove("va-drag")};
  field.onfocusin=e=>{const b=e.target.closest(".va-pin");if(b&&zoom!==1&&!b.matches(":active")&&b.matches(":focus-visible"))change("focus"+pins.indexOf(b))};
  view();
  return ()=>{valley?.dispose();a.onclick=a.onkeydown=field.onpointerdown=field.onpointermove=field.onlostpointercapture=field.onfocusin=null};
}
