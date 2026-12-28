// Four independent, editable pages. Coordinates follow the Studio's 1200 / 390 grid.
const storySites=[
 ["bay","Vịnh lặng","Du lịch","Hải trình","hạ long du thuyền thuyền buồm mặt trăng đổi màu đêm ngày minh họa travel ha long biển",["#0e2342","#fff2cb","#ff8d55"],"Đồ họa"],
 ["pixel","Xưởng 8 Bit","Công cụ","Xoay xe","ô tô garage xe đua sprite stacking pixel art trò chơi mô hình cấu hình màu",["#f9f2db","#211746","#ff5842"],"Đồ họa"],
 ["lift","Nhà máy đứng","Giáo dục","Mặt cắt","thang máy bản vẽ kỹ thuật kiến trúc bảo tàng trưng bày blueprint museum elevator",["#efefdf","#203bbb","#ed5125"],"Tối giản"],
 ["poster","Ép sắc","Sự kiện","Áp phích","gig poster concert archive triển lãm vé nhạc workshop thiết kế in lụa lưu trữ",["#f9edd5","#231f1c","#f34729"],"Tạp chí"]
];
sites.push(...storySites);
function storySite(key){
 const [,title,genre,feature,,palette]=storySites.find(x=>x[0]===key);
 const [paper,ink,accent]=palette;
 const q=Object.assign(empty(),{title,slug:key,palette,description:genre+" · "+feature});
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
 const center={align:"center"},right={align:"right"},serif={font:"VSerif",weight:600},mono={font:"monospace",tracking:.025,weight:600},bold={weight:800};
 const head=(s,d,m,o)=>text(s,d,m,{role:"title",type:"title",level:2,reveal:"rise",...bold,...o});
 const label=(s,d,m,o)=>text(s,d,m,{role:"label",weight:600,...o});
 const box=(bg,d,m,o)=>text("",d,m,{type:"shape",role:"shape",bg,auto:false,...o});
 const link=(s,d,m,href,o)=>text(s,d,m,{weight:600,href,hover:"lift",...o});
 const parts=[],nav=[];
 function block(str,h,m,bg=paper){
  zone=1;band=id();[off,,moff]=q.sections[1].heights;
  q.sections[1].heights=[off+h,(off+h)*.64,moff+m];
  const b=box(bg,[0,0,1200,h],[0,0,390,m],{name:str,backdrop:true,full:true,lock:true});parts.push(b)
 }
 function scene(str,bg,h,m){
  block(str,h,m,bg);
  box(bg,[0,0,1200,h],[0,0,390,m],{name:str+" · tương tác",role:"panel",panel:"story"+key,full:true})
 }
 const jump=(n,s,d,m,o)=>nav.push([link(s,d,m,"#body",o),n]);
 set(1,paper,0,0);
 if(key==="bay"){
  set(0,paper,80,68);
  jump(1,"Hải trình",[48,10,280,60,16],[16,8,98,51,13]);
  head("Vịnh lặng",[338,5,524,67,33],[117,5,158,56,22],{...serif,...center,level:1});
  jump(2,"Lịch tàu",[880,10,272,60,16],[281,8,90,51,13],right);
  scene("Ba thời khắc trên vịnh",paper,637,614);
  block("Hải trình",625,763,ink);
  label("VỊNH HẠ LONG    /    TUYẾN NGẮN",[53,42,1094,48,15],[18,30,354,43,12],{...center,fg:paper,tracking:.1});
  head("Chèo qua đảo đá",[53,102,1094,126,66],[18,83,354,116,35],{...center,...serif,fg:paper});
  [["01","Bến Tuần Châu","Rời bến lúc nắng vừa chạm đỉnh núi. Ngồi bên mạn trái để ngắm những làng bè đầu tiên."],["02","Động Thiên Cung","Neo thuyền dưới chân núi, theo bậc đá tới một mái vòm đầy thạch nhũ."],["03","Hòn Trống Mái","Vòng qua hai khối đá nghiêng mình trên mặt nước. Dùng bữa trên boong trong lúc trở về."]].forEach(([n,t,s],i)=>{
   const x=48+i*374,y=214+i*169;
   box(accent,[x+134,267,75,75],[20,y+3,47,47],{radius:50,reveal:"iris"});
   label(n,[x+134,267,75,75,25],[20,y+3,47,47,17],{...center,...serif,fg:paper});
   head(t,[x,354,343,60,27],[84,y,284,57,22],{...center,...serif,fg:paper});
   text(s,[x+13,428,317,149,17],[81,y+60,289,102,15],{...center,fg:paper,reveal:"rise"})
  });
  block("Lịch tàu",406,437);
  head("Gió sớm hay\nchiều buông?",[48,24,473,259,54],[20,21,352,120,33],serif);
  text("Lịch minh họa cho hành trình 4 giờ.",[51,297,449,70,17],[20,151,350,57,15]);
  [["Sáng","07:00 – 11:00"],["Chiều","14:00 – 18:00"]].forEach(([s,h],i)=>{
   const y=70+i*130,m=231+i*85;
   box(accent,[586,y,562,1],[20,m,350,1],{reveal:"wipe"});
   label(s,[586,y+12,152,90,23],[20,m+8,100,59,16]);
   text(h,[746,y+12,402,90,33],[126,m+8,244,59,20],{...right,...serif})
  });
  set(2,accent,121,97);
  text("Vịnh lặng",[49,18,676,81,29],[17,16,175,61,20],{...serif,fg:paper});
  link("Về bến ↑",[756,19,391,78,18],[202,15,166,62,15],"#header",{fg:paper,...right})
 }else if(key==="pixel"){
  set(0,ink,80,68);
  head("XƯỞNG 8 BIT",[42,6,438,66,29],[15,5,168,58,19],{fg:paper,level:1,tracking:-.05});
  label("■   ■   ■   ■",[490,13,218,54,20],[0,0,1,1,12],{...center,fg:accent,desktopOnly:true});
  jump(1,"Thông số",[795,10,171,60,16],[183,9,90,49,13],{...right,fg:paper});
  jump(2,"Cấu tạo",[979,10,177,60,16],[282,9,90,49,13],{...right,fg:paper});
  scene("Xưởng sơn pixel","#d1bafa",615,564);
  block("Thông số xe",458,551);
  head("Thông số xe",[43,26,990,101,49],[19,22,350,74,33]);
  [["TỶ LỆ","1 : 32"],["CHIỀU DÀI","48 px"],["CHIỀU RỘNG","24 px"],["SỐ LỚP","16"]].forEach(([n,s],i)=>{
   let x=45+i*280,a=19+(i%2)*181,b=112+Math.floor(i/2)*205;
   box(i===3?accent:ink,[x,172,270,215],[a,b,171,195],{reveal:"curtain"});
   label(n,[x+18,188,233,55,16],[a+12,b+8,147,49,12],{fg:i===3?ink:paper,...mono});
   head(s,[x+17,246,235,107,52],[a+12,b+70,147,92,32],{fg:i===3?ink:paper})
  });
  block("Cấu tạo",473,677,ink);
  label("08    /    CẮT LỚP",[51,42,489,56,17],[18,30,353,41,14],{...mono,fg:"#d1bafa"});
  head("Từ điểm ảnh\nđến chiếc xe",[48,115,521,221,53],[18,75,352,130,35],{fg:paper});
  [["01","Khung gầm","Bắt đầu bằng bóng xe nhìn từ trên xuống. Chừa bốn khoảng trống cho bánh."],["02","Thân vỏ","Xếp các lát màu chồng lên nhau. Cắt dần hai bên hông để tạo độ cong."],["03","Kính và nóc","Lùi mỗi lớp kính một điểm ảnh về phía sau để tạo kính lái nghiêng."]].forEach(([n,t,s],i)=>{
   const y=36+i*137,m=226+i*143;
   label(n,[611,y,74,47,20],[20,m,46,42,18],{fg:"#ff896f",...mono});
   head(t,[715,y,428,48,24],[79,m,290,43,19],{fg:paper});
   text(s,[717,y+49,431,86,16],[79,m+46,292,94,15],{fg:paper})
  });
  set(2,accent,129,101);
  text("8 BIT   /   01",[48,24,514,76,21],[15,16,146,63,16],mono);
  link("Sơn lại xe ↑",[580,24,572,76,22],[170,16,202,63,16],"#header",{...bold,...right})
 }else if(key==="lift"){
  set(0,paper,83,70);
  head(title,[42,9,476,63,32],[16,7,182,53,18],{level:1});
  label("BẢO TÀNG KỸ THUẬT",[521,16,372,51,15],[0,0,1,1,11],{desktopOnly:true,...mono});
  jump(1,"Cơ chế",[895,12,111,58,16],[199,8,75,51,13],right);
  jump(2,"Ghé thăm",[1012,12,143,58,16],[277,8,95,51,13],right);
  scene("Thang máy cắt lớp",ink,636,668);
  block("Cơ chế vận hành",592,671);
  head("Ba phần của một lần nâng",[47,27,1107,103,55],[18,18,352,107,31]);
  [["01","Buồng thang","Khung kim loại bao quanh sàn chở khách. Hai thanh dẫn hướng giữ buồng đi đúng trục."],["02","Đối trọng","Khối nặng di chuyển ngược chiều buồng thang, giúp cân bằng một phần tải."],["03","Puly kéo","Động cơ quay bánh kéo có rãnh. Lực ma sát giữa bánh và cáp làm buồng chuyển động."]].forEach(([n,t,s],i)=>{
   let y=158+i*133,m=145+i*165;
   box(ink,[48,y,1104,1],[20,m,350,1],{reveal:"wipe"});
   label(n,[49,y+10,134,79,28],[21,m+7,64,46,18],{...mono,fg:"#af3511"});
   head(t,[198,y+9,372,85,34],[94,m+7,275,46,23]);
   text(s,[611,y+11,542,105,18],[21,m+57,346,98,15])
  });
  block("Phòng trưng bày",386,466,"#f5cc55");
  label("PHÒNG 03   /   CHUYỂN ĐỘNG",[47,38,519,51,16],[20,26,350,43,13],mono);
  head("Mở cửa tự do",[46,115,547,135,50],[19,74,352,81,32]);
  text("Thứ ba đến chủ nhật",[642,48,503,73,19],[19,192,352,54,16],bold);
  head("09:00 – 17:00",[640,128,513,94,47],[19,251,352,79,32],mono);
  text("Nhận khách cuối lúc 16:30. Nghỉ thứ hai.",[644,228,512,89,17],[19,341,352,80,15]);
  set(2,paper,136,108);
  text(title,[46,24,524,85,25],[16,18,178,66,18],bold);
  link("Gọi thang ↑",[587,24,566,85,23],[208,18,159,66,16],"#header",right)
 }else{
  set(0,paper,90,74);
  head("Ép sắc✳",[42,7,418,75,40],[16,6,129,59,24],{level:1});
  jump(1,"Mục lục",[745,11,181,66,18],[150,10,97,53,14],right);
  jump(2,"Xưởng in",[952,11,202,66,18],[257,10,117,53,14],right);
  scene("Áp phích nhạc sống",paper,612,560);
  block("Mục lục",650,714,ink);
  label("NĂM ĐÊM NHẠC",[47,35,537,59,15],[18,23,203,43,12],{...mono,fg:paper});
  label("LƯU TRỮ   /   2026",[624,35,531,59,15],[229,23,144,43,12],{...mono,...right,fg:paper});
  storyPrints().forEach(([n,date,act,venue,bg],i)=>{
   let y=122+i*96,m=86+i*119;
   box(paper,[46,y,1106,1],[19,m,351,1],{opacity:40,reveal:"wipe"});
   box(bg,[47,y+28,35,35],[20,m+13,26,26],{radius:40,reveal:"iris"});
   label(date,[109,y+6,162,78,18],[54,m+4,67,44,14],{fg:paper,...mono});
   head(n,[281,y+6,387,78,32],[126,m+4,243,44,21],{fg:paper});
   text(act,[684,y+6,249,78,18],[53,m+52,160,52,14],{fg:paper});
   text(venue,[946,y+6,206,78,18],[217,m+52,150,52,14],{fg:paper,...right})
  });
  block("Ghé xưởng in",439,482,"#edbcd7");
  head("Tự in một tờ?",[46,41,601,151,64],[21,29,345,108,35],serif);
  label("THỨ BẢY    /    14:00 – 16:00",[50,228,494,50,16],[22,145,344,45,14],mono);
  text("Chọn hai màu mực, đặt giấy trên bàn kê và kéo một đường gạt đầu tiên. Mỗi người mang về năm tờ A3 do mình in.",[662,69,489,157,20],[20,213,348,126,16],{reveal:"rise"});
  link("Hỏi lịch học ↗",[665,248,391,69,23],[22,358,346,65,18],"mailto:in@example.com",{...bold});
  set(2,paper,119,103);
  text("Ép sắc✳",[46,14,563,87,32],[18,13,162,70,24],bold);
  link("Xem áp phích ↑",[692,14,463,87,19],[188,13,184,70,15],"#header",right)
 }
 for(const [el,n] of nav)el.href="#layer-"+parts[n].id;
 return q
}
