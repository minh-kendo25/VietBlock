function newHeader({i,q,brand,ink,paper,accent,hit,put,head,button,shape,mid,right,nav1,nav2,cta,contact}){
 const height=[108,132,143,102,132,90,106,94,122,128,167,121,80,66][i],h=[84,105,118,82,112,78,82,75,94,118,129,108,74,65][i];
 const inverse=[3,8].includes(i),fg=inverse?paper:ink,bg=inverse?ink:paper;
 q.sections[0]={bg,heights:[height,height*.64,h]};
 const links=[],hidden=[0,0,1,1,14],desktop={desktopOnly:true},mobile={mobileOnly:true};
 const text=(t,x,y,w,s,o)=>put(t,[x,y,w,44,s],hidden,{fg,...desktop,weight:600,...o});
 const logo=(x,y,w,s,o)=>head(brand,[x,y,w,52,s],hidden,{...desktop,fg,href:"#header",...o});
 const nav=(x,y,w,opts={})=>[nav1,nav2].forEach((t,k)=>links.push([text(t,x+k*w,y,w,15,{...mid,hover:"lift",...opts}),k]));
 const search=(x,y,w)=>put("Tìm trong trang…",[x,y,w,46,15],hidden,{...desktop,action:"search",type:"input",radius:12,bg,fg,border:fg,name:"Tìm trong trang"});
 const btn=(x,y,w,opts={})=>button(cta+"  ↗",[x,y,w,49,15],hidden,contact,fg,bg,{...desktop,...opts});
 const line=(y)=>shape(fg,[55,y,1090,1],hidden,{...desktop,opacity:39});
 const bar=(txt,color=ink,tone=paper)=>put(txt,[0,0,1200,39,13],[0,0,390,32,11],{full:true,bg:color,fg:tone,weight:600,...mid});
 const action=(txt,x,y,w,act)=>text(txt,x,y,w,15,{...mid,action:act,name:txt});
 if(i===0){
  shape("#242b3b",[37,17,1126,76],hidden,{radius:50,...desktop});
  logo(78,29,180,29);nav(268,33,141);search(669,31,244);btn(940,30,201,{bg:accent,fg:hit})
 }else if(i===1){
  bar("Rang thứ Ba & thứ Sáu    •    Gửi đơn trước 10 giờ");
  logo(55,57,285,31);nav(394,63,169);action("Tìm kiếm",820,63,130,"search");btn(972,61,171);line(130)
 }else if(i===2){
  logo(53,17,442,33);text("TP.HCM    /    VN",663,24,210,13,right);btn(973,20,172);
  line(83);nav(51,90,174,{align:"left"});text("DANH MỤC   01 — 03",819,90,326,13,right);line(142)
 }else if(i===3){
  text("●   LIVE",52,28,132,16,{fg:accent});logo(198,24,218,28);
  nav(451,29,132);action("Chia sẻ ↗",776,29,145,"share");btn(972,26,172,{bg:accent,fg:hit})
 }else if(i===4){
  action("☰   Danh mục",41,13,165,"nav");logo(395,11,410,33,mid);btn(987,13,154);
  line(75);nav(357,80,160);action("Tìm sản phẩm",682,80,162,"search")
 }else if(i===13){
  logo(30,8,292,25);nav(585,13,153);btn(955,9,214,{bg:ink,fg:paper,radius:3})
 }else if(i===12){
  logo(37,13,262,28);search(344,17,314);nav(668,17,133);btn(961,14,199,{bg:accent,fg:hit})
 }else if(i===5){
  logo(54,18,227,28,{font:"monospace"});nav(283,22,124);search(618,22,285);
  btn(983,20,162,{bg:accent,fg:hit});line(89)
 }else if(i===6){
  button("M",[53,27,51,51,23],hidden,"#header",ink,paper,desktop);logo(122,25,198,24);
  text("●   Nhận dự án",343,28,193,14);nav(619,28,142);btn(967,26,178)
 }else if(i===7){
  logo(54,20,242,28);shape("#c3dfbd",[388,19,396,57],hidden,{...desktop,radius:40});
  nav(397,26,189);btn(969,23,175)
 }else if(i===8){
  logo(57,36,279,34);nav(393,38,160);btn(970,36,175);
  shape("#f6be3e",[0,114,1200,8],[0,88,390,6],{full:true})
 }else if(i===9){
  text("16   ·   10   ·   2027",53,35,269,16);logo(385,29,430,36,mid);
  btn(962,32,179,{bg:accent,fg:hit});nav(444,84,157)
 }else if(i===10){
  bar("THƯ CHỦ NHẬT      /      SỐ 24",ink,paper);
  action("☰   Mục lục",47,52,155,"nav");logo(346,47,507,44,mid);btn(974,51,169,{action:"newsletter"});
  line(111);nav(352,115,158);action("Tìm bài",687,115,158,"search");line(165)
 }else{
  bar("QUẬN 3     /     MỞ CỬA MỖI NGÀY     07:00 – 22:00");
  logo(51,52,204,29);nav(301,56,141);action("Sài Gòn",633,56,275,"clock");btn(974,54,167)
 }
 const [brandLayer,ctaLayer]=[q.items.find(x=>x.type==="title"),q.items.find(x=>x.text===cta+"  ↗")];
 const top=[1,10,11].includes(i)?34:0;let y=[2,9].includes(i)?10:top+(h-top-46)/2;
 if([2,9].includes(i)){
    links.forEach(([x,j])=>{x.desktopOnly=false;x.over[2]={x:20+j*177,y:66,w:172,h:44,size:14};x.align="center"});
    shape(fg,hidden,[20,62,350,1],{...mobile,opacity:25});
 }
 if(i===4)put("Tìm sản phẩm…",hidden,[20,61,350,44,15],{...mobile,action:"search",type:"input",radius:22,bg,fg,border:fg,name:"Tìm sản phẩm"});
 if(i===4)y=8;
 brandLayer.desktopOnly=false;brandLayer.over[2]={x:16,y,w:174,h:46,size:i===2?17:20};
 button("☰",[0,0,1,1,22],[192,y,44,46,22],"","",fg,{...mobile,name:"Mở menu",action:"nav"});
 ctaLayer.desktopOnly=false;ctaLayer.over[2]={x:240,y,w:135,h:46,size:14};
 return links;
}

