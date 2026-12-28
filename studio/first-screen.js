// Each template has its own reading order. Bands remain editable in Studio.
function editionBody({i,key,q,brand,genre,motif,paper,ink,accent,hit,contact,mail,cta,nav1,nav2,put,head,label,button,shape,graphic,mid,right,round,block,href,headline,body,go,h1,h2,entries,details,outro,note}){
 const light="#fffdf5",black="#151515",mono={font:"monospace",tracking:.04},serif={font:"VSerif",weight:600},none=[0,0,1,1];
 const photo=(id,alt,D,M,opts={})=>{
  const x=put(alt,D,M,{type:"image",role:"image",auto:false,...opts});
  x.src=x.id;q.files[x.src]=DATA.pics[id];return x
 };
 const panel=(name,D,M,bg="",fg=ink,o={})=>put("",D,M,{name,type:"shape",panel:name,role:"panel",bg,fg,auto:false,...o});
 const rule=(y,m,fg=ink)=>shape(fg,[50,y,1100,1],[19,m,352,1],{opacity:37,reveal:"wipe"});
 const text=(a,d,m,o)=>put(a,d,m,{reveal:"rise",...o});
 const wTitle=(a,y,m,o)=>head(a,[50,y,1100,97,54],[20,m,350,94,31],{reveal:"rise",...o});
 const btn=(a,d,m,l=contact,bg=ink,fg=paper,o)=>button(a,d,m,l,bg,fg,{...o});
 let first,second;
 // List, timetable, caption and portfolio treatments, all using real text layers.
 function ledger(name,title,items,bg,fg,style=0){
   const end=block(name,style===1?492:538,615,bg);
   if(style===1){
    head(title,[49,39,389,189,44],[20,20,351,99,31],{fg,reveal:"rise"});
    shape(fg,[459,42,1,403],none,{desktopOnly:true,opacity:30});
   }else wTitle(title,23,18,{fg,...(style===2?mid:{})});
   items.forEach((entry,j)=>{
     const [t,desc,n]=entry.split("|");
     const x=style===1?500:51,y=style===1?44+j*136:142+j*125,b=137+j*151;
     shape(fg,[x,y,1149-x,1],[20,b,350,1],{opacity:30,reveal:"wipe"});
     if(style===2){
       label(n,[51,y+12,226,89,29],[21,b+11,106,43,19],{fg,...mono,reveal:"pan"});
       head(t,[292,y+10,383,92,29],[138,b+11,229,48,20],{fg,reveal:"rise",level:3});
       text(desc,[705,y+13,440,90,17],[21,b+61,348,73,15],{fg})
     }else{
       head(t,[x,y+9,style===1?393:669,52,style===1?23:29],[20,b+9,203,53,20],{fg,level:3,reveal:"pan"});
       label(n,[906,y+9,243,53,18],[228,b+10,141,51,14],{fg,...right,tracking:0});
       text(desc,[x,y+64,1149-x,49,16],[20,b+65,349,70,15],{fg})
     }
   });return end
 }
 function notes(name,title,list,bg=ink,fg=paper,style=0){
   const a=block(name,style===1?546:458,649,bg);
   wTitle(title,25,20,{fg,...(style===2?mid:{})});
   list.forEach((s,j)=>{
     const [t,d,n]=s.split("|"),x=51+374*j,y=style===1?133+j*53:151,m=141+j*160;
     shape(fg,[x,y,342,style===2?1:3],[21,m,348,1],{opacity:48,reveal:"wipe"});
     label(n,[x,y+13,336,60,style===2?31:21],[21,m+13,324,27,14],{fg,tracking:0,reveal:"rise",...(style===2?mid:{})});
     head(t,[x,y+83,335,58,25],[20,m+44,346,40,21],{fg,level:3,reveal:"rise",...(style===2?mid:{})});
     text(d,[x,y+158,333,93,16],[21,m+89,344,60,14],{fg,...(style===2?mid:{})})
   });return a
 }
 function invitation(title=outro,sub=note,bg=paper,fg=ink){
   block("Liên hệ",292,342,bg);
   rule(1,1,fg);
   head(title,[50,39,786,95,43],[20,20,350,92,30],{fg,reveal:"rise"});
   text(sub,[52,136,687,91,17],[21,115,348,103,15],{fg});
   btn(cta+"  ↗",[872,106,277,60,16],[20,242,258,57,15],contact,fg,bg)
 }
 if(key==="earth"){
   block("Bản đồ địa hình",638,706,ink);
   const map=panel("atlas",[0,0,1200,638],[0,0,390,706],"#224b3d",paper,{full:true,name:"Bản đồ lưu vực · ba trạm"});
   map.render=map.id;q.files[map.id]=DATA.atlasPlate;
   first=block(nav1,507,637);
   label("DỮ LIỆU MẪU     /     TỶ LỆ CHE PHỦ",[50,46,673,40,14],[20,22,350,39,12],mono);
   wTitle("Tán rừng dọc lưu vực",98,68);
   [78,91,47].forEach((n,j)=>{
    const y=227+j*77,m=182+j*145;
    text(["A01    Hồ thượng","B02    Rừng đệm","C03    Cửa sông"][j],[50,y,238,49,18],[20,m,260,42,18],mono);
    shape("#d9e4ce",[299,y+17,737,19],[20,m+61,350,23],{});
    shape(["#53856b","#215846","#a57329"][j],[299,y+17,7.37*n,19],[20,m+61,3.5*n,23],{reveal:"wipe"});
    label(n+"%",[1048,y,101,51,23],[289,m,81,44,21],right)
   });
   second=ledger(nav2,h2,details,ink,paper,1);
   invitation(outro,note,accent,hit)
 }else if(key==="air"){
   block("Affiche · đêm nhạc",626,667);
   panel("edsignal",[0,0,1200,626],[0,0,390,667],"",ink,{full:true,name:"Sóng âm động"});
   head("TẦN SỐ",[36,30,832,163,113],[15,27,359,103,69],{level:1,leading:1,tracking:-.075});
   head("MỞ 08",[657,332,500,157,115],[31,371,340,100,69],{leading:1,...right,tracking:-.072});
   label("17.04\n18.04",[942,23,208,131,45],[10,145,116,78,24],{...mono,...right,leading:1.07});
   label("NHÀ KHO VEN SÔNG\nSÀI GÒN   •   18:30",[49,403,389,75,18],[144,145,234,78,14],{...mono});
   rule(505,478);
   put("Nếp    /    Gió lệch    /    Đường chân trời",[51,532,777,65,25],[20,491,352,48,16],{weight:600});
   btn("Chọn ghế    ↓",[906,531,245,64,20],[20,560,350,67,18],"#second");
   second=block("Vé vào cửa",711,890,ink);
   head("Sơ đồ ghế",[48,34,445,105,58],[20,14,350,73,33],{fg:paper});
   graphic([28,148,446,382],none,{desktopOnly:true,yaw:-4,speed:12});
   put("Vé mẫu để thử đặt chỗ.\nChưa phát sinh thanh toán.",[54,559,398,90,17],[21,769,349,75,15],{fg:accent});
   panel("tickets",[500,35,660,641],[11,93,368,662],"#301f30",accent,{radius:12});
   first=ledger(nav1,h1,entries,accent,ink,2)
 }else if(key==="phone"){
   block("Cấu hình sản phẩm",691,864,"#e5e9f4");
   panel("edluma",[0,0,1200,495],[0,0,390,348],"",ink,{full:true});
   const wordmark=head("VEGA",[10,18,1180,322,247],[4,8,382,151,98],{...mid,level:1,auto:false,leading:1.18,tracking:-.076,fg:"#405cbf"});
   wordmark.over[1].size=158;
   graphic([264,2,677,495],[18,49,354,305],{yaw:146,pitch:12,speed:26,angle:11});
   label("X1 PRO  /  5G",[43,383,220,55,16],[18,296,149,42,12],{...mono});
   label("Kéo để xoay  360°",[946,383,213,55,15],[202,296,175,42,12],{...right});
   panel("phone",[24,483,1152,187],[13,355,364,496],"#ffffff",ink,{radius:16});
   first=notes(nav1,"Bên trong X1 Pro",entries,ink,paper,2);
   second=ledger(nav2,h2,details,paper,ink,1);
   invitation(outro,note,accent,hit)
 }else if(key==="mai"){
   block("Xưởng hình ảnh",638,655);
   head("Mai Anh",[42,0,630,144,92],[17,7,355,91,61],{level:1,tracking:-.077});
   put(body,[705,21,460,106,17],[20,105,350,79,16],{weight:600});
   panel("edart",[0,179,1200,451],[0,199,390,445],"",ink,{full:true,name:"Ba tấm in · chọn để phóng to"});
   first=block(nav1,579,735,"#ffd492");
   wTitle("Vật thể & bìa sách",27,18);
   panel("work",[52,152,570,367],[20,387,350,317]);
   graphic([652,56,505,465],[48,112,294,253],{yaw:0,pitch:3});
   second=ledger(nav2,h2,details,"#eee6ff",ink,1)
 }else if(key==="tram"){
   block("Chọn chỗ trực tiếp",640,746);
   head("Bàn nào còn trống?",[39,13,783,104,55],[19,6,352,78,30],{level:1});
   label("TẦNG 02   /   26 TÚ XƯƠNG",[849,51,304,43,14],[20,98,345,38,12],{...mono,...right});
   panel("eddesk",[40,142,1120,468],[15,150,360,570],"#fffced",ink,{radius:5,name:"Sơ đồ đặt bàn theo ca"});
   first=block(nav1,484,585,"#fffced");
   wTitle(h1,18,12);
   panel("edhours",[46,136,1108,311],[20,113,350,427],"",ink,{name:"Khung giờ trong ngày"});
   second=notes(nav2,h2,details,ink,paper,1);
   invitation()
 }else if(key==="loop"){
   block("Sân thử mã",632,745);
   label("LOOP.JS   /   SANDBOX    v1.4",[37,19,738,44,14],[18,8,354,37,12],{...mono,fg:accent});
   head("Hàng đợi tác vụ",[36,72,1048,92,60],[18,51,351,70,34],{level:1});
   panel("edqueue",[35,191,1130,405],[12,134,366,583],"#1f201f",ink,{name:"Trình chạy ví dụ",radius:9});
   first=block(nav1,538,730,"#20221e");
   wTitle(h1,20,14,{fg:accent});
   entries.forEach((entry,j)=>{
    const [name,d,n]=entry.split("|"),m=134+j*185,y=153+j*114;
    label("0"+(j+1),[49,y,78,82,23],[19,m,51,45,17],{...mono,fg:accent});
    head(name,[166,y,279,82,27],[85,m,261,45,22],{level:3,reveal:"rise"});
    text(d,[481,y,404,82,17],[22,m+52,342,65,15],{fg:ink});
    text(n,[933,y+11,208,60,19],[19,m+121,150,46,16],{...mono,...mid,bg:"#30362a",fg:accent});
   });
   second=block(nav2,448,536);
   wTitle(h2,23,11);
   details.forEach((s,j)=>{
    const [name,d,v]=s.split("|"),y=140+j*88,m=121+j*126;
    rule(y,m,accent);
    label("."+v,[51,y+13,323,58,22],[20,m+9,351,44,19],{...mono,fg:accent});
    text(d,[450,y+16,689,53,17],[20,m+55,350,58,15],{...mono,tracking:0})
   });
   invitation(outro,note,accent,hit)
 }else if(key==="mica"){
   block("Tổng quan",655,790);
   head("Dòng tiền",[50,5,684,82,46],[18,8,354,63,33],{level:1});
   label("GIAO DỊCH MẪU   /   VND",[754,22,396,48,14],[18,70,353,35,12],{...right,...mono});
   panel("report",[48,122,784,478],[11,123,368,451],"#1c2436",ink,{radius:11});
   panel("edratio",[856,122,296,478],[11,597,368,171],"#242a3f",ink,{radius:11});
   first=ledger(nav1,"Nguồn đơn hàng",["Tại cửa hàng|Khách thanh toán trực tiếp tại quầy.","Website|Đặt mua trên cửa hàng trực tuyến.","Đối tác|Đơn từ các đối tác phân phối."].map((s,j)=>s+"|"+[56,29,15][j]+"%"),"#202839",ink,1);
   second=ledger(nav2,"Nhật ký đối soát",["Đồng bộ ví|Đã ghi nhận phí dịch vụ trong ngày.|08:15","Kết sổ ca|Số dư tại quầy đã khớp với biên nhận.|15:40","Gửi báo cáo|Đã xuất bảng kê cho nhóm kế toán.|18:00"],paper,ink,2)
 } else if(key==="grid"){
   block("Nhà xuyên gió",590,637);
   photo("grid","Sân trong với giếng trời, gạch thông gió và cầu thang gỗ",[24,15,1152,462],[12,12,366,386],{crop:54,cropY:49});
   panel("edplan",[24,15,1152,462],[12,12,366,386],"",ink,{name:"Bật bản vẽ mặt bằng"});
   head("Nhà xuyên gió",[25,498,707,76,47],[17,419,350,76,35],{level:1});
   label("TÂN BÌNH   /   86 M²    •    2026",[764,517,407,43,14],[20,502,348,42,14],{...right,...mono});
   btn("Các công trình ↓",none,[20,561,199,50,15],"#first",ink,paper,{mobileOnly:true});
   first=block(nav1,565,861,"#d6d4c9");
   head(h1,[47,27,630,91,44],[19,10,356,85,32],{reveal:"rise"});
   graphic([622,47,553,472],[20,100,350,310],{yaw:24,pitch:29,speed:17});
   entries.forEach((s,j)=>{
     const [t,sub,n]=s.split("|"),y=146+j*131,m=431+j*135;
     shape(ink,[48,y,520,1],[20,m,349,1],{reveal:"wipe"});
     head(t,[49,y+10,359,55,24],[20,m+9,250,47,21],{level:3});
     text(n,[416,y+10,151,55,18],[276,m+9,93,47,15],right);
     text(sub,[49,y+67,520,48,16],[20,m+58,348,57,14])
   });
   second=notes(nav2,h2,details,paper,ink,1);
   invitation(outro,note,"#c94e24",light)
 }else if(key==="lo"){
   block("Vệt men · 01",637,638);
   photo("lo","Bình và chén men rêu trong nắng xưởng",[0,0,1200,637],[0,0,390,638],{full:true,crop:54});
   shape("#2d1508",[0,0,1200,637],[0,0,390,638],{opacity:19,full:true});
   label("BÁT TRÀNG    —    MÙA HẠ",[43,31,456,47,14],[20,23,341,45,13],{fg:paper});
   head("Vệt men",[40,83,611,143,105],[17,69,357,96,63],{level:1,fg:paper});
   panel("edpin",[259,244,758,335],[15,206,360,322],"",paper,{name:"Dấu chạm trên tác phẩm"});
   btn("Xem bộ gốm    ↓",[45,532,205,59,16],[19,566,188,50,15],"#first",paper,ink);
   first=block(nav1,602,859);
   graphic([0,38,542,497],[28,13,336,290],{speed:18,yaw:20});
   head(h1,[588,46,566,103,46],[18,321,355,75,32],{reveal:"rise"});
   entries.forEach((s,j)=>{
    const [t,d,n]=s.split("|"),y=173+j*125,m=416+j*137;
    shape(ink,[590,y,552,1],[20,m,349,1],{opacity:42});
    text(t,[590,y+8,323,48,23],[20,m+6,206,47,19],serif);
    label(n,[925,y+9,215,46,16],[231,m+5,137,51,14],right);
    text(d,[590,y+59,547,50,16],[20,m+56,349,70,15])
   });
   second=notes(nav2,h2,details,"#e1d8c9",ink);
   invitation()
 }else if(key==="nau"){
   block("Thực đơn rang",637,731,"#ffd957");
   photo("nau","Phin nhôm và cà phê sữa trong nắng sớm",[346,0,509,637],[80,0,230,385],{crop:49});
   panel("edmark",[255,285,167,167],[12,222,118,118],"",ink,{name:"Dấu xưởng cà phê"});
   head("Nâu",[28,41,316,154,98],[17,391,355,108,66],{leading:1.17,tracking:-.08,level:1,...mid,fg:"#9e2513"});
   head("rang",[866,397,306,164,111],none,{desktopOnly:true,tracking:-.08,...mid,fg:"#9e2513"});
   label("CẦU ĐẤT\n1.550 m",[52,211,260,68,17],[13,11,58,76,11],{...mono});
   put("Cà phê rang mộc\ngửi từ Đà Lạt.",[891,83,277,115,23],[20,506,351,78,22],{...serif,...mid});
   btn("Chọn hạt   ↓",[45,527,244,63,18],[61,623,268,68,19],"#first","#9e2513",light,{radius:3});
   first=block(nav1,618,767,paper);
   wTitle("Chọn gu rang",22,15);
   panel("edroast",[51,158,1098,409],[18,133,354,599],"",ink,{name:"Ba mẻ rang · thử độ đậm"});
   second=block(nav2,608,891,"#9a2915");
   head(h2,[52,36,1087,106,56],[19,23,350,85,31],{fg:paper,reveal:"rise"});
   graphic([760,124,394,442],[75,117,240,254],{speed:21,pitch:9});
   details.forEach((s,j)=>{
    let [t,d,n]=s.split("|"),y=177+j*127,m=396+j*148;
    label(n,[52,y,223,101,29],[19,m,347,44,20],{fg:"#ffda53",...mono});
    text(t+"\n"+d,[297,y,421,106,17],[20,m+50,345,85,16],{fg:paper});
   });
   invitation(outro,note,"#ffd957",ink)
 }else if(key==="may"){
   block("Lời mời",639,760,"#64162d");
   photo("may","Cô dâu chú rể trên đồng cỏ",[359,30,481,567],[56,107,278,394],{radius:239});
   head("Mây",[25,100,329,148,96],[18,5,354,89,54],{fg:paper,level:1,...mid});
   head("& An",[849,322,336,148,87],[16,511,357,95,54],{fg:paper,...mid});
   label("THƯ MỜI",[53,322,258,42,13],none,{fg:"#f9d7ad",...mid,desktopOnly:true,tracking:.27});
   label("VƯỜN NHÀ    •    ĐÀ LẠT",[856,220,326,44,13],[20,611,349,44,12],{fg:paper,...mid});
   panel("edleaf",[86,382,202,178],[216,369,159,160],"","#f4d59f");
   btn("Mở lời mời   ↓",[892,512,249,59,16],[84,671,223,55,15],"#first",paper,ink);
   first=block(nav1,653,728);
   wTitle(h1,42,25,mid);
   put(body,[249,156,701,90,21],[27,130,336,114,16],{...mid,...serif});
   entries.forEach((s,j)=>{
    const [t,d,n]=s.split("|"),y=279+j*104,m=272+j*139;
    label(n,[237,y,201,80,24],[26,m,96,50,18],{fg:accent,tracking:0});
    head(t,[461,y,254,80,26],[128,m,241,50,20],{level:3,reveal:"rise"});
    text(d,[737,y,365,80,17],[26,m+51,340,76,15])
   });
   second=notes(nav2,h2,details,"#ecdcca",ink,2);
   block("Báo khách",327,386);
   panel("edrsvp",[68,23,1064,277],[19,12,352,360],"",ink,{name:"Số khách và xe đưa đón"})
 }else if(key==="bao"){
   block("Ký sự ảnh",586,711);
   label("KÝ SỰ  24     /     BÌNH THUẬN",[39,23,414,42,13],[17,11,350,47,12],{...mono,fg:accent});
   head("Qua miền cát trắng",[31,70,1130,132,94],[16,70,356,125,47],{level:1});
   photo("bao","Sườn cát trong nắng",[35,213,762,346],[16,215,358,271],{crop:74,reveal:"curtain"});
   put(body,[838,237,320,156,20],[18,500,352,97,16],serif);
   label("BÀI & ẢNH    /    GIA LINH",[839,448,321,44,12],[17,615,197,49,11],{...mono,tracking:.01});
   btn("Đọc ký sự   ↓",[839,502,214,52,16],[222,613,149,52,14],"#first",ink,paper);
   first=block(nav1,890,1153);
   rule(4,4);
   head("05 giờ sáng",[43,57,406,99,48],[19,32,353,79,34],{fg:accent,reveal:"rise"});
   text("Lúc tôi đến, mặt trời còn ở phía sau đồi. Chị Năm đã bày xong mấy thúng cá. Chị bảo cứ đứng yên một lát, tôi sẽ nghe được tiếng người gọi nhau ngoài khơi.",[471,61,660,174,20],[20,129,348,205,17],serif);
   photo("sea","Sóng đầu ngày",[44,282,1109,367],[18,371,354,303],{reveal:"iris"});
   text("Từ bến, chúng tôi đi bộ theo con đường cũ. Cát cứ thế len qua từng hàng rào. Đến khúc cua, chị chỉ lên một cành cây. Mùa trước cành ấy còn ngang tầm mắt.",[368,680,780,145,19],[21,716,347,226,17],serif);
   label("02   /   ĐƯỜNG VEN BỜ",[45,698,279,42,13],[20,964,352,47,12],mono);
   second=block(nav2,588,1128,"#e8ddc9");
   wTitle(h2,19,14);
   details.forEach((entry,j)=>{
    const [n,d,t]=entry.split("|"),m=124+j*325,x=42+j*379;
    photo(["sun","sea","sand"][j],n,[x,139,356,219],[20,m,350,166],{reveal:"curtain"});
    head(n,[x,377,352,69,26],[20,m+174,348,62,23],{level:3});
    text(d,[x,451,347,81,16],[21,m+239,347,66,15]);
   })
 }else if(key==="moc"){
   block("Hướng dẫn thở",639,720);
   photo("sun","Bình minh trên đồi",[0,0,1200,639],[0,0,390,720],{full:true});
   shape("#133726",[0,0,1200,639],[0,0,390,720],{opacity:46,full:true});
   panel("edbreath",[0,0,1200,639],[0,0,390,720],"",light,{full:true,name:"Một nhịp thở"});
   first=ledger(nav1,h1,entries,paper,ink,2);
   second=notes(nav2,h2,details,"#34594a",paper,2);
   invitation()
 }else if(key==="type"){
   block("Lớp sắp chữ",614,671,"#f5c53c");
   panel("edpress",[0,0,1200,452],[0,0,390,443],"",ink,{full:true,name:"In thử áp phích"});
   rule(456,451);
   head("Lớp chữ căn bản",[46,484,519,88,39],[18,468,351,68,31],{level:1});
   put(body,[569,479,574,100,17],[21,544,347,95,15]);
   first=notes(nav1,h1,entries,ink,paper,1);
   second=ledger(nav2,h2,details,paper,ink);
   invitation(outro,note,"#f5c53c",ink)
 }
 return [first,second]
}
