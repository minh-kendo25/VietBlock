// Build independent layers from the same projects as the section chooser, once per page.
let shelfMode="curated", sourcePick="",independent;
const cutNames={
 ...Object.fromEntries(edition14.map(([k,n,g,t])=>["ex"+k,t])),
 exorbit:"Quỹ đạo vệ tinh",exstylex:"Tủ đồ tương tác",exrail:"Bảng chuyến tàu",excare:"Lấy số khám",exjet:"Thẻ lên máy bay",exbun:"Tô bún tùy chọn",exstop:"Máy bán hàng",exparcel:"Tra cứu kiện hàng",
 exfolio:"Kẹp bìa dự án",exminh:"Danh thiếp lật",excore:"Đám mây hạt",expaper:"Đọc nhật báo",exdial:"Chọn màu radio",exopal:"Kính soi nhẫn",exmart:"Giỏ đi chợ",excine:"Ghế rạp phim",
 exdive:"Bể sứa biển sâu",exmode:"Lookbook ba ảnh",exlion:"Đầu lân gõ trống",excoach:"Sa bàn bóng đá",exloom:"Khung dệt hoa văn",exmoon:"Lịch pha trăng",
 atlas:"Bản đồ bay 3D",labportrait:"Chân dung hạt",labtype:"Ảnh ASCII",labscatter:"Tan hạt khi cuộn",labfold:"Ảnh xếp đàn",labsky:"Đêm cực quang",
 storypixel:"Xe pixel 16 lớp",storyposter:"Xấp áp phích",storybay:"Buồm trên vịnh",storylift:"Gọi thang máy",
 freshmetro:"Tuyến tàu",freshbep:"Đổi khẩu phần",freshfilm:"Buồng tối",freshset:"Cú giao bóng",freshchu:"Gõ thử chữ",
 edratio:"Vòng tỷ trọng",edroast:"Ba gu cà phê",edplan:"Ảnh và mặt bằng",edpin:"Ghim sản phẩm",edbreath:"Nhịp thở",edsignal:"Sóng âm",edrsvp:"Báo số khách",eddesk:"Bàn trống",edqueue:"Hàng đợi",edart:"Chồng tranh",edpress:"In đảo chữ",edmark:"Con dấu rang",edhours:"Bảng giờ",edleaf:"Cành khô",
 origrooms:"Đặt đêm nghỉ",origtrip:"Tính tiền nhóm",origtrail:"Đường cao độ",origprint:"Bộ ba bản in",origsole:"Cấu trúc đế",origpost:"Dấu bưu điện",origwaves:"Ba lớp sóng",origsky:"Đàn chim",origdrift:"Vạch đua",
 phone:"Cấu hình máy",tickets:"Ghế nhà hát",report:"Biểu đồ doanh thu",work:"Mục lục hồ sơ"
};
const trims=[
 [0,'rails','Thanh ray','Mục lục','nav','#222328','#fff8eb',174,54],
 [0,'lens','Kính quang học','Tìm nhanh','search','#c4eeff','#102c43',186,56],
 [0,'tone','Phòng thu','Thông báo','notify','#212224','#c3ff9d',183,48],
 [0,'file','Tab bìa hồ sơ','Dự án ↘','#body','#ff713e','#212121',164,62],
 [0,'orbit','Vòng địa cầu','Hà Nội','clock','#d1f04c','#111820',224,54],
 [0,'corner','Nhãn dán','Lưu trang','save','#ffd1ea','#511036',172,54],
 [0,'press','Phím cơ','Menu','nav','#efede2','#191909',123,58],
 [0,'railpass','Vé vào cửa','Giữ chỗ ↗','mailto:hello@example.com','#176047','#fff6b5',188,61],
 [1,'tear','Cuống vé','Lấy vé ↗','mailto:hello@example.com','#f6cc59','#30210d',205,76],
 [1,'swing','Con dấu xoay','Đọc tiếp','#footer','#e04428','#fff7d7',124,124],
 [1,'punch','Biên lai','In tài liệu','print','#f5efe4','#33182c',202,72],
 [1,'tabs','Nếp gấp','Nội dung','nav','#3544bc','#ffffff',188,60],
 [2,'stamp','Tem thư','Gửi thư ↗','mailto:hello@example.com','#b62314','#fff4d3',170,76],
 [2,'stampcard','Dấu hộ chiếu','Danh thiếp','vcard','#fdeccf','#992d1a',196,70],
 [2,'rocket','Về đầu trang','Lên đầu','#header','#24183e','#84ffd3',164,61],
 [2,'port','Cổng kết nối','Chia sẻ','share','#d2f6fc','#143562',184,57],
 [2,'mail','Phong bì','Nhận bản tin','newsletter','#123649','#ffefbe',212,60],
 [2,'call','Máy bàn','Gọi ngay','tel:+842800000000','#fff6e1','#123433',186,62],
 [2,'copy','Thẻ địa chỉ','Chép email','copy','#e5dbff','#482baa',200,60],
 [2,'star','Dấu hoa thị','Ghi nhớ','save','#ffdd62','#24201b',185,54]
];
function initCuts(){
 if(independent)return independent;
 const all=[];
 function register(a){materials.push(a);all.push(a)}
 for(const [area,skin,name,text,target,bg,fg,w,h] of trims){
  const action=/^(#|tel:|mailto:)/.test(target)?null:target;
  register({studioKind:"trim",name,area,skin,w,h,size:16,weight:600,text,type:'button',bg,fg,action,href:action?['copy','vcard','newsletter'].includes(action)?'mailto:hello@example.com':'':target,tags:norm([name,text,"nút button",action,["menu header tìm kiếm","body nội dung","footer chân trang"][area]].join(' ')),press:"bounce"})
 }
 for(const {key,name,sections} of edgeIndex()){
  const q=sections[0][0].project;
  const seen=new Map();
  for(const src of q.items){
    if(src.backdrop||src.lock)continue;
    const panel=src.panel;
    if(panel&&!cutNames[panel])continue;
    if(!panel&&(!["image","button","text","title","input","icon","model","control"].includes(src.type)||src.type==="text"&&!src.text))continue;
    const sig=panel||[src.type,src.text.replace(/\s+/g," ").trim(),src.action,src.sculpt,src.src].join('/');
    if(seen.has(sig)){
      const match=seen.get(sig);
      if(src.mobileOnly&&match.srcLayer.desktopOnly)match.mobileLayer=src;
      continue
    }
    const part=panel?cutNames[panel]:(src.text||src.name).replace(/\s+/g," ").slice(0,42);
    const a={studioKind:"source",name:part,area:src.zone,key,siteName:name,srcLayer:src,project:q,panel,type:src.type,w:src.box.w,h:src.box.h,size:src.box.size,
      tags:norm([part,key,name,...names19[key]||[],panel,src.text,src.action,types[src.type],panel?panelNotes(panel):"",panel?labDescriptions[panel]:"",panel==="atlas"?"map môi trường 3d địa hình":""].join(" "))};
    register(a);seen.set(sig,a);
    if(panel==="labportrait")register({...a,name:cutNames.labscatter,panel:"labscatter",tags:"tan hat khi cuon dither explosion scroll particles diem anh",srcLayer:{...src,panel:"labscatter"}})
  }
 }
 return independent=all
}
function studioThumb(a){
 if(a.studioKind==="trim"){
  return '<div class="thumb trim8"><div class="swatch8" data-skin="'+a.skin+'" style="width:'+a.w+'px;height:'+a.h+'px;scale:'+Math.min(.62,110/a.w,65/a.h)+'"><div class="face" style="color:'+a.fg+';background:'+a.bg+';font:600 16px VB">'+esc(a.text)+'</div></div></div>'
 }
 const x=a.srcLayer;
 if(a.panel||x.type==="image"||x.type==="model"){
  const src=a.panel?lang16==="vi"&&DATA.tiny[a.panel]||cover21(a.key):x.type==="model"?DATA.renders[x.sculpt]||DATA.poster:a.project.files[x.src];
  return '<div class="thumb pic8"><img alt="" loading="lazy" draggable="false" src="'+src+'"></div>';
 }
 const bg=x.bg||a.project.items.find(v=>v.backdrop&&v.band===x.band)?.bg||a.project.sections[x.zone].bg;
 return '<div class="thumb piece8" style="background:'+bg+';color:'+x.fg+';font:'+x.weight+' '+(x.type==='title'?17:12)+'px '+x.font+'">'+esc((label21(x)||x.name).slice(0,34))+'</div>'
}
function materialMenu(base){
 const tags=["Khám phá","Khối","Từ mẫu","Cơ bản"],modes=["curated","kits","sources","basic"];
 const grid=rows=>'<div class="grid cuts8">'+rows.map(tile).join("")+'</div>';
 const menu='<div class="pick8">'+modes.map((m,i)=>'<button data-select8="'+m+'" aria-pressed="'+(shelfMode===m)+'">'+tags[i]+'</button>').join("")+'</div>';
 let html=menu,term=norm(query.trim());
 if(!term&&shelfMode==="kits")return html+browse22(false);
 if(!term&&shelfMode==="basic")return html+finder()+base;
 const all=initCuts();
 if(term){
  const custom=partsSearch22(term);if(custom.length&&filter==="all"&&pool!=="stock"&&!topic)html+=heading("Khối tương tác",custom.length)+shelfGrid22(custom);
  const rows=all.filter(a=>pool!=="stock"&&!topic&&(filter==="all"||filter===a.type)&&term.split(/\s+/).every(w=>a.tags.includes(w)||norm(text21(a.name)||"").includes(w)||norm(tr16(types[a.type])||"").includes(w)));
  if(rows.length){html+=heading("Trong Studio",rows.length)+grid(rows.slice(0,limit));base=base.replace(/<p class="note">Thử từ ngắn hơn[^<]+<\/p>/,"")}
  return html+finder()+base+(rows.length>limit?'<button class="list" data-do="more">Thêm kết quả</button>':'')
 }
  const sourceMenu='<select id="source8" aria-label="Chọn website nguồn">'+options(Object.fromEntries([["","Mọi mẫu · Tương tác"],...displayOrder().map(([k,n])=>[k,n])]),sourcePick)+'</select>';
 const panels=all.filter(x=>x.panel);
 const scroll=rows=>heading("Tách từng lớp",rows.length)+grid(rows.slice(0,limit))+(rows.length>limit?'<button class="list" data-do="more">Xem thêm ↓</button>':"");
 if(shelfMode==="sources"){
  const rows=sourcePick?all.filter(x=>x.key===sourcePick).sort((a,b)=>Number(!!b.panel)-Number(!!a.panel)):panels;
  html+=sourceMenu;
  if(sourcePick){
   html+='<button class="pick-source8" data-shelf8="'+sourcePick+'"><img alt="" src="'+cover21(sourcePick)+'"><span>Chọn cả phần ↗</span></button>';
   for(let i of [zone,...[0,1,2].filter(n=>n!==zone)]){
    const arr=rows.filter(x=>x.area===i);
    if(arr.length)html+=heading(zones[i],arr.length)+grid(arr)
   }
  }else html+=scroll(rows);
  return html
 }
 if(shelfMode==="basic"||filter!=="all"||topic||pool==="stock")return html+finder()+base;
 const features=['exlamp','exdice','exseats','exprintx','expearl','excurve','exorbit','exstylex','exrail','excare','exjet','exbun','exstop','exparcel','exfolio','exminh','excore','expaper','exdial','exopal','exmart','excine','labportrait','atlas','storypixel','storybay','exdive','exmode','exlion','excoach','exloom','exmoon','labsky','labfold'];
 const top=features.map(k=>panels.find(x=>x.panel===k)).filter(Boolean);
 const trims=all.filter(x=>x.studioKind==="trim"&&x.area===zone);
 html+=browse22(true)+edgeLauncher(zone);
 if(zone!==1)html+=heading(zone?"Liên hệ & chia sẻ":"Điều hướng & thao tác",trims.length)+grid(trims);
 html+=heading("Cảnh tương tác",panels.length)+grid(top.slice(0,zone===1?12:4))+'<button class="more8" data-select8="sources">Xem '+panels.length+' cảnh và bảng tương tác →</button>';
 if(zone===1)html+=heading("Chi tiết in ấn",trims.length)+grid(trims);
 html+=heading("Tách từ website",sites.length)+sourceMenu;
 return html+finder()+base;
}
document.getElementById("assets").addEventListener("click",e=>{
 const b=e.target.closest("[data-select8],[data-shelf8]");if(!b)return;
 if(b.dataset.shelf8){edgeShelf(zone,b.dataset.shelf8);return}
 favoritesOnly22=false;shelfMode=b.dataset.select8;query="";filter=pool="all";topic=sourcePick="";limit=24;library()
});
document.getElementById("assets").addEventListener("change",e=>{
 if(e.target.id==="source8"){sourcePick=e.target.value;shelfMode="sources";limit=24;assets()}
});
function addStudioPiece(a,z,cx,cy){
 if(a.studioKind==="trim"){
  const {studioKind,area,...t}=a;
  return add(t,z,cx,cy)
 }
 const source=a.srcLayer;
 if(source.type==="model"&&p.items.filter(v=>v.type==="model").length>=3)return toast("Tối đa 3 vật thể 3D trên một trang.");
 if(p.items.length>=1499)return toast("Trang đã đầy. Tạo thêm trang trong dự án nhé.");
 const x=structuredClone(source);
 if(a.mobileLayer&&source.type==="title")x.text=a.mobileLayer.text;
 x.id=id();x.name=a.name;x.zone=z;x.over={};
 for(const k of ['full','band','desktopOnly','mobileOnly','lock','bundle','stretch','backdrop','frameStrip'])delete x[k];
 if(x.href.startsWith("#layer-"))x.href="#body";
 if(x.action==="links"||x.action==="side")x.text=x.text.replace(/#layer-[\da-f-]{36}/g,"#body");
 if(x.template21)x.original21=x.text;
 const files={};
 function attach(key,v){if(!v)return;const old=Object.keys(p.files).find(t=>p.files[t]===v);x[key]=old||id();if(!old)files[x[key]]=v}
 if(x.src)attach("src",a.project.files[x.src]);
 if(x.render)attach("render",a.project.files[x.render]);
 const bg=a.project.items.find(v=>v.backdrop&&v.band===source.band)?.bg||a.project.sections[source.zone].bg;
 if(a.panel){
  x.bg=x.bg||bg;
  const photo={edpin:"lo",edbreath:"sun",edplan:"grid",origsky:"lake",origtrail:"peak"}[a.panel];
  if(photo){x.stageImage=true;attach("src",DATA.pics[photo])}
 }else if(!x.bg&&["text","title","icon"].includes(x.type)&&luminance(x.fg)>.66&&p.sections[z].bg==="#ffffff")x.fg="#211e24";
 if(bookSize(p)+Object.values(files).reduce((s,v)=>s+v.length,0)>32*1024*1024)return toast("Dự án đã đầy. Hãy giảm dung lượng ảnh.");
 const l=layout(p,bp),r=l.width,h=l.heights[z];
 let resizeZone=a.panel&&!p.items.some(o=>o.zone===z)&&cy==null;
 const dims=widths.map((width,i)=>{
  let old=i?source.over[i]||source.box:source.box;
  if(i===2&&a.mobileLayer)old=a.mobileLayer.over[2];
  if(source.mobileOnly||old.w<=2||old.h<=2){
    const box=source.mobileOnly?source.over[2]:source.box;
    const k=Math.min(1,(width-24)/box.w);
    old={w:box.w*k,h:Math.max(36,box.h*k),size:Math.max(12,box.size*k)};
  }
  let w=Math.min(old.w,width),height=old.h;
  if(a.panel){
    const dim={edplan:[950,470,390,363],origsky:[1200,520,390,460],edpin:[960,600,390,511],labtype:[660,530,390,470],origtrail:[930,352,390,272],edbreath:[950,526,390,525]}[a.panel];
    if(dim){w=i===2?dim[2]:dim[0]*width/1200;height=i===2?dim[3]:dim[1]*width/1200}
  }
  const available=i===bp?h:p.sections[z].heights[i]||p.sections[z].heights[0];
  const k=resizeZone?1:Math.min(1,available/height);
  if(!a.panel)w*=k;
  return {w,h:Math.min(height*k,30000),size:old.size,available};
 });
 const main=dims[bp];
 let grow;
 if(cx==null&&cy==null)[cx,cy,grow]=autoSpot(l,z,main.w,main.h);
 for(let i=0;i<3;i++){
  const {w,h:height,size,available}=dims[i],ww=widths[i],hh=resizeZone?Math.max(available,height):available;
  const rect={x:clamp(cx*ww/r-w/2,0,ww-w),y:i===bp&&grow?cy-height/2:resizeZone?(hh-height)/2:clamp(cy*hh/h-height/2,0,hh-height),w,h:height,size};
  if(i)x.over[i]=rect;else x.box=rect
 }
 commit(()=>{
  if(grow)p.sections[z].heights[bp]=grow;
  if(resizeZone)p.sections[z].heights=dims.map(d=>Math.max(d.available,d.h));
  Object.assign(p.files,files);if(x.poster)p.poster=a.project.poster;
  bindBand(x);if(!x.band){p.sections[z].smart=true;x.autoBox={1:bp!==1,2:bp!==2}}if(!a.panel&&syncStyles)useTokens(x);fitNewInk(x);p.items.push(x);sel=[x.id]
 });
 arriveAt(x)
}