function newFooter({i,q,brand,genre,ink,paper,accent,hit,put,head,shape,label,button,mid,right,mail,contact,nav1,nav2,cta,first,second}){
 const bg=i===9?paper:ink,fg=i===9?ink:paper;
 const h=[356,328,330,290,389,294,422,317,290,375,390,335,320,320][i],m=[504,478,486,384,539,431,497,475,394,409,493,483,400,400][i];
 q.sections[2]={bg,heights:[h,h*.64,m]};
 const link=(s,D,M,href,o)=>put(s,D,M,{fg,href,hover:"lift",...o});
 const action=(s,D,M,act,o={})=>button(s,D,M,contact,fg,bg,{action:act,name:s,...o});
 const title=(s,D,M,o)=>head(s,D,M,{fg,...o});
 const info=(s,D,M,o)=>put(s,D,M,{fg,...o});
 const rule=(y,v)=>shape(fg,[54,y,1090,1],[21,v,348,1],{opacity:34});
 const column=(x,y,mx,my,list)=>list.forEach(([s,href],k)=>link(s,[x,y+k*45,233,42,15],[mx,my+k*44,165,41,14],href));
 const a=[nav1,first],b=[nav2,second],t=["Lên đầu ↑","#header"],c=["Liên hệ ↗",contact];
 if(i===0||i===10){
  title(i===0?"Tin từ Mica":"Thư sáng Chủ nhật",[55,40,720,73,40],[21,29,349,73,27]);
  info(i===0?"Nhận ghi chú phiên bản mỗi tháng qua email.":"Một bài đọc dài và ba gợi ý sách mỗi tuần.",[57,126,616,55,17],[21,111,343,64,15]);
  action("Đăng ký qua email  ↗",[851,80,290,60,16],[21,185,255,51,15],"newsletter");
  rule(211,260);
  link(brand,[55,230,272,65,22],[21,276,346,55,20],"#header",{weight:800});
  column(576,225,21,337,[a,b]);column(899,225,206,337,[c,t])
 }else if(i===1||i===7||i===11){
  title(brand,[56,47,335,65,32],[20,21,343,57,26]);
  info(["18 Trần Phú, Đà Lạt","12 Lê Lợi, Huế","26 Tú Xương, Quận 3"][[1,7,11].indexOf(i)],[57,121,329,48,16],[21,79,342,46,16]);
  const hours=i===1?["Thứ Hai – Thứ Sáu","07:00 – 18:00","Cuối tuần","08:00 – 20:00"]:i===7?["Thứ Hai – Thứ Sáu","06:30 – 19:00","Thứ Bảy","09:00 – 11:00"]:["Mọi ngày","07:00 – 22:00","Quầy hỗ trợ","08:00 – 18:00"];
  hours.forEach((s,j)=>info(s,[445+(j%2)*192,57+Math.floor(j/2)*57,185,43,15],[21+(j%2)*187,137+Math.floor(j/2)*48,162,43,14],j%2?right:{}));
  action(i===1?"Chỉ đường ↗":i===7?"Lưu liên hệ":"Chia sẻ ↗",[923,69,215,52,15],[21,254,191,49,14],i===1?undefined:i===7?"vcard":"share",i===1?{href:"https://www.google.com/maps/search/?api=1&query=18+Tran+Phu+Da+Lat"}:{});
  rule(213,329);link(mail,[58,231,474,58,16],[21,348,345,51,15],contact);
  link("Về đầu trang ↑",[891,231,248,58,15],[21,402,340,45,14],"#header",right);
 }else if(i===2||i===5||i===8||i>=12){
  title(brand,[56,40,381,65,32],[21,21,345,54,25]);
  link(mail,[56,114,367,44,16],[21,79,344,41,15],contact);
  column(531,47,21,143,[a,b]);column(871,47,208,143,[c,t]);
  rule(173,244);
  info(i>=12?genre:["VĂN PHÒNG    /    TP.HCM","v1.4    /    MIT","LỚP CHỮ    /    08"][[2,5,8].indexOf(i)],[55,198,488,53,14],[21,258,340,41,13],{font:"monospace"});
  action(i===2?"Tải danh thiếp ↓":i===5?"Chép email":"In đề cương ↓",[908,199,233,49,15],[21,310,250,50,14],i===2?"vcard":i===5?"copy":"print");
 }else if(i===6||i===9){
  title(i===6?"Mình cùng làm nhé?":"Hẹn bạn ở vườn.",[55,57,1090,105,69],[21,41,348,106,34],{...mid,reveal:"rise"});
  link(mail,[298,177,605,55,24],[21,154,348,48,18],contact,mid);
  action(i===6?"Lưu danh thiếp ↓":"Báo số khách ↗",[477,258,246,54,16],[74,226,242,52,15],i===6?"vcard":undefined);
  link("↑    Về đầu",[497,h-61,206,44,14],[95,m-68,200,46,14],"#header",mid)
 }else if(i===3){
  shape(accent,[54,45,1091,201],[20,27,350,325],{radius:16});
  for(let j=0;j<10;j++)shape(hit,[772,54+j*19,2,10],[38+j*33,191,17,2],{opacity:53});
  head("TẦN SỐ    /    08",[93,72,631,73,45],[38,51,312,57,27],{fg:hit});
  link("17.04    /    18:30    ·    Lịch diễn ↗",[94,155,596,56,18],[38,114,306,52,15],first,{fg:hit});
  action("Chia sẻ sự kiện",[833,106,253,62,16],[58,235,268,61,16],"share",{fg:accent,bg:hit})
 }else{
  title("Lò Nhỏ",[58,44,393,81,42],[21,32,340,64,32]);
  info("Đất nung thủ công tại Bát Tràng.",[59,127,369,77,16],[21,111,344,59,15]);
  column(501,57,21,189,[a,b,["Đặt gốm ↗",contact]]);column(859,57,205,189,[["Trang chủ","#header"],["Hỏi xưởng",contact],t]);
  rule(249,347);
  link(mail,[59,274,431,49,16],[21,369,341,45,15],contact);
  action("Chép email",[890,272,251,50,16],[21,436,240,54,15],"copy")
 }
}

