const sixSites=[
 ["dive","Tầng lặng","Môi trường","Sứa phát sáng","thủy cung biển sâu lặn sinh vật môi trường đại dương water jellyfish aquarium",["#020617","#defff8","#82f0db"],"Đồ họa"],
 ["mode","Gió mùa","Thời trang","Dải phim","fashion editorial tạp chí áo thời trang portfolio lookbook ảnh bộ sưu tập",["#f7f5ef","#211d1b","#962613"],"Tạp chí"],
 ["lion","Lân Hội","Sự kiện","Trống hội","múa lân tết trung thu đầu lân lễ hội poster festival truyền thống văn hóa",["#ffda57","#231412","#ce240e"],"Đồ họa"],
 ["coach","Sân 90","Thể thao","Sa bàn","bóng đá sân cỏ huấn luyện viên chiến thuật đội bóng tactic sport football soccer",["#0d3129","#f5f4d8","#e9fd5b"],"Tối giản"],
 ["loom","Sợi","Công cụ","Máy dệt","mỹ thuật hoa văn thổ cẩm dệt vải caro đồ họa pixel textile pattern workshop",["#f7cfde","#282594","#ec4a23"],"Đồ họa"],
 ["moon","Pha trăng","Tạp chí","Lịch vẽ","tháng mặt trăng pha trăng nhật ký viết sáng tạo lịch tháng đêm moon journal calendar",["#191522","#fce7b8","#e8b77d"],"Tạp chí"]
];sites.push(...sixSites);
function sixSite(key){
 const [,title,genre,tag,,palette]=sixSites.concat(edition12,edition13,edition14).find(t=>t[0]===key),[base,ink,hot]=palette;
 const p=Object.assign(empty(),{title,slug:key,description:genre+" · "+tag,palette});
 let zone=0,top=0,tiny=0,band;
 const start=(z,h,m,bg=base)=>{zone=z;band=undefined;top=tiny=0;p.sections[z]={bg,heights:[h,h*.64,m]}};
 function put(text,d,m,props={}){
  const [x,y,w,h,size=16]=d,[u,v,a,b,c=14]=m;
  const layer=create({type:"text",role:"copy",name:text.slice(0,52)||tag,fg:ink,text,weight:400,align:"left",auto:true,band,w,h,size,...props},zone,x,top+y);
  layer.over={1:{x:x*.64,y:(top+y)*.64,w:w*.64,h:h*.64,size:size*.64},2:{x:u,y:tiny+v,w:a,h:b,size:c}};
  p.items.push(layer);return layer
 }
 function part(name,h,m,bg=base){
   band=id();const s=p.sections[1];top=s.heights[0];tiny=s.heights[2];s.heights=[top+h,(top+h)*.64,tiny+m];
   const obj=put("",[0,0,1200,h],[0,0,390,m],{type:"shape",role:"shape",auto:false,name,backdrop:true,lock:true,full:true,bg});
   return "#layer-"+obj.id
 }
 function scene(d,m,full=true){
  const layer=put("",d,m,{name:tag,type:"shape",role:"panel",panel:"ex"+key,auto:false,full});
  if(key==="mode"){layer.src=layer.id;p.files[layer.id]=DATA.pics.mode}
 }
 const mid={align:"center"},end={align:"right"},ser={font:"VSerif",weight:500},rev={reveal:"rise"},inv={fg:base},ct={fg:hot};
 const head=(s,d,m,o={})=>put(s,d,m,{type:"title",level:2,role:"title",weight:800,tracking:-.058,...o});
 const tagln=(s,d,m,o={})=>put(s,d,m,{role:"label",font:"monospace",tracking:.045,weight:600,...o});
 const line=(y,my,bg=ink)=>put("",[48,y,1104,1],[18,my,354,1],{type:"shape",name:"Đường kẻ",auto:false,bg,opacity:46});
 if(Object.hasOwn(db14,key))return make14(key,{p,base,ink,hot,part,put,start,head,tagln,line,mid,end,ser,rev,inv,ct});
 if(edition13.some(s=>s[0]===key))return makeEdition13(key,{p,base,ink,hot,part,put,start,head,tagln,line,mid,end,ser,rev,inv,ct});
 if(edition12.some(s=>s[0]===key))return makeEdition12(key,{p,base,ink,hot,part,put,start,head,tagln,line,mid,end,ser,rev,inv,ct});
 const navNames={dive:["THỦY CUNG   /   04","Nhật ký lặn"],mode:["ÁO     /     07","Chất liệu"],lion:["✳  CHỢ LỚN","Lịch diễn"],coach:["SÂN   /   90","Giáo án"],loom:["SỢI   ✳","Bảng màu"],moon:["◐   Pha trăng","Sổ tay"]};
 const [brand,link]=navNames[key],center=["mode","lion"].includes(key);
 start(0,key==="mode"?65:76,60,key==="lion"?ink:base);
 const headerInk=key==="lion"?base:ink;
 put(brand,[40,6,313,53,21],[16,6,165,48,16],{fg:headerInk,weight:800,href:"#header",tracking:-.05});
 if(center)tagln(key==="mode"?"TUYỂN TẬP THU ĐÔNG   /   2026":"ĐÊM RẰM   ✳   18:00 – 21:00",[358,7,484,52,15],[0,0,1,1,1],{...mid,desktopOnly:true,fg:headerInk});
 const nav=put(link+" ↓",[829,6,174,53,16],[183,6,98,48,13],{...end,weight:600,hover:"lift",fg:headerInk});
 put(key==="moon"?"Ghi chú ↘":"Liên hệ ↘",[1023,6,133,53,16],[284,6,89,48,13],{...end,href:"#footer",hover:"lift",weight:600,fg:headerInk});
 start(1,0,0);
 if(key==="dive"){
  part("Bể sứa phát quang",650,590);scene([0,0,1200,650],[0,0,390,590]);
  nav.href=part("Nhật ký lặn",603,688);
  tagln("SỔ TRỰC   /   BỂ SỐ 04",[48,35,610,49,16],[18,17,344,43,13],ct);
  head("Sau lớp kính",[43,98,1110,139,88],[16,66,360,84,46],{...ser,...rev,level:1});
  [["08:15","Mở đèn","Từ góc bể, một vệt xanh lướt qua như nét bút. Tán sứa khép lại rồi mở ra."],["11:30","Đổi dòng","Nước đổi hướng. Những sợi tua mảnh vẽ thêm một quỹ đạo lên nền tối."],["17:45","Tắt nắng","Còn lại ánh đèn dưới đáy. Cả đàn sứa lặng lẽ trôi qua ô cửa cuối cùng."]].forEach(([time,note,desc],i)=>{
    const x=48+380*i,y=175+162*i;
    tagln(time,[x,295,335,38,18],[18,y,91,41,15],ct);
    head(note,[x,350,335,79,33],[104,y,264,44,23],rev);
    put(desc,[x,441,332,129,18],[104,y+51,262,103,15],rev)
  });
  part("Thẻ quan sát",269,360,hot);
  head("Thử lặn sâu hơn.",[46,44,581,160,57],[18,26,352,95,37],{...inv,reveal:"wipe"});
  put("Lên đầu trang, kéo thước độ sâu rồi rê chuột quanh tán sứa. Chạm mặt nước để tạo một vòng sóng.",[674,49,455,152,20],[19,130,345,121,17],inv);
  tagln("TRỞ LẠI BỂ ↑",[676,205,411,40,16],[18,278,343,48,15],{...inv,href:"#header"})
 }
 if(key==="mode"){
  part("Ấn bản 07",778,618);
  head("Gió mùa",[30,0,1140,170,122],[12,0,366,105,65],{...ser,...mid,tracking:-.078,level:1,auto:false});
  scene([39,175,1122,556],[12,110,366,433],false);
  tagln("CHỌN ẢNH   /   01 — 03",[38,735,1120,32,13],[18,551,354,54,12],mid);
  nav.href=part("Bảng chất liệu",609,715,"#272321");
  head("Ba lớp gió.",[46,42,575,178,81],[18,21,350,99,47],{...inv,...ser,reveal:"curtain"});
  put("Một buổi chiều bên bờ kè. Mỗi lớp vải giữ lại một chuyển động khác nhau.",[741,61,406,145,21],[19,139,343,93,16],inv);
  [["01","Len ép","Cầu vai dựng, phom thẳng.","#151516"],["02","Lụa tơ","Tà rộng, rủ theo bước chân.","#bb2613"],["03","Vải xếp ly","Nếp nhỏ đón nắng nghiêng.","#dbbe98"]].forEach(([n,t,d,c],i)=>{
   let y=251+i*107,v=266+i*136;
   line(y,v,base);
   put("",[48,y+26,57,57],[18,v+34,59,59],{type:"shape",auto:false,name:"Mẫu vải "+n,bg:c,reveal:"iris"});
   head(n+"    "+t,[163,y+10,484,87,37],[98,v+8,279,57,25],{...inv,...ser,...rev});
   put(d,[661,y+20,482,65,18],[98,v+65,274,61,15],{...inv,...rev})
  });
  part("Hẹn thử đồ",268,312);tagln("BY APPOINTMENT",[48,20,620,60,16],[18,18,356,48,14]);
  head("Hẹn thử tại xưởng ↗",[41,86,1129,146,77],[15,74,354,176,48],{...ser,href:"mailto:hen@example.com",hover:"lift"})
 }
 if(key==="lion"){
  part("Mặt nạ chuyển động",652,550);scene([0,0,1200,652],[0,0,390,550]);
  nav.href=part("Lịch hội",620,638,hot);
  head("Một đêm ba hồi.",[43,33,1110,160,98],[14,11,357,174,56],{...inv,level:1,reveal:"wipe"});
  [["18:00","Khai hội","Cổng chợ"],["19:15","Lân lên mai hoa","Sân đình"],["20:30","Rước đèn","Hẻm đèn lồng"]].forEach(([time,t,place],i)=>{
    let y=225+i*121,v=196+i*139;line(y,v,base);
    tagln(time,[50,y+15,207,86,32],[18,v+15,85,52,19],inv);
    head(t,[291,y+10,580,99,48],[108,v+10,264,58,24],{...inv,...rev});
    put(place,[891,y+17,254,81,22],[109,v+70,256,44,16],{...inv,weight:600})
  });
  part("Cuống vé",354,338);
  put("",[42,42,1116,268],[14,23,362,289],{type:"shape",name:"Giấy vé",bg:"#fff4d2",auto:false,radius:14});
  tagln("VÉ VÀO CỬA  /  TỰ DO",[86,75,683,55,21],[34,38,319,47,14]);
  head("Gặp nhau ở sân đình!",[83,138,816,108,54],[32,88,318,112,34],{reveal:"rise"});
  tagln("✳   0088",[892,86,233,161,33],[33,221,123,62,19],{...ct,...mid});
  put("In trang ↗",[85,249,196,48,19],[200,220,140,64,17],{weight:800,action:"print",hover:"lift"})
 }
 if(key==="coach"){
  part("Bảng chiến thuật",594,534);scene([0,0,1200,594],[0,0,390,534]);
  nav.href=part("Giáo án sân nhỏ",723,841,ink);
  head("Buổi tập 01",[41,26,835,143,91],[16,12,358,103,51],{...inv,level:1,...rev});
  tagln("03 BÀI   /   45 PHÚT",[835,49,315,90,17],[19,117,340,39,15],{...inv,...end});
  [["Bật tường","10′","Chạy chỗ ngay sau đường chuyền đầu tiên. Cầu thủ ở giữa trả bóng một chạm."],["Đổi cánh","15′","Kéo đối phương sang biên trái, mở đường chuyền chéo tới khoảng trống bên phải."],["Chọc khe","20′","Tiền đạo chờ nhịp xoay người của người chuyền rồi bứt qua khe giữa hai hậu vệ."]].forEach(([name,time,desc],i)=>{
   const y=194+162*i,v=172+209*i;line(y,v,base);
   tagln("0"+(i+1),[45,y+28,104,99,26],[18,v+12,46,54,17],inv);
   head(name,[171,y+20,393,112,44],[64,v+9,235,64,26],{...inv,reveal:"pan"});
   put(desc,[578,y+19,389,124,18],[65,v+81,297,109,15],inv);
   head(time,[1000,y+19,148,119,48],[301,v+9,67,62,28],{...inv,...end})
  });
  part("Ghi chú huấn luyện",297,323,hot);
  head("Dừng hình. Đọc sân.",[48,30,1104,125,65],[18,24,349,148,41],{...inv,...rev});
  put("Kéo thanh thời gian về trước đường chuyền quyết định. Bạn thấy khoảng trống nào khác?",[49,172,987,90,22],[19,182,348,117,17],inv)
 }
 if(key==="loom"){
  part("Bàn dệt",605,599);scene([0,0,1200,605],[0,0,390,599]);
  nav.href=part("Thẻ phối màu",599,695,ink);
  tagln("BẢNG MÀU  /  03",[43,29,600,44,16],[18,12,350,46,14],inv);
  head("Chọn sợi, dệt màu.",[42,81,1121,132,84],[17,57,352,139,47],{...inv,level:1,reveal:"wipe"});
  [["Kẹo giấy","#f7cfde","#282594","#ec4a23"],["Vườn khuya","#182c32","#b8f694","#78cbbd"],["Chàm son","#fff2c9","#491832","#d39327"]].forEach(([n,...cs],i)=>{
    const x=46+i*378,y=231+i*146;
    cs.forEach((bg,j)=>put("",[x+112*j,266,114,171],[18+56*j,y,56,104],{type:"shape",name:n+" "+(j+1),bg,auto:false,reveal:"rise"}));
    head(n,[x,458,347,81,32],[209,y,167,106,23],inv)
  });
  part("Cách in",336,360);
  head("36 ô. Một tấm vải.",[43,26,1112,138,73],[16,21,359,133,42],rev);
  put("Bật hoặc tắt từng ô để đổi nhịp lặp. Bốn phần của họa tiết được phản chiếu qua hai trục. Tải PNG 960 × 960 px để làm nền hoặc thử in trên giấy.",[48,171,900,135,20],[18,169,350,162,17])
 }
 if(key==="moon"){
  part("Lịch trăng",663,675);scene([0,0,1200,663],[0,0,390,675]);
  nav.href=part("Nhật ký đêm",533,558,ink);
  tagln("GỢI Ý VIẾT  /  10 PHÚT",[39,48,1122,41,16],[18,26,354,54,14],{...mid,...inv});
  head("Bạn nhớ gì khi\nđêm xuống?",[66,107,1068,262,95],[15,104,360,208,42],{...ser,...inv,...mid,level:1,reveal:"iris"});
  put("Chọn một đêm trong vòng trăng, đọc dòng gợi ý và dành vài phút ghi lại điều đầu tiên bạn nghĩ tới.",[234,390,732,104,21],[27,350,336,140,17],{...mid,...inv});
  part("Ba khoảng lặng",493,598);
  [["01","Chạng vạng","Chọn một góc quen thuộc."],["02","Nửa đêm","Nhớ lại âm thanh gần nhất."],["03","Sắp sáng","Khép sổ bằng một lời hẹn."]].forEach(([n,t,d],i)=>{
   let y=40+139*i,m=25+181*i;line(y,m,hot);
   tagln(n,[48,y+23,135,87,26],[18,m+15,52,61,19],ct);
   head(t,[210,y+13,574,111,46],[78,m+12,292,78,32],{...ser,...rev});
   put(d,[803,y+21,346,85,18],[78,m+92,283,54,16])
  })
 }
 if(key==="mode"){
  start(2,192,184,"#272321");
  tagln("ÁO   /   07",[48,12,300,64,17],[18,13,173,45,14],inv);
  put("hen@example.com",[46,75,849,89,44],[17,71,357,78,30],{...ser,...inv,href:"mailto:hen@example.com"});
  put("Về đầu ↑",[916,81,236,70,19],[199,12,169,46,16],{...inv,...end,href:"#header",hover:"lift"});return p
 }
 if(key==="loom"){
  start(2,176,177,ink);
  for(let j=0;j<24;j++)put("",[j*50,0,50,18],[j*16.25,0,16.25,12],{type:"shape",name:"Viền dệt",auto:false,bg:[hot,base,ink,base][j%4]});
  head("Sợi ✳",[41,36,303,107,57],[18,26,176,59,34],inv);
  put("soi@example.com",[352,46,495,93,20],[18,99,348,50,18],{...mid,...inv,href:"mailto:soi@example.com"});
  put("Dệt tiếp ↑",[880,45,268,97,21],[202,30,170,53,16],{...inv,...end,href:"#body",weight:700});return p
 }
 if(key==="coach"){
  start(2,131,195);
  tagln("SÂN / 90′",[48,20,211,91,25],[18,15,189,56,20],ct);
  put("Mở sa bàn ↑",[329,25,282,82,24],[196,18,176,50,17],{...end,href:"#body",weight:700});
  put("coach@example.com",[646,24,504,84,23],[17,85,350,70,23],{...ct,...end,href:"mailto:coach@example.com"});return p
 }
 start(2,147,155,key==="lion"?ink:base);
 const mail=key==="moon"?"Chu kỳ minh họa, không dùng tra lịch thật.":title+"   /   hello@example.com";
 put(mail,[45,22,847,103,key==="moon"?21:25],[18,14,355,61,16],{fg:headerInk,weight:600,href:key==="moon"?"":"mailto:hello@example.com"});
 tagln("VỀ ĐẦU ↑",[917,28,232,92,17],[18,81,349,50,14],{fg:headerInk,...end,href:"#header",hover:"lift"});
 return p
}
