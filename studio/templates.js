const scrollNames={none:"Không",wipe:"Quét ngang",iris:"Mở khẩu độ",swing:"Xoay vào",rise:"Trượt từ dưới",split:"Tách màn",depth:"Lấy nét",pan:"Trượt ngang",curtain:"Kéo rèm"};
const sites=[
 ["drift","Drift 01","Sản phẩm","3D","giày thể thao sneaker shop cửa hàng ecommerce product sport",["#f4f4ed","#151619","#ff592d"],"Đồ họa"],
 ["an","An Lakehouse","Lưu trú","Ánh sáng","hotel khách sạn resort nhà gỗ homestay villa phòng nghỉ",["#f7f5ec","#1e392c","#80612b"],"Tạp chí"],
 ["mono","Form Office","Portfolio","In thử","designer studio hồ sơ cá nhân dự án thiết kế agency",["#fbf6eb","#181817","#b92f1c"],"Đồ họa"],
 ["tide","Bờ Biển","Du lịch","Bưu thiếp","biển tour nghỉ dưỡng travel mũi né phượt",["#fff7e6","#083e92","#b53518"],"Tạp chí"],
 ["peak","Northline","Sự kiện","Trắc dọc","leo núi thể thao event trekking đăng ký",["#141715","#f2f4ed","#d1f842"],"Đồ họa"]
];
const copybook={
 drift:[
 ["stride®","Giày chạy bộ","Chi tiết","Chọn cỡ","Hỏi mua","gear"],
 ["Thiết kế để di chuyển.","Ba chi tiết tạo nên một đôi giày nhẹ, thoáng và đủ êm cho quãng đường thường ngày.",["Thân lưới","Cấu trúc dệt thoáng khí giúp bàn chân dễ chịu khi chạy lâu."],["Đệm liền khối","Lớp bọt đàn hồi trải đều từ gót đến mũi, giảm cảm giác cứng khi tiếp đất."],["Gót ôm chân","Viền cổ mềm và quai kéo phía sau giúp mang giày nhanh, giữ chân ổn định."]],
 ["Thông số","Bản Midnight",["Khối lượng","268 g mỗi chiếc, cỡ EU 42"],["Độ chênh gót","8 mm · Đệm trung tính"],["Địa hình","Đường nhựa, sân tập, máy chạy"]],
 ["Hướng dẫn chọn cỡ","Đo chiều dài chân vào cuối ngày. Nếu nằm giữa hai cỡ, ưu tiên cỡ lớn hơn để có khoảng trống ở mũi giày.",["EU 38 – 39","24 – 24,5 cm"],["EU 40 – 41","25 – 26 cm"],["EU 42 – 43","26,5 – 27,5 cm"]],
 ["Chăm sóc giày","Lau bề mặt bằng khăn ẩm, tháo lót và để giày khô tự nhiên trong bóng râm. Tránh máy sấy và chất tẩy."],
 ["Tìm đôi vừa chân","Gửi chiều dài bàn chân và cỡ giày bạn thường mang để nhận tư vấn.","Tư vấn chọn cỡ"]
 ],
 an:[
 ["An Lakehouse","Nghỉ dưỡng","Phòng","Trải nghiệm","Đặt phòng","stay"],
 ["Mỗi phòng một góc hồ.","Ba gian phòng nhìn ra bến thuyền. Giá mỗi đêm đã bao gồm bữa sáng và xe đạp.",["Hiên Gỗ","28 m² · Hai người. Cửa kính nhìn ra cầu gỗ. Từ 1.450.000 đ."],["Dưới Tán Cây","36 m² · Hai người. Bồn tắm và hiên riêng sát rừng. Từ 1.850.000 đ."],["Nhà Bên Bến","62 m² · Bốn người. Hai phòng ngủ và bếp rộng. Từ 2.900.000 đ."]],
 ["Một ngày ở An","Sống theo nhịp hồ",["06:30","Cà phê rang mộc và bánh mì nóng ngay tại hiên."],["09:00","Chèo thuyền cùng người hướng dẫn từ bến phía đông."],["17:30","Bữa tối bên lửa với rau vườn và cá nướng."]],
 ["Trước khi đến","An nằm cách trung tâm 35 phút lái xe. Nhắn trước một ngày nếu bạn cần xe đón hoặc có yêu cầu ăn riêng.",["Nhận phòng","Từ 14 giờ, gửi đồ sớm tại nhà chính."],["Trả phòng","Trước 11 giờ ngày trả phòng."],["Đổi ngày","Miễn phí trước ngày đến 7 ngày."]],
 ["Bếp theo mùa","Mỗi sáng, bếp chọn rau từ vườn và viết thực đơn mới. Đặt bàn trước 15 giờ để cùng ăn tối bên hồ."],
 ["Hẹn một ngày ở An","Cho An biết ngày đến, số đêm và số người. Chúng tôi sẽ gửi các lựa chọn phòng còn trống.","Hỏi ngày trống"]
 ],
 mono:[
 ["FORM®","Independent studio","Dự án","Dịch vụ","Hợp tác","studio"],
 ["Dự án chọn lọc","Ba dự án gần đây, từ bao bì in lụa đến hệ thống nhận diện cho một không gian văn hóa.",["Onda Records","Nhận diện và bìa đĩa cho một hãng nhạc độc lập tại Sài Gòn."],["Hạ Press","Dàn trang bộ sách ảnh khổ nhỏ trên giấy tái chế."],["Dune Works","Website và hệ thống trưng bày cho xưởng gốm ở Hội An."]],
 ["Dịch vụ","Từ ý tưởng tới bản in",["01 / Chiến lược","Nghiên cứu người dùng, định vị và giọng nói thương hiệu."],["02 / Thiết kế","Logo, typography, bảng màu và hướng dẫn sử dụng."],["03 / Kỹ thuật số","Website, thiết kế tương tác và thư viện giao diện."]],
 ["Cách hợp tác","Một nhóm nhỏ theo sát mỗi dự án từ buổi phỏng vấn đầu tiên đến khi bàn giao tệp nguồn.",["Tuần 01","Tìm hiểu câu chuyện, mục tiêu và phạm vi."],["Tuần 02 – 03","Phát triển hai hướng thiết kế và thử mẫu."],["Tuần 04","Hoàn thiện, bàn giao và hướng dẫn sử dụng."]],
 ["Xưởng mở ở Quận 3","Chúng tôi dành chiều thứ sáu để xem portfolio và trao đổi về nghề với các nhà thiết kế trẻ. Viết thư để đặt lịch."],
 ["Bạn đang ấp ủ điều gì?","Gửi vài dòng về dự án, thời gian dự kiến và ngân sách để cùng lên kế hoạch.","Gửi brief"]
 ],
 tide:[
 ["Bờ Biển","Nhật ký chuyến đi","Lịch trình","Chi phí","Đặt chỗ","trips"],
 ["Ba ngày dọc bờ cát","Khởi hành sáng thứ sáu. Nhóm nhỏ để có thể dừng lâu hơn ở những nơi bạn thích.",["01 / Làng chài","Rời Sài Gòn, nhận phòng cạnh biển và ghé bến cá lúc chiều muộn."],["02 / Đồi cát","Đi bộ lúc bình minh, ăn trưa ở chợ và dành cả chiều tắm biển."],["03 / Chợ sớm","Cà phê ven đường, mua quà ở chợ địa phương và trở về trước tối."]],
 ["Chi phí","2.450.000 đ / người",["Di chuyển","Xe khứ hồi từ Sài Gòn và xe đi đồi cát."],["Lưu trú","Hai đêm phòng đôi, bao gồm hai bữa sáng."],["Tự túc","Bữa chính, đồ uống và các hoạt động ngoài lịch trình."]],
 ["Mang theo gì?","Để vali lớn ở nhà. Một ba lô gọn là đủ cho ba ngày sát biển.",["Ra nắng","Mũ rộng vành, kính mát, kem chống nắng."],["Xuống nước","Đồ bơi, khăn nhanh khô, túi chống nước."],["Đường cát","Dép quai hậu và chai nước cá nhân."]],
 ["Ghé quán ven bờ","Buổi sáng ở Mũi Né bắt đầu với bánh căn và một ly cà phê đá. Nhớ chừa chỗ cho đĩa bánh quai vạc ở chợ."],
 ["Đi cùng tụi mình","Gửi số người và ngày muốn khởi hành để nhận lịch xe và danh sách phòng.","Xem chỗ trống"]
 ],
 peak:[
 ["NORTHLINE","Trail collective","Lịch trình","Chuẩn bị","Đăng ký","hike"],
 ["Ngày lên đường","Tuyến vòng dài 12 km. Đoàn chia thành ba nhóm nhỏ theo tốc độ và luôn có người dẫn đường.",["04:30 / Tập trung","Nhận số đeo ở trại chính, kiểm tra đèn và nghe phổ biến tuyến."],["05:10 / Vào rừng","Vượt đoạn dốc đầu tiên, nghỉ chân ở trạm nước km 4."],["08:00 / Sống núi","Ăn sáng trên đỉnh trước khi quay về theo đường sườn tây."]],
 ["Hành trang","Trước giờ xuất phát",["Bắt buộc","Giày bám đường, đèn đội đầu và áo khoác gió."],["Nước và thức ăn","Bình nước cá nhân, đồ ăn nhẹ và túi đựng rác."],["Nhận số","Mang giấy tờ tùy thân đến quầy trước 04:45."]],
 ["Thông tin giải","Lệ phí bao gồm người dẫn đường, bữa sáng tại đỉnh và xe đưa đón từ trung tâm.",["Mở đăng ký","01.03 – 10.04.2027 hoặc khi đủ 60 người."],["Phí tham gia","680.000 đ mỗi người."],["Thời tiết","Lịch thay thế được gửi qua email nếu hoãn."]],
 ["Sau vạch đích","Đổi số đeo lấy một bản in bản đồ đường chạy. Ảnh trên tuyến được gửi cho từng nhóm sau ba ngày."],
 ["Gặp nhau ở trại","Gửi họ tên và cự ly bạn thường chạy. Ban tổ chức sẽ gửi hướng dẫn đăng ký.","Nhận thông tin"]
 ]
};
// A pre-localization draft may contain both original layers and handwritten copy.
// Recognize only exact matches to the same template, layer kind, zone and name.
function upgradeTemplate21(q){
 if(!q||q.template21||!q.slug||!sites.some(([k])=>k===q.slug))return;
 const base=sourceSite21(q.slug);
 const signature=x=>JSON.stringify([x.zone,x.type,x.name,x.text,x.panel]);
 const same=new Set(base.items.map(signature));
 for(const x of q.items)if(!x.template21&&same.has(signature(x))){
  x.template21=true;if(x.text)x.original21=x.text
 }
 q.template21={title:base.title,description:base.description}
}
function makeSite(key){
 const q=sourceSite21(key);
 q.template21={title:q.title,description:q.description};
 for(const x of q.items){
  x.template21=true;
  if(x.text)x.original21=x.text
 }
 return q
}
function sourceSite21(key){
 if(typeof sixSites!=='undefined'&&(sixSites.some(s=>s[0]===key)||edition12.some(s=>s[0]===key)||Object.hasOwn(db14,key)||edition13.some(s=>s[0]===key)))return sixSite(key);
 if(typeof storySites!=='undefined'&&storySites.some(s=>s[0]===key))return storySite(key);
 if(typeof artSites!=='undefined'&&artSites.some(s=>s[0]===key))return artSite(key);
 if(typeof freshSites!=='undefined'&&freshSites.some(s=>s[0]===key))return freshSite(key);
 if(collection.some(s=>s[0]===key))return newSite(key);
 const spec=sites.find(s=>s[0]===key),q=empty(),[paper,ink,accent]=spec[5], [head,cards,facts,guide,note,end]=copybook[key], [brand,tag,nav1,nav2,cta,mail]=head;
 const serif=["an","tide"].includes(key),font=serif?"VSerif":"VB",white="#ffffff",mid={align:"center"},bold={weight:800};
 const fx={an:"iris",mono:"swing",tide:"split",peak:"wipe",drift:"depth"}[key];
 const link=x=>"#layer-"+x.id;
 q.title=spec[1];q.palette=[paper,ink,accent];q.description=cards[1];q.slug=key;
 q.sections=[{bg:paper,heights:[78,64,68]},{bg:paper,heights:[0,0,0]},{bg:ink,heights:[194,160,232]}];
 let offset=0,phone=0,band="",z=0;
 const coords=([x,y,w,h,size=14],dy)=>({x,y:y+dy,w,h,size});
 function put(text,D,M,props={}){
   const d=coords(D,offset),m=coords(M,phone),type=props.type||"text",role=props.role||type;
   const a=create({name:text.slice(0,38)||"Khối",text,type,role,fg:ink,align:"left",w:d.w,h:d.h,size:d.size,auto:true,...props},z,d.x,d.y);
   if(band)a.band=band;
   a.over[2]=m;
   a.over[1]={x:d.x*.64,y:d.y*.64,w:d.w*.64,h:d.h*.64,size:Math.round(m.size+(d.size-m.size)*.467)};
   if(type==="button")a.over[1].h=Math.max(42,a.over[1].h);
   q.items.push(a);return a;
 }
 const text=(s,d,m,o)=>put(s,d,m,{role:"copy",...o});
 const label=(s,d,m,o)=>put(s,d,m,{role:"label",weight:600,...o});
 const title=(s,d,m,o)=>put(s,d,m,{type:"title",font,level:2,weight:serif?600:800,...o});

 const rect=(bg,d,m,o)=>put("",d,m,{bg,type:"shape",...o});
 function photo(src,d,m,o={}){
   const a=put({lake:"Nhà ven hồ",sun:"Đồi trong sương sớm",peak:"Đỉnh núi",sand:"Đồi cát",sea:"Sóng biển"}[src],d,m,{type:"image",...o});
   a.src=Object.keys(q.files).find(id=>q.files[id]===DATA.pics[src])||a.id;q.files[a.src]=DATA.pics[src];return a
 }
 function block(name,h,m,bg=paper){
   z=1;offset=q.sections[1].heights[0];phone=q.sections[1].heights[2];band=id();
   q.sections[1].heights=[offset+h,(offset+h)*.64,phone+m];
   return rect(bg,[0,0,1200,h],[0,0,390,m],{name,backdrop:true,full:true,lock:true})
 }
 const right={align:"right"};
 const scene=(key,name,D,M,fg=ink,o={})=>put("",D,M,{name,type:"shape",role:"panel",panel:key,auto:false,fg,...o});
 const mast=(s,D,M,opts={})=>title(s,D,M,{level:1,tracking:-.065,leading:1.02,auto:false,...opts});
 const line=(D,M,fg=ink,o={})=>rect(fg,D,M,{opacity:35,reveal:"wipe",...o});
 const print=(s,D,M,o={})=>label(s,D,M,{font:"monospace",tracking:.015,...o});
 const mailto="mailto:"+mail+"@example.com";
 const solid=(s,D,M,href,bg=ink,fg=paper,o={})=>put(s,D,M,{href,bg,fg,type:"button",weight:600,radius:key==="an"?99:0,align:"center",hover:"lift",press:"ripple",...o});
 const hidden=[0,0,1,1,12];
 const headerColor=key==="drift"?accent:key==="mono"?ink:paper;
 const headerInk=key==="mono"?paper:ink;
 q.sections[0].bg=headerColor;
 const navLink=(s,x,w)=>label(s,[x,12,w,52,14],hidden,{fg:headerInk,desktopOnly:true,tracking:0,...mid,hover:"lift"});
 let nav,navB;
 if(key==="an"){
  nav=navLink(nav1,26,129);navB=navLink(nav2,174,160);
  title(brand,[410,4,380,65,27],[6,12,171,41,17],{href:"#header",...mid});
  label("ĐÀ LẠT",[835,14,119,46,12],hidden,{desktopOnly:true});
 }else{
  title(brand,[41,4,236,64,key==="drift"?35:24],[17,9,167,49,key==="drift"?26:19],{href:"#header",fg:headerInk});
  const center=key==="mono"?284:key==="peak"?613:435;
  nav=navLink(nav1,center,140);navB=navLink(nav2,center+150,153);
  if(key==="mono")print("SGN     /     VN",[716,10,216,52,15],hidden,{fg:headerInk,desktopOnly:true});
  if(key==="peak")print("TRAIL COLLECTIVE",[344,10,230,54,13],hidden,{fg:accent,desktopOnly:true});
 }
 put("☰",[920,19,42,42,22],[183,12,44,44,22],{name:"Mở menu",type:"button",action:"nav",mobileOnly:true,align:"center",fg:headerInk});
 solid(cta+"  ↗",[984,13,174,48,15],[231,11,138,46,14],"#footer",key==="peak"?accent:headerInk,headerColor,{radius:key==="tide"?3:key==="an"?95:0});
 if(key==="drift"){
  block("Drift 01",600,603,accent);
  rect(ink,[43,0,1114,2],[20,0,347,2]);
  print("01 / MIDNIGHT",[46,15,390,31,15],[21,13,169,24,12]);
  print("GIÀY CHẠY BỘ / ROAD",[713,15,438,31,15],[190,13,177,24,12],right);
  scene("origdrift","Vạch đường chạy",[0,0,1200,586],[0,17,390,538],ink,{full:true});
  mast("DRIFT 01",[14,47,1172,289,228],[5,60,380,106,77],{...mid,tracking:-.049,motion:"up"});
  rect("",[338,451,532,55],[44,373,298,47],{gradient:"radial-gradient(ellipse closest-side,#2b455975,transparent)",opacity:76});
  const model=put("Drift Midnight • Kéo để xoay",[270,0,658,591],[4,72,382,400],{type:"model",motion:"showcase",speed:24,time:4600,power:42,turn:3,yaw:7,pitch:20,quality:2,poster:true});
  q.poster=DATA.poster;model.src=model.id;q.files[model.id]=DATA.shoe;
  label("268 g   /   EU 42",[47,448,262,31,13],[19,434,167,30,12]);
  put("1.890.000 đ",[44,486,297,57,33],[19,477,169,47,23],bold);
  print("360°   /   KÉO ĐỂ XOAY",[869,448,280,31,14],[196,434,172,30,12],right);
  const buy=solid("Chọn cỡ  ↘",[935,496,215,58,17],[208,479,160,51,16],"#body",ink,white);
  // The nine slanted registration ticks are individually editable.
  for(let i=0;i<9;i++)rect(ink,[915+i*25,565,14,18],[205+i*18,552,9,15],{angle:20,opacity:100-i*9});
  const intro=block("Cấu tạo",610,827,ink);
  nav.href=link(intro);
  title(cards[0],[46,43,1108,92,52],[20,20,351,95,32],{fg:paper,reveal:"depth"});
  text(cards[1],[48,148,566,82,18],[21,119,347,93,15],{fg:paper,reveal:"rise"});
  scene("origsole","Bản vẽ đế giày",[42,247,555,265],[16,221,358,146],accent,{reveal:"wipe"});
  print("01 / 03    VÂN ĐẾ",[48,521,484,42,13],[21,378,348,25,12],{fg:paper,reveal:"rise"});
  cards.slice(2).forEach(([name,desc],i)=>{
    let d=197+i*124,m=429+i*126;
    line([648,d,498,1],[21,m,348,1],paper);
    print('0'+(i+1),[651,d+15,61,42,17],[21,m+9,42,40,15],{fg:accent,reveal:"pan"});
    title(name,[723,d+13,415,44,24],[67,m+9,296,43,20],{fg:paper,level:3,reveal:"pan"});
    text(desc,[723,d+59,408,56,16],[67,m+54,300,61,14],{fg:paper,reveal:"rise"});
  });
  block("Thông số",339,533);
  title(facts[1],[48,26,835,85,44],[21,10,331,76,30],{reveal:"rise"});
  print("DR–01  /  2027",[886,36,259,62,15],[21,91,344,39,12],{...right,fg:"#ae370f"});
  facts.slice(2).forEach(([name,desc],i)=>{
   const x=49+i*373,m=151+i*118;
   rect(ink,[x,137,343,3],[22,m,344,2],{reveal:"wipe"});
   title(name,[x,161,339,49,22],[21,m+9,341,41,19],{level:3,reveal:"pan"});
   text(desc,[x,221,332,70,17],[21,m+53,347,57,15],{reveal:"rise"});
  });
  const sizes=block("Chọn cỡ",464,700,accent);navB.href=buy.href=link(sizes);
  title("Chọn cỡ EU",[46,35,401,92,48],[21,17,347,74,33],{reveal:"rise"});
  put("38\n39\n40\n41\n42\n43",[482,54,659,60,17],[20,109,350,55,16],{type:"button",action:"sizes",name:"Chọn cỡ giày",accent:ink,bg:accent,fg:ink});
  text("Chọn cỡ để điền sẵn vào email tư vấn.",[483,120,633,48,15],[21,171,347,64,14]);
  title(guide[0],[48,207,381,74,26],[21,253,348,62,24],{reveal:"wipe"});
  text(guide[1],[48,288,366,128,17],[21,317,347,93,15],{reveal:"rise"});
  guide.slice(2).forEach(([name,desc],i)=>{
    const y=208+i*68,m=447+i*71;
    line([483,y,652,1],[21,m,347,1]);
    label(name,[483,y+9,254,46,18],[21,m+9,158,45,15],{reveal:"pan"});
    text(desc,[742,y+9,389,46,18],[190,m+9,177,45,15],right);
  });
 }else if(key==="an"){
  block("Ánh sáng",612,610);
  photo("lake",[0,0,1200,612],[0,0,390,610],{full:true,stretch:true,crop:68,cropY:49});
  scene("origsky","Sương hồ và đàn chim",[0,0,1200,612],[0,0,390,610],white,{full:true,stretch:true});
  mast("Ở bên hồ.",[48,292,974,211,116],[17,286,357,101,57],{fg:paper,tracking:-.038,motion:"up"});
  text("Một căn nhà gỗ, ba gian phòng và rừng thông trải dài đến tận bến thuyền.",[55,508,555,68,18],[20,391,349,85,16],{fg:white});
  scene("orighour","Đổi ánh sáng",[888,518,254,53],[20,500,262,48],paper);
  let rooms=block("Ba gian phòng",745,1055);
  nav.href=link(rooms);
  label("AN    /    01",[48,46,343,42,13],[21,30,348,31,12],{fg:accent});
  title(cards[0],[48,101,984,97,50],[20,74,348,86,32],{reveal:"rise"});
  text(cards[1],[51,224,475,102,18],[21,177,347,98,16],{reveal:"rise"});
  photo("sun",[648,79,499,456],[22,286,346,272],{crop:31,radius:5,reveal:"iris"});
  cards.slice(2).forEach(([name,desc],i)=>{
    const y=339+i*116,m=588+i*142;
    line([50,y,517,1],[21,m,348,1]);
    title(name,[50,y+8,512,46,23],[20,m+9,350,47,21],{reveal:"rise",level:3});
    text(desc,[50,y+55,508,53,15],[21,m+61,346,68,14],{reveal:"rise"});
  });
  print("ĐÀ LẠT    /    SỚM TINH MƠ",[651,546,494,44,13],hidden,{...right,fg:accent,desktopOnly:true});
  block("Tính tiền phòng",289,432,"#e4e6d4");
  title("Một kỳ nghỉ nhỏ",[50,19,1000,78,34],[21,28,347,64,25],{reveal:"rise"});
  scene("origrooms","Ước tính tiền phòng",[50,105,1094,139],[21,109,348,256],ink);
  const moments=block("Một ngày bên hồ",575,718,ink);navB.href=link(moments);
  photo("lake",[62,47,372,469],[21,18,348,232],{crop:11,cropY:65,radius:195,reveal:"iris"});
  title(facts[0],[504,55,639,94,45],[21,266,348,77,30],{fg:paper,reveal:"rise"});
  facts.slice(2).forEach(([when,desc],i)=>{
    const y=186+i*109,m=364+i*107;
    title(when,[509,y,144,74,24],[21,m,89,63,18],{reveal:"rise",fg:"#d0d7a3",level:3});
    text(desc,[670,y,462,74,17],[110,m,256,93,15],{reveal:"pan",fg:paper});
    line([508,y+87,630,1],[21,m+98,348,1],paper);
  });
  block("Ngày đến",480,590);
  title(guide[0],[143,44,914,88,44],[20,30,350,72,28],{...mid,reveal:"rise"});
  text(guide[1],[241,151,717,99,17],[21,110,347,120,15],mid);
  guide.slice(2).forEach(([name,desc],i)=>{
    const x=64+i*366,m=252+i*107;
    title(name,[x,280,314,62,24],[20,m,350,40,21],{...mid,fg:accent,level:3,reveal:"rise"});
    text(desc,[x,347,314,66,16],[21,m+45,347,51,14],mid);
  });
 }else if(key==="mono"){
  block("Ấn phẩm",633,637,ink);
  mast("FORM OFFICE",[24,0,1152,197,152],[11,6,368,72,49],{fg:paper,...mid,motion:"up"});
  scene("origprint","Bản in tương tác",[40,198,1120,369],[17,80,356,146],ink);
  print("BẤM ĐỂ ĐỔI MÀU MỰC",[42,578,470,40,14],[18,231,344,32,13],{fg:paper});
  print("01 — 03     /     IN THỬ",[670,578,487,40,14],hidden,{...right,fg:paper,desktopOnly:true});
  title("Thiết kế.\nIn. Thử lại.",hidden,[18,317,353,155,46],{fg:paper,mobileOnly:true});
  text(cards[1],hidden,[22,501,341,110,16],{fg:paper,mobileOnly:true});
  const portfolio=block("Dự án",632,715);nav.href=link(portfolio);
  title(cards[0],[42,45,563,80,42],[19,28,352,64,28],{reveal:"swing"});
  text(cards[1],[666,41,477,95,17],hidden,{desktopOnly:true});
  cards.slice(2).forEach(([name,desc],i)=>{
    const y=162+i*146,m=123+i*186;
    line([42,y,1114,2],[20,m,350,2],ink,{opacity:99});
    print("0"+(i+1),[42,y+19,70,42,16],[20,m+13,42,42,14],{fg:accent});
    title(name,[122,y+16,505,106,50],[67,m+10,303,65,29],{reveal:"pan",level:3});
    text(desc,[668,y+21,469,96,18],[68,m+81,294,80,15],{reveal:"rise"});
  });
  const process=block("Dịch vụ",657,756,"#f6ce73");navB.href=link(process);
  title("Từ ý tưởng",[44,23,1131,161,110],[19,14,352,83,45],{tracking:-.066,reveal:"wipe"});
  title("tới bản in.",[45,188,1102,161,110],[18,102,350,91,44],{...right,font:"VSerif",weight:600,tracking:-.068,reveal:"pan"});
  facts.slice(2).forEach(([name,desc],i)=>{
    const x=45+i*378,m=238+i*163;
    rect(ink,[x,402,341,9],[21,m,347,5],{reveal:"wipe"});
    title(name,[x,430,344,76,23],[20,m+15,350,54,20],{level:3,reveal:"rise"});
    text(desc,[x,520,327,89,17],[21,m+77,347,68,15]);
  });
  block(guide[0],555,663,ink);
  title(guide[0],[43,39,1122,123,70],[19,23,352,90,36],{fg:paper,reveal:"rise"});
  text(guide[1],[48,188,503,157,19],[21,114,347,103,15],{fg:paper});
  guide.slice(2).forEach(([name,desc],i)=>{
    let y=164+i*121,m=252+i*124;
    line([605,y,546,1],[21,m,347,1],paper);
    print(name,[606,y+10,518,42,18],[21,m+6,347,34,15],{fg:"#ffad82"});
    text(desc,[606,y+58,518,52,16],[21,m+44,347,63,15],{fg:paper,reveal:"rise"});
  });
 }else if(key==="tide"){
  block("Tấm bưu thiếp",646,665);
  photo("sea",[37,10,1126,578],[16,9,358,602],{crop:65,cropY:64});
  rect(paper,[93,57,274,34],[37,35,237,36]);
  print("SÀI GÒN  →  MŨI NÉ",[104,58,247,32,16],[47,37,216,31,13]);
  scene("origpost","Dấu bưu điện",[862,45,277,206],[194,222,160,136],accent,{angle:-14});
  mast("Đi trốn!",[76,123,695,235,141],[33,91,330,114,68],{tracking:-.038,motion:"up"});
  rect(paper,[92,377,483,163],[37,391,314,164],{angle:0});
  text("Ba ngày dọc bờ cát, từ xóm chài đến chợ sớm. Để lại một chỗ trống trong ba lô cho quà mang về.",[110,392,443,135,17],[53,402,282,143,15]);
  scene("origwaves","Ba đợt sóng",[0,568,1200,78],[0,588,390,64],ink,{full:true});
  const intro=block("Lịch trình",1041,1246);nav.href=link(intro);
  title(cards[0],[41,55,1118,94,53],[19,30,350,79,29],{reveal:"rise"});
  text(cards[1],[43,162,666,94,18],[21,123,347,89,15]);
  cards.slice(2).forEach(([name,desc],i)=>{
    const y=290+i*241,m=243+i*329,flip=i===1;
    const x=flip?55:617;
    photo(["sea","sand","sun"][i],[flip?635:48,y,501,217],[21,m,348,166],{cropY:i===0?73:57,reveal:i===1?"curtain":"split"});
    title(name,[x,y+13,506,70,31],[21,m+175,349,61,23],{level:3,reveal:"pan",fg:accent});
    text(desc,[x,y+88,449,95,17],[21,m+236,347,76,15],{reveal:"rise"});
  });
  const cost=block("Chi phí",537,756,ink);navB.href=link(cost);
  print(facts[0].toUpperCase(),[49,39,456,37,15],[21,18,344,32,13],{fg:paper});
  title(facts[1],[44,86,1106,135,78],[19,57,352,62,26],{fg:paper,reveal:"rise"});
  scene("origtrip","Tính tiền nhóm",[52,230,1092,150],[21,147,348,138],paper);
  facts.slice(2).forEach(([name,desc],i)=>{
    const x=49+i*372,m=320+i*133;
    title(name,[x,382,328,51,21],[21,m,347,54,21],{fg:paper,level:3,reveal:"rise"});
    text(desc,[x,437,323,76,15],[21,m+58,347,59,14],{fg:paper});
  });
  block(guide[0],529,630);
  title(guide[0],[52,55,886,97,51],[20,26,349,77,29],{reveal:"rise"});
  text(guide[1],[55,192,433,150,18],[21,116,347,89,15]);
  guide.slice(2).forEach(([name,desc],i)=>{
    const y=151+i*110,m=243+i*115;
    line([545,y,600,2],[21,m,347,1]);
    title(name,[546,y+12,594,46,21],[21,m+8,348,45,19],{level:3,reveal:"rise"});
    text(desc,[546,y+60,594,41,16],[21,m+57,347,45,14]);
  });
 }else{
  block("Đường chạy",651,625);
  photo("peak",[0,0,1200,651],[0,0,390,625],{full:true,stretch:true,crop:54,cropY:45});
  rect("#08140f",[0,0,1200,651],[0,0,390,625],{full:true,stretch:true,opacity:44});
  print("ĐÀ LẠT    /    18.04.2027",[41,20,572,35,16],[20,19,345,26,14],{fg:accent});
  print("ĐỘ CAO TÍCH LŨY    +640 M",[684,20,464,35,16],[20,166,342,32,13],{fg:white,...right});
  mast("RIDGE 12K",[31,61,1138,214,161],[12,60,367,95,59],{tracking:-.045,fg:accent,motion:"up",...mid});
  scene("origtrail","Chọn mốc trên đường chạy",[0,280,1200,371],[0,238,390,387],accent,{full:true});
  const intro=block("Lịch trình",579,816,accent);nav.href=link(intro);
  title(cards[0],[42,28,1106,124,66],[19,25,350,77,32],{fg:paper,reveal:"wipe"});
  text(cards[1],[49,207,379,179,19],[21,116,347,122,16],{fg:paper});
  cards.slice(2).forEach(([name,desc],i)=>{
   const y=152+i*132,m=270+i*171;
   rect(paper,[482,y,668,2],[21,m,347,2],{reveal:"wipe"});
   title(name,[483,y+9,659,54,27],[21,m+10,348,55,21],{role:"title",level:3,reveal:"pan",fg:paper});
   text(desc,[483,y+65,628,63,17],[21,m+65,347,86,15],{reveal:"rise",fg:paper});
  });
  const prep=block("Hành trang",623,859);navB.href=link(prep);
  photo("sun",[41,44,428,532],[20,27,350,257],{crop:52,reveal:"split"});
  print(facts[0].toUpperCase(),[523,45,625,37,15],[21,301,347,35,13],{fg:accent});
  title(facts[1],[516,90,648,96,46],[19,348,351,73,27],{reveal:"rise"});
  facts.slice(2).forEach(([name,desc],i)=>{
   const y=214+i*118,m=438+i*127;
   line([521,y,623,1],[21,m,347,1],ink);
   title(name,[522,y+11,611,47,23],[21,m+12,347,46,19],{level:3,reveal:"pan",fg:accent});
   text(desc,[522,y+61,612,48,16],[21,m+63,347,53,15],{reveal:"rise"});
  });
  block(guide[0],462,659,"#ecefe7");
  title(guide[0],[45,39,741,101,52],[20,27,349,71,29],{fg:paper,reveal:"rise"});
  text(guide[1],[49,158,681,96,18],[21,116,347,107,15],{fg:paper});
  guide.slice(2).forEach(([name,desc],i)=>{
    const x=47+i*374,m=242+i*131;
    rect(paper,[x,275,341,6],[21,m,347,5],{reveal:"wipe"});
    title(name,[x,295,333,47,22],[21,m+11,348,47,20],{fg:paper,level:3});
    text(desc,[x,349,320,87,16],[21,m+58,347,63,14],{fg:paper,reveal:"rise"});
  });
 }
 const centerFooter=key==="an"||key==="tide";
 const noteBg=key==="mono"?"#cad3f8":key==="tide"?"#ffd3ad":key==="peak"?accent:paper;
 const noteInk=key==="peak"?paper:ink;
 block(note[0],centerFooter?320:280,315,noteBg);
 if(centerFooter){
   title(note[0],[112,30,974,98,43],[21,25,348,78,26],{...mid,reveal:fx});
   text(note[1],[258,148,684,116,18],[21,115,347,155,15],mid);
 }else{
  print("04   /   "+tag.toUpperCase(),[47,50,364,43,15],[21,28,347,34,12],{fg:noteInk});
  title(note[0],[422,42,717,75,34],[20,70,350,74,25],{fg:noteInk,reveal:"curtain"});
  text(note[1],[424,131,650,100,17],[21,154,348,113,15],{fg:noteInk,reveal:"rise"});
 }
 block("Liên hệ",centerFooter?426:328,389,ink);
 title(end[0],centerFooter?[45,43,1108,115,58]:[47,42,893,104,51],[20,36,350,104,30],{fg:paper,reveal:"rise",...(centerFooter?mid:{})});
 text(end[1],centerFooter?[250,164,699,102,18]:[49,157,649,112,18],[21,152,347,99,15],{fg:paper,...(centerFooter?mid:{})});
 solid(end[2]+"   ↗",centerFooter?[481,294,239,61,16]:[886,170,253,60,16],centerFooter?[86,282,218,56,15]:[21,282,227,56,15],mailto,key==="peak"?accent:paper,key==="peak"?paper:ink,{press:key==="mono"?"spark":"ripple"});
 z=2;band="";offset=phone=0;
 if(key==="tide"){
   scene("origwaves","Mực in",[0,1,1200,28],[0,1,390,14],paper,{full:true});
 }else if(key==="mono"){
   ["#ff5826","#cad3f8","#fed57e"].forEach((color,i)=>rect(color,[400*i,0,400,8],[130*i,0,130,6],{reveal:"wipe"}));
 }else if(key==="peak"){
   for(let i=0;i<16;i++)rect(paper,[46+i*69,0,2,i%5===0?24:10],[20+i*23,0,2,i%5===0?14:7],{opacity:58});
 }else line([46,0,1108,1],[20,0,350,1],paper,{reveal:"none"});
 title(brand,key==="an"?[401,21,398,75,30]:[46,38,380,65,25],[19,17,350,54,20],{fg:paper,href:"#header",...(key==="an"?mid:{})});
 text(mail+"@example.com",[47,107,438,47,16],[21,75,348,41,15],{fg:paper,href:mailto});
 put("Về đầu trang  ↑",[886,47,261,51,16],[21,127,348,48,15],{...right,fg:paper,href:"#header"});
 print("© 2027   /   "+tag.toUpperCase(),[591,113,556,40,14],[20,179,350,33,12],{...right,fg:paper});
 return q
}