// A section is always derived from the source project, including its responsive boxes.
let shelfIndex, shelfStyles, stopEdges;
function edgeIndex(){
 if(shelfIndex?.length===sites.length)return shelfIndex;
 const labels={
 orbit:["Phòng điều khiển","Trạm vệ tinh"],stylex:["Bộ sưu tập","Xưởng thời trang"],rail:["Bảng giờ tàu","Dịch vụ ga"],care:["Phòng khám","Tiếp đón"],jet:["Chọn chuyến bay","Quầy vé"],bun:["Đặt món","Bếp bún"],stop:["Tiện lợi","Cửa hàng 24h"],parcel:["Mã vận đơn","Chuyển phát"],
 folio:["Văn phòng thiết kế","Nếp Studio"],minh:["Liên hệ cá nhân","Hồ sơ Lê Duy"],core:["Tài liệu kỹ thuật","Lõi"],paper:["Tòa soạn báo","Nhật Trình"],dial:["Cửa hàng radio","Sóng 68"],opal:["Hiệu trang sức","Giọt"],mart:["Sạp thực phẩm","Sạp Năm"],cine:["Liên hệ rạp","Rạp Khuya"],
   drift:["Menu sản phẩm","Chữ ký thương hiệu"],an:["Đặt phòng","Địa chỉ ven hồ"],
   mono:["Studio thiết kế","Dải màu thương hiệu"],tide:["Điều hướng hành trình","Chân sóng"],
   peak:["Đăng ký giải","Thước cự ly"],metro:["Lịch tàu","Thông tin tuyến"],
   bep:["Mục lục món ăn","Sổ tay bếp"],film:["Buồng tối","Chữ ký nhiếp ảnh"],
   set:["Điểm trực tiếp","Thông tin trận"],chu:["Bảng chữ","Xưởng chữ"],
   bay:["Hải trình trên vịnh","Trở về bến"],pixel:["Xưởng xe pixel","Sơn lại xe"],
   lift:["Hồ sơ thang máy","Gọi thang"],poster:["Kho áp phích","Chữ ký nhà in"],
   iris:["Nghệ sĩ · lịch xem","Địa chỉ studio"],fold:["Album ảnh","Nhật ký ảnh"],
   dive:['Đài lặn','Bể trưng bày'],mode:['Số thời trang','Hẹn tại xưởng'],lion:['Chương trình hội','Liên hệ đoàn lân'],coach:['Giáo án đội bóng','Câu lạc bộ'],loom:['Nhãn xưởng dệt','Hòm thư Sợi'],moon:['Đêm trong tháng','Ghi chú lịch'],nord:["Đài quan sát","Giờ địa phương"]
 };
 return shelfIndex=sites.map(([key,name,genre,topic,tags,,style],i)=>{
   const project=makeSite(key), parts=bands(project);
   const pair=edgeTitles[collection.findIndex(r=>r[0]===key)]||labels[key]||[topic,genre];
   const sections=[[pair[0]],parts.map(x=>x.name),[pair[1]]].map((titles,z)=>titles.map((title,j)=>{
     const anchor=z===1?parts[j]:null;
     const group=project.items.filter(x=>anchor?x.band===anchor.band:x.zone===z);
     const words=norm([title,name,...names19[key]||[],genre,style,topic,tags,["header đầu trang menu navbar","body nội dung","footer chân trang"][z],
       ...group.map(x=>[x.text,x.name,x.action].join(" "))].join(" "));
     return {key,name,genre,project,anchor,group,z,title,i,words,part:z===1?j+1:z?parts.length+1:0}
   }));
   return {key,name,sections}
 })
}
function edgeCount(z){
 return z===1?edgeIndex().reduce((s,r)=>s+r.sections[1].length,0):sites.length
}
function edgeLauncher(z){
 return '<button data-do="edge-'+z+'" class="edge-open">'+icon(["PanelTop","Layers3","PanelBottom"][z])+'<span>Chọn '+zones[z]+' dựng sẵn</span><b>'+edgeCount(z)+'</b></button>'
}
function edgeProject({project:q,title,z,group,anchor}){
 const part=empty();
 Object.assign(part,{title:projectLabel19(q)+" · "+text21(title),palette:q.palette,auto:q.auto,items:structuredClone(group)});
 part.sections=q.sections.map((s,k)=>k===z?structuredClone(s):{bg:s.bg,heights:[1,1,1]});
 if(anchor)part.sections[z].heights=widths.map((_,j)=>boxAt(anchor,j).h);
 const ids=new Set(group.map(x=>x.id));
 const redirect=text=>text.replace(/#layer-([a-f0-9-]{36})/g,(m,k)=>ids.has(k)?m:"#body");
 for(const x of part.items){
   if(anchor)widths.forEach((_,j)=>{boxAt(x,j).y=Math.max(0,boxAt(x,j).y-boxAt(anchor,j).y)});
   for(const k of [x.src,x.render])if(k&&q.files[k])part.files[k]=q.files[k];
   if(x.poster&&q.poster)part.poster=q.poster;
   x.href=redirect(x.href);
   if(["links","side"].includes(x.action)){x.text=redirect(x.text);x.original21=redirect(x.original21||"")}
 }
 return validate(part)
}
function edgeDownload(row){
 const part=edgeProject(row);
 saveZip({"index.html":website(part),"section.vietblock":JSON.stringify(part),"LICENSES.txt":DATA.licenses,
  "README.txt":"Mở section.vietblock để sửa. Gắn lại liên kết ngoài phần vừa tải và thay email mẫu trước khi đăng."},
  "VietBlock-"+row.key+"-"+zones[row.z]+(row.anchor?"-"+row.part:"")+".zip")
}
// Isolate previews from the editor theme. One stylesheet serves all visible cards.
function edgePreview(host,row,b){
 const {project:q,anchor,group,z}=row;
 if(!shelfStyles){
   shelfStyles=new CSSStyleSheet();
   shelfStyles.replaceSync(":host{color-scheme:light}"+DATA.css.replace(/@font-face\s*\{[^}]+\}/g,""));
 }
 const tree=host.shadowRoot||host.attachShadow({mode:"open"});
 tree.adoptedStyleSheets=[shelfStyles];
 const l=layout({...q,items:group.map(layer21)},b),height=anchor?l.boxes[anchor.id].h:l.heights[z];
 const web=document.createElement("div"),art=[];
 web.className="web still";
 web.style.cssText="width:100%;height:100%;position:relative;background:"+q.sections[z].bg;
 for(const x of group){
   if(b===2?x.desktopOnly:x.mobileOnly)continue;
   const el=document.createElement("div");
   el.className=x.sky?"piece vx-sky":"piece";
   const poster=x.type==="model"&&(q.files[x.render]||q.poster||DATA.renders[x.sculpt]);
   const content=poster?'<img style="object-fit:contain" alt="" src="'+poster+'">':face(layer21(x),{...q,items:group});
   el.innerHTML='<div class="inside"><div class="fx"><div class="face '+x.material+'">'+content+'</div></div></div>';
   const box=l.boxes[x.id];
   paintBox(el,x,{...box,y:box.y-(anchor?l.boxes[anchor.id].y:0)});
   if(x.panel?.startsWith("lab"))art.push([el.querySelector(".face"),x]);
   if(x.panel)tree21(el,x);
   web.append(el)
 }
 host.style.width=l.width+"px";host.style.height=height+"px";
 tree.replaceChildren(web);
 if(host.isConnected&&art.length){
   const disposal=art.map(([face,x])=>startLab(face,x,q,true,true));
   return ()=>disposal.forEach(off=>off?.())
 }
}
function edgeShelf(z,initialFilter=""){
 stopPoster();stopEdges?.();
 const index=edgeIndex(),previous=gallery.open;
 const chosen=index.some(x=>x.key===initialFilter)?initialFilter:"";
 const hint=["Thay đầu trang","Thêm vào cuối nội dung","Thay chân trang"];
 const button=(id,name,symbol)=>'<button id="'+id+'" aria-label="'+name+'" title="'+name+'">'+icon(symbol)+'</button>';
 show("Thành phần",`
 <div class="edge-tabs" role="group" aria-label="Vùng trên trang">
 ${zones.map((label,i)=>'<button data-do="edge-'+i+'">'+label+'<b>'+edgeCount(i)+'</b></button>').join("")}
 </div>
 <div class="edge-options">
   <div class="edge-query">
     <label class="find">${icon("Search")}<input type="search" id="edgeFind" placeholder="${innerWidth<560?"Tìm kiếm…":"Tìm kiểu, ngành, chức năng…"}" aria-label="Tìm thành phần"></label>
     <select id="edgeSite" aria-label="Lọc theo trang mẫu"><option value="">${innerWidth<560?"Mẫu web":"Tất cả mẫu"}</option>${options(Object.fromEntries(index.map(r=>[r.key,r.name])),chosen)}</select>
   </div>
   <div class="edge-flip" hidden>
     <button id="edgeBack">${icon("Grid2x2")} Danh sách</button>
     ${button("edgePrev","Trước","ChevronRight")}<span id="edgePos"></span>${button("edgeNext","Sau","ChevronRight")}
   </div>
   <div class="edge-layout" role="group" aria-label="Kích thước">
     ${button("edgeWide","Máy tính","Monitor")}${button("edgePhone","Điện thoại","Smartphone")}
   </div>
 </div>
 <div id="edgeScroll" role="region" aria-label="Danh sách thành phần" tabindex="0">
   <div id="edgeCards"></div>
   <div id="edgeEmpty" hidden><p>Chưa tìm thấy thành phần phù hợp.</p><button class="line">Xóa bộ lọc</button></div>
 </div>
 <div class="edge-status"><span role="status" aria-live="polite"></span><span class="edge-help"></span></div>`);
 modal.classList.add("edge-view");modal.scrollTop=0;
 const one=s=>modal.querySelector(s),tabs=one(".edge-tabs"),list=one("#edgeCards"),scroll=one("#edgeScroll"),find=one("#edgeFind"),source=one("#edgeSite");
 one(".row").insertBefore(tabs,one('[data-do="dismiss"]'));
 if(!chosen)find.value=initialFilter;
 let phone=innerWidth<600,focus=-1,results=[],savedTop=0,backTo=0;
 const visible=new Map(),dispose=new Map();
 const size=new ResizeObserver(entries=>{
   for(const e of entries){
     const host=e.target.firstChild;
     if(host?.classList.contains("edge-print"))host.style.transform="scale("+e.contentRect.width/widths[phone?2:0]+")"
   }
 });
 const io=new IntersectionObserver(entries=>{
   for(const e of entries){
     const row=visible.get(e.target);
     if(!row)continue;
     const host=e.target.firstChild;
     dispose.get(host)?.();dispose.delete(host);
     if(!e.isIntersecting){host.shadowRoot?.replaceChildren();continue}
     const release=edgePreview(host,row,phone?2:0);
     if(release)dispose.set(host,release)
   }
 },{root:scroll,rootMargin:"380px 0px"});
 function reset(){
   for(const off of dispose.values())off();
   dispose.clear();visible.clear();io.disconnect();size.disconnect();list.replaceChildren();
 }
 const controller=new AbortController();
 stopEdges=()=>{controller.abort();reset();stopEdges=null};
 modal.addEventListener("close",stopEdges,{once:true,signal:controller.signal});
 function inspect(i){
   if(focus<0&&i>=0){savedTop=scroll.scrollTop;backTo=i}
   focus=i;
   render();
   if(i<0){
     scroll.scrollTop=savedTop;
     list.children[backTo]?.querySelector(".edge-expand")?.focus({preventScroll:true})
   }else if(!one(".edge-flip").contains(document.activeElement))one("#edgeBack").focus({preventScroll:true});
 }
 function render(){
   reset();scroll.scrollTop=0;
   const large=focus>=0;
   list.className=[z===1?"body-parts":z===2?"bottom-parts":"top-parts",phone?"handset":"",large?"edge-large":""].join(" ");
   for(const [i,t] of [...tabs.children].entries())t.setAttribute("aria-pressed",z===i);
   one("#edgeWide").setAttribute("aria-pressed",!phone);one("#edgePhone").setAttribute("aria-pressed",phone);
   one(".edge-flip").hidden=!large;one(".edge-query").hidden=large;
   one("#edgePos").textContent=(focus+1)+" / "+results.length;
   one("#edgePrev").disabled=one("#edgeNext").disabled=results.length<2;
   one(".edge-status [role=status]").textContent=results.length+" thành phần";
   one(".edge-help").textContent=large?"Dùng ← và → để chuyển mẫu":hint[z]+" · Ctrl + Z để hoàn tác";
   one("#edgeEmpty").hidden=!!results.length;
   const fragment=document.createDocumentFragment(),b=phone?2:0;
   (large?[results[focus]]:results).forEach((row,n)=>{
     const {anchor,project:q,title,i,group}=row;
     const name=siteName19(row.key,row.name);
     const card=document.createElement("article");
     const height=anchor?boxAt(anchor,b).h:q.sections[z].heights[b];
     const label=esc(title+" · "+name);
     card.innerHTML=`<div class="edge-stage">
       <div class="edge-pic" style="aspect-ratio:${widths[b]}/${height};background:${anchor?.bg||q.sections[z].bg}"><div class="edge-print" inert aria-hidden="true"></div></div>
       ${large?"":'<button class="edge-expand" title="Xem lớn" aria-label="Xem '+label+'"><span>'+icon("Maximize")+'</span></button>'}
     </div>
     <div class="edge-caption">
       <div><strong>${esc(title)}</strong><small>${esc(name)}<span> · ${group.length} lớp</span></small></div>
       <button class="edge-save" aria-label="Tải ${label}" title="Tải HTML và dự án của phần này">${icon("Download")}</button>
       <button data-take="${i}" class="primary" title="${hint[z]}" aria-label="Dùng ${label}">${icon("Plus")} Dùng</button>
     </div>`;
     if(!large)card.querySelector(".edge-expand").onclick=()=>inspect(n);
     card.querySelector(".edge-save").onclick=()=>edgeDownload(row);
     card.querySelector("[data-take]").onclick=()=>{
       if(z!==1&&p.items.some(a=>a.zone===z)&&!confirm("Thay "+zones[z]+" hiện tại bằng mẫu "+name+"? Có thể hoàn tác bằng Ctrl+Z."))return;
       modal.close();if(previous)toStudio();
       fromSite=row.key;insertSection(row.part,true);chooseTab(0);document.body.classList.remove("drawer")
     };
     const area=card.querySelector(".edge-pic");
     visible.set(area,row);size.observe(area);io.observe(area);
     fragment.append(card)
   });
   list.append(fragment)
 }
 function filterShelf(){
   focus=-1;
   const phrase=norm(find.value.trim()),words=phrase.split(/\s+/);
   results=index.filter(r=>!source.value||source.value===r.key).flatMap(r=>r.sections[z]).filter(r=>words.every(w=>r.words.includes(w)||norm(tr16(r.title)).includes(w)||norm(tr16(sites.find(s=>s[0]===r.key)?.[2]||"")).includes(w)));
   if(!source.value){
     // Front-load distinct compositions, then continue with lower sections from each project.
     const featured=["mica bao phone nau grid metro set","earth mai iris bay pixel poster fold nord metro nau lift chu bep mica","air mica nau mai grid type bao"][z].split(" ");
     const score=r=>(z===1?r.part:0)*10000+(featured.includes(r.key)?featured.indexOf(r.key):100+r.i);
     results.sort((a,b)=>score(a)-score(b))
   }
   if(phrase){
     const rank=r=>norm(r.title)===phrase?0:norm(r.title).includes(phrase)?1:norm(siteName19(r.key,r.name)).includes(phrase)?2:r.words.includes(phrase)?3:4;
     results.sort((a,b)=>rank(a)-rank(b));
   }
   render()
 }
 tabs.onclick=e=>{
   const btn=e.target.closest("button");
   if(!btn)return;
   e.stopPropagation();
   z=Array.from(tabs.children).indexOf(btn);filterShelf()
 };
 find.oninput=source.onchange=filterShelf;
 one("#edgeEmpty button").onclick=()=>{source.value=find.value="";filterShelf();find.focus()};
 one("#edgeWide").onclick=()=>switchDevice(false);one("#edgePhone").onclick=()=>switchDevice(true);
 function switchDevice(next){
   if(next===phone)return;
   const top=scroll.getBoundingClientRect().top;
   const target=[...list.children].findIndex(e=>e.getBoundingClientRect().bottom>top+12);
   phone=next;render();
   if(target>0)scroll.scrollTop=list.children[target].offsetTop-list.offsetTop
 }
 function step(d){inspect((focus+results.length+d)%results.length)}
 one("#edgePrev").onclick=()=>step(-1);one("#edgeNext").onclick=()=>step(1);
 one("#edgeBack").onclick=()=>inspect(-1);
 modal.addEventListener("keydown",e=>{
   if(focus<0||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowLeft"?-1:1)}
   if(e.key==="Escape"){e.preventDefault();inspect(-1)}
 },{signal:controller.signal});
 filterShelf()
}
