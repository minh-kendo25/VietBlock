const freshSites=[
 ["metro","Tàu phố","Giao thông","Sơ đồ tuyến","metro tuyến tàu xe bus tàu điện ga hành trình bản đồ transport route",["#f5f3ea","#142139","#173bc7"],"Tối giản"],
 ["bep","Bếp Nắng","Ẩm thực","Khẩu phần","bếp nấu ăn món ăn công thức thực đơn bún thịt nướng food recipe",["#fff8df","#441b15","#ffc039"],"Đồ họa"],
 ["film","Khổ 35","Nhiếp ảnh","Buồng tối","ảnh phòng tối film nhiếp ảnh portfolio travel photography camera",["#161514","#fff4dd","#ff7437"],"Tạp chí"],
 ["set","Sân số 3","Thể thao","Đường bóng","thể thao tennis quần vợt tỷ số lịch thi đấu giải đấu sports scores",["#f4f4e7","#122fa7","#ecff5d"],"Đồ họa"],
 ["chu","Chữ Việt","Công cụ","Thử phông","chữ font kiểu chữ typography typespecimen thiết kế gõ chữ",["#ffe8e9","#4f1021","#ff5426"],"Đồ họa"]
];
sites.push(...freshSites);
function freshSite(key){
 const [,name,genre,feature,tags,palette]=freshSites.find(x=>x[0]===key);
 const [paper,ink,accent]=palette;
 const q=Object.assign(empty(),{title:name,slug:key,palette,description:genre+" · "+feature});
 let zone=0,off=0,moff=0,band="";
 const set=(z,bg,h,m)=>{zone=z;off=moff=0;band="";q.sections[z]={bg,heights:[h,h*.64,m]}};
 const rect=([x,y,w,h,size=15],base)=>({x,y:y+base,w,h,size});
 function text(str,d,m,o={}){
  const r=rect(d,off),s=rect(m,moff);
  const item=create({name:str.slice(0,45)||"Hình",type:"text",text:str,fg:ink,weight:400,role:"copy",auto:true,align:"left",w:r.w,h:r.h,size:r.size,...o},zone,r.x,r.y);
  item.over[1]={x:r.x*.64,y:r.y*.64,w:r.w*.64,h:r.h*.64,size:(r.size+s.size)/2};item.over[2]=s;
  if(band)item.band=band;
  q.items.push(item);return item
 }
 const center={align:"center"},right={align:"right"},serif={font:"VSerif",weight:600},bold={weight:800};
 const headline=(str,d,m,o)=>text(str,d,m,{role:"title",type:"title",level:2,reveal:"rise",weight:800,...o});
 const label=(str,d,m,o)=>text(str,d,m,{role:"label",tracking:.06,weight:600,...o});
 const box=(bg,d,m,o)=>text("",d,m,{type:"shape",role:"shape",bg,auto:false,...o});
 const link=(str,d,m,href,o)=>text(str,d,m,{weight:600,href,hover:"lift",role:"copy",...o});
 const photo=(pic,alt,d,m,o)=>{const image=text(alt,d,m,{type:"image",role:"image",auto:false,reveal:"iris",...o});image.src=image.id;q.files[image.src]=DATA.pics[pic];return image};
 const parts=[];
 function block(str,h,m,bg=paper){
  zone=1;band=id();[off,,moff]=q.sections[1].heights;
  q.sections[1].heights=[off+h,(off+h)*.64,moff+m];
  const b=box(bg,[0,0,1200,h],[0,0,390,m],{name:str,backdrop:true,full:true,lock:true});
  parts.push(b);return b
 }
 const scene=(str,bg,h,m)=>{
  block(str,h,m,bg);
  box(bg,[0,0,1200,h],[0,0,390,m],{name:str+" · tương tác",role:"panel",panel:"fresh"+key,full:true})
 };
 const nav=[],jump=(n,str,d,m,o)=>{const x=link(str,d,m,'#body',o);nav.push([x,n]);return x};
 set(1,paper,0,0);
 if(key==="metro"){
  set(0,ink,90,75);
  box(accent,[43,17,60,56],[16,12,53,51],{radius:12});
  label("M",[43,17,60,56,32],[16,12,53,51,28],{fg:paper,...center,...bold,tracking:0});
  headline(name,[120,14,300,62,34],[79,13,135,47,23],{fg:paper,level:1});
  jump(1,"Lịch chạy",[662,15,201,60,17],[220,14,69,47,13],{fg:paper,...right});
  jump(2,"Giá vé",[919,15,196,60,17],[300,14,68,47,13],{fg:paper,...right});
  scene("Tra lộ trình",paper,613,559);
  block("Lịch chạy",492,532);
  label("01    /    CÁC CHUYẾN TRONG NGÀY",[52,41,420,47,15],[20,28,356,41,13],{fg:accent});
  headline("Tần suất tàu",[52,93,421,91,49],[20,75,351,65,34]);
  text("Chọn giờ khởi hành ở ga đầu tuyến. Giờ dưới đây chỉ dùng để thử giao diện.",[54,215,394,112,18],[20,149,344,83,15]);
  [["05:00 – 07:00","12 phút"],["07:00 – 09:00","6 phút"],["09:00 – 17:00","10 phút"],["17:00 – 22:00","8 phút"]].forEach(([time,freq],i)=>{
   const y=77+i*87,u=248+i*63;
   box(ink,[500,y,636,1],[20,u,350,1],{opacity:33,reveal:"wipe"});
   text(time,[506,y+8,352,65,25],[21,u+7,190,46,18],{weight:600});
   text(freq,[868,y+8,268,65,25],[218,u+7,150,46,18],{fg:accent,...right,...bold})
  });
  block("Giá vé",380,384,accent);
  headline("Vé lượt",[54,43,456,91,49],[20,28,346,70,33],{fg:paper});
  text("Vé cho một chặng có giá 8.000 đ. Mỗi chặng tiếp theo cộng 1.000 đ, tối đa 12.000 đ.",[56,158,431,120,18],[20,108,349,94,15],{fg:paper});
  box(paper,[552,61,589,234],[20,228,349,130],{radius:15,reveal:"split"});
  label("M1     /     VÉ MỘT CHIỀU",[588,84,403,47,15],[36,232,257,42,12]);
  headline("8.000 đ",[584,135,379,122,69],[34,280,235,60,41],{fg:accent});
  for(let j=0;j<15;j++)box(ink,[1013+j*6,90,j%3?2:5,177],[297+j*3,249,j%3?1:2,85]);
  set(2,ink,121,118);
  text("Tàu phố    /    Lộ trình mẫu",[52,25,631,70,23],[18,22,204,69,15],{fg:paper,weight:600});
  link("Tra lại tuyến ↑",[795,25,346,70,19],[230,22,142,69,14],"#header",{fg:paper,...right})
 }
 if(key==="bep"){
  set(0,paper,90,78);
  jump(1,"Cách làm",[50,15,306,60,17],[14,16,83,46,13]);
  headline("Bếp Nắng",[376,7,448,76,41],[100,10,184,58,25],{level:1,...serif,...center,fg:"#9d1a0f"});
  jump(2,"Nước chấm",[848,15,297,60,17],[290,16,84,46,13],right);
  scene("Bún thịt nướng",accent,609,784);
  block("Cách làm",602,687);
  headline("Từ bếp ra bàn",[46,26,1108,98,53],[22,21,346,65,31],{...serif,...center});
  label("15 PHÚT SƠ CHẾ    /    30 PHÚT ƯỚP    /    12 PHÚT NƯỚNG",[61,132,1078,46,14],[22,99,346,58,12],{...center,fg:"#9d1a0f"});
  [["Ướp thịt","Thái thịt vai thành lát mỏng, trộn cùng sả, hành tím băm, nước mắm và một ít đường. Ướp trong ngăn mát khoảng 30 phút."],["Nướng thơm","Trải thịt thành một lớp, trở đều hai mặt đến khi chín hẳn và các cạnh vừa xém vàng."],["Xếp tô","Xếp rau dưới đáy tô, phủ bún lên trên. Thêm thịt, đồ chua, hành phi và đậu phộng đập dập."]].forEach(([title,copy],i)=>{
   let x=46+i*373,top=185+i*158;
   box("#9d1a0f",[x+128,211,74,74],[19,top,45,45],{radius:53,reveal:"iris"});
   text(String(i+1),[x+128,211,74,74,32],[19,top,45,45,21],{fg:paper,...serif,...center});
   headline(title,[x,312,330,63,31],[80,top,288,41,22],{...serif,...center});
   text(copy,[x+6,384,318,171,17],[77,top+47,292,96,14],{...center})
  });
  block("Pha nước chấm",466,464,"#9d1a0f");
  headline("Nước chấm chua ngọt",[65,35,1070,77,44],[16,23,358,92,29],{...serif,...center,fg:paper});
  [["1","mắm"],["1","chanh"],["1","đường"],["3","nước"]].forEach(([number,unit],i)=>{
   const x=137+i*240,j=16+i*91;
   headline(number,[x,129,196,125,87],[j,141,82,78,47],{...serif,...center,fg:accent,reveal:"swing"});
   text(unit,[x,255,196,56,21],[j,219,82,41,15],{...center,fg:paper});
  });
  text("Đong bằng cùng một chiếc thìa. Khuấy tan đường trong nước ấm, để nguội rồi cho nước mắm, chanh và tỏi ớt băm.",[211,326,778,93,18],[30,296,330,125,15],{...center,fg:paper});
  set(2,paper,136,121);
  link("↑   Về đầu trang",[54,29,320,75,17],[19,31,141,52,14],"#header");
  text("Ngon miệng nhé!",[527,22,614,85,34],[167,22,205,73,21],{...serif,...right})
 }

 if(key==="film"){
  const mono={font:"monospace",tracking:.04};
  set(0,paper,94,79);
  headline("Khổ 35",[53,12,298,70,41],[16,11,129,53,25],{level:1,...serif});
  label("BUỒNG TỐI     /     CUỘN 08",[363,24,465,48,15],[0,0,1,1,12],{...center,...mono,fg:accent,desktopOnly:true});
  jump(1,"Mục lục",[843,17,121,60,16],[152,16,93,45,14],right);
  jump(2,"Ghi chép",[976,17,168,60,16],[258,16,115,45,14],right);
  scene("Buồng tối",paper,601,569);
  block("Mục lục âm bản",721,1080);
  headline("Ảnh tiếp xúc",[53,43,709,107,57],[17,25,352,71,35],serif);
  label("05 TẤM     /     PHONG CẢNH",[778,67,365,59,15],[18,102,351,41,14],{...mono,fg:accent});
  ["sun","lake","peak","sand","sea"].forEach((pic,i)=>{
   const alt=["Nắng đầu ngày","Vệt hồ","Sườn núi","Đồi cát","Bọt biển"][i],big=i===0;
   const x=big?54:523+(i-1)%2*322,y=big?178:178+Math.floor((i-1)/2)*242;
   const a=big?19:19+(i-1)%2*180,u=big?166:584+Math.floor((i-1)/2)*217;
   photo(pic,alt,[x,y,big?452:302,big?428:188],[a,u,big?352:171,big?358:164],{frameStrip:i+1,reveal:'curtain'});
   label("0"+(i+1)+"  /  "+alt,[x,y+(big?431:191),big?447:302,42,15],[a,u+(big?363:165),big?342:166,42,12],mono)
  });
  q.items.find(e=>e.panel==='freshfilm').src=q.items.find(e=>e.frameStrip===1).src;
  block("Ghi chép",430,510,ink);
  label("NHẬT KÝ  —  08",[55,45,212,55,14],[21,26,340,47,13],{...mono,fg:paper});
  headline("Đợi cho nắng rơi",[310,39,820,90,56],[19,79,350,115,33],{...serif,fg:paper});
  text("Tôi dựng chân máy bên hồ lúc trời còn tối. Trong ống ngắm chỉ có một khoảng xám. Rồi bờ cây bên kia bỗng tách ra khỏi mặt nước.",[315,159,735,124,20],[20,208,347,128,16],{fg:paper});
  text("Khổ 35 mm  •  ISO 200  •  Đo sáng bằng tay",[315,307,741,54,17],[20,361,350,85,15],{...mono,fg:paper});
  set(2,paper,154,130);
  text("Khổ 35   /   Nhật ký ảnh",[53,33,699,87,27],[18,29,209,64,16],serif);
  link("Về buồng tối ↑",[783,38,358,76,18],[237,29,136,64,14],"#header",{fg:accent,...right})
 }
 if(key==="set"){
  set(0,accent,83,70);
  headline("SÂN SỐ 3",[47,8,419,65,34],[16,8,152,51,22],{level:1});
  label("HA NOI OPEN    /    2027",[470,17,360,51,14],[0,0,1,1,11],{desktopOnly:true,...center});
  jump(1,"Thống kê",[855,12,144,59,17],[169,11,90,46,14],right);
  jump(2,"Lịch đấu",[1004,12,145,59,17],[268,11,104,46,14],right);
  scene("Xem lại pha bóng",ink,600,522);
  block("Thống kê",584,511);
  headline("Thống kê trận",[48,47,742,74,48],[18,29,351,68,32]);
  label("SỐ LIỆU MINH HỌA",[812,61,337,50,15],[19,109,349,30,12]);
  [["Giao bóng ăn điểm",7,3],["Thắng điểm trên lưới",12,14],["Lỗi tự đánh hỏng",8,13],["Điểm quyết định",24,21]].forEach(([str,l,r],i)=>{
   const y=163+i*94,u=158+i*83;
   text(str,[325,y,550,52,21],[88,u,214,43,14],{weight:600,...center});
   text(String(l),[52,y,177,52,26],[20,u,60,42,18],bold);
   text(String(r),[922,y,228,52,26],[315,u,54,42,18],{...right,...bold});
   box(ink,[52,y+63,1087*l/(l+r),13],[20,u+50,345*l/(l+r),9],{reveal:"wipe"});
   box("#ff6225",[62+1087*l/(l+r),y+63,1087*r/(l+r),13],[25+345*l/(l+r),u+50,345*r/(l+r),9],{reveal:"wipe"})
  });
  block("Lịch đấu",471,434,accent);
  headline("Chủ nhật  /  21.03",[48,26,1084,102,54],[19,20,346,70,29]);
  [["09:00","Ngọc  –  Mai","Bán kết 01"],["13:00","An  –  Quỳnh","Bán kết 02"],["18:00","Chung kết","Đơn nữ"]].forEach(([hour,pair,round],i)=>{
   const y=150+i*91,u=110+i*97;
   box(ink,[51,y,1095,1],[20,u,350,1]);
   text(hour,[52,y+8,280,72,29],[20,u+9,86,48,19],bold);
   text(pair,[351,y+8,455,72,29],[111,u+9,257,46,20],bold);
   text(round,[821,y+8,325,72,21],[112,u+55,255,32,14],{weight:600})
  });
  set(2,ink,116,110);
  text("SÂN SỐ 3",[50,25,442,60,26],[17,24,177,57,20],{...bold,fg:accent});
  link("Xem lại điểm ↑",[717,25,424,60,18],[206,24,166,57,15],"#header",{fg:paper,...right})
 }
 if(key==="chu"){
  set(0,paper,95,78);
  headline("Chữ Việt.",[48,12,356,67,44],[15,10,153,57,27],{level:1});
  jump(1,"Bảng chữ",[799,14,169,63,18],[175,12,84,52,13],right);
  jump(2,"Dấu thanh",[975,14,175,63,18],[263,12,107,52,13],right);
  scene("Thử chữ",paper,598,488);
  block("Bảng chữ",582,556,"#ffeeda");
  label("01     /     CHỮ QUỐC NGỮ",[53,43,650,49,15],[19,27,340,42,13]);
  headline("29 chữ cái",[50,109,1048,96,58],[18,83,350,74,35],{...serif});
  text("A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y",[53,227,1090,272,62],[19,180,353,325,33],{...bold,leading:1.4,tracking:.02,reveal:"curtain"});
  block("Dấu thanh",503,508,ink);
  headline("Một âm, sáu thanh",[57,48,1085,104,54],[19,25,355,107,32],{...serif,fg:paper});
  ["ma","má","mà","mả","mã","mạ"].forEach((str,i)=>{
   const x=48+i*185,a=14+i%3*122,u=169+Math.floor(i/3)*151;
   headline(str,[x,179,176,141,85],[a,u,116,83,48],{...serif,...center,fg:paper,reveal:"swing"});
   label(["Ngang","Sắc","Huyền","Hỏi","Ngã","Nặng"][i],[x,347,176,57,18],[a,u+85,116,44,14],{...center,fg:"#ffc59c"})
  });
  set(2,paper,151,113);
  text("Noto Serif    +    Be Vietnam Pro",[52,32,740,78,25],[17,17,178,75,15],{weight:600});
  link("Thử chữ khác ↑",[804,32,347,78,18],[212,17,159,75,15],"#header",right)
 }
 for(const [item,j] of nav)item.href="#layer-"+parts[j].id;
 return q
}
