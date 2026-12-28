const artSites=[
 ["iris","Dấu sáng","Portfolio","Chân dung hạt","nghệ sĩ ảnh cá nhân triển lãm poster hạt ASCII dither explosion noise particle portrait",["#09090a","#fff2da","#ff6031"],"Tạp chí"],
 ["fold","Miền","Nhiếp ảnh","Nếp gấp","album chuyến đi accordion phong cảnh sắp đặt photography",["#edeae2","#18211d","#b73111"],"Tối giản"],
 ["nord","Đêm cực","Môi trường","Cực quang","bầu trời địa lý thiên văn thiên nhiên bắc cực parallax",["#051422","#d4fff3","#95f5d7"],"Đồ họa"]
];sites.push(...artSites);
function artSite(key){
 const [,title,genre,tag,,palette]=artSites.find(a=>a[0]===key),[base,fg,accent]=palette;
 const q=Object.assign(empty(),{slug:key,title,description:genre+" · "+tag,palette});
 let z=0,offset=0,mobile=0,band;
 const start=(i,h,m,col=base)=>{band=undefined;z=i;offset=mobile=0;q.sections[i]={bg:col,heights:[h,h*.64,m]}};
 const add=(text,d,m,t={})=>{
   const [x,y,w,h,size=15]=d,[u,v,a,b,c=13]=m;
   const obj=create({name:text||tag,fg,type:"text",role:"copy",text,align:"left",w,h,size,weight:400,auto:true,band,...t},z,x,offset+y);
   obj.over[1]={x:x*.64,y:(offset+y)*.64,w:w*.64,h:h*.64,size:size*.64};
   obj.over[2]={x:u,y:mobile+v,w:a,h:b,size:c};q.items.push(obj);return obj
 };
 const head=(s,d,m,o)=>add(s,d,m,{type:"title",weight:800,role:"title",level:2,tracking:-.06,...o});
 const caption=(s,d,m,o)=>add(s,d,m,{font:"monospace",weight:600,role:"label",tracking:.02,...o});
 const ink={fg:base},serif={font:"VSerif",weight:600},end={align:"right"};
 const surface=(s,h,m,bg)=>{
  band=id();[offset,,mobile]=q.sections[1].heights;q.sections[1].heights=[offset+h,(offset+h)*.64,mobile+m];
  return add("",[0,0,1200,h],[0,0,390,m],{name:s,type:"shape",role:"shape",lock:true,backdrop:true,auto:false,full:true,bg:bg||base})
 };
 function picture(name,panel,d,m,pic,full=false){
  const a=add("",d,m,{type:"shape",name,panel,full,role:"panel",auto:false});
  if(pic){a.src=a.id;q.files[a.id]=DATA.pics[pic]}return a;
 }
 const href=a=>"#layer-"+a.id;
 start(0,79,66);
 const logo=add(title,[40,5,315,67,26],[19,2,172,60,20],{weight:800,tracking:-.06,href:"#header"});
 const nav=caption(key==="fold"?"SỔ ẢNH ↓":key==="iris"?"LỊCH XEM ↓":"TÌM HIỂU ↓",[770,8,194,60,15],[191,3,100,57,12],{...end,hover:"lift"});
 caption(key==="iris"?"LIÊN HỆ ↗":"GHI CHÚ ↓",[974,8,182,60,15],[294,3,78,57,12],{...end,href:"#footer",hover:"lift"});
 start(1,0,0);
 if(key==="iris"){
  logo.text="A. Nguyệt ◆";
  surface("Phòng tối",642,734);
  picture("Bản in từ hạt","labportrait",[486,0,691,632],[0,144,390,510],"face");
  head("Dấu\nsáng.",[38,21,443,364,146],[13,5,367,116,72],{...serif,leading:1.15,level:1,auto:false,tracking:-.084,desktopOnly:true});
  head("Dấu sáng.",[10,5,1,1,1],[13,0,367,102,71],{...serif,level:1,tracking:-.08,auto:false,mobileOnly:true});
  caption("NGHIÊN CỨU HÌNH ẢNH    01 – 03",[47,408,410,46,16],[18,103,357,36,14],{fg:accent});
  add("Di chuột qua gương mặt. Cuộn để nhìn các hạt trượt khỏi bản in.",[47,470,337,102,20],[18,657,353,69,16]);
  nav.href=href(surface("Suất chiếu",472,528,accent));
  caption("HÀ NỘI    /    16 – 18.07",[46,18,640,64,19],[17,10,356,57,15],ink);
  head("Ánh sáng\ncòn lại",[40,86,650,320,95],[16,65,350,185,62],{...ink,...serif,reveal:"rise"});
  add("Một máy chiếu, ba phép thử. Mỗi lượt kéo dài 20 phút, từ vệt sáng đầu tiên trên gương mặt tới khi hình ảnh chỉ còn là ký tự.",[697,93,451,184,21],[18,254,349,140,17],{...ink,reveal:"rise"});
  caption("16:00   /   18:00   /   20:00",[696,304,466,78,21],[18,408,352,61,17],ink);
  surface("Sổ thực hành",396,429);
  picture("Bản chữ","labtype",[38,30,477,336],[14,12,360,221],"face");
  head("Ảnh viết bằng chữ",[553,54,605,112,46],[19,239,350,70,28],{...serif,reveal:"wipe"});
  add("Thay mỗi điểm ảnh bằng một ký tự có độ đậm tương ứng. Nhìn gần để đọc chữ, lùi lại để thấy người.",[557,174,536,156,21],[19,312,352,108,16]);
 }else if(key==="fold"){
  surface("Ảnh xếp đàn",687,701);
  head("Năm cao độ",[36,0,742,132,93],[14,0,360,84,48],{...serif,level:1,auto:false});
  add("Mở từng nếp ảnh để đi từ núi xuống biển.",[793,29,362,74,17],[18,88,353,61,15],end);
  picture("Nếp cảnh","labfold",[38,154,1124,511],[11,155,368,529],"album");
  nav.href=href(surface("Địa hình",509,637,fg));
  const cols=[["Cỏ sớm","Sương rút dần khỏi lưng đồi. Bấm máy trước khi nắng gắt.","sun"],["Hồ tĩnh","Giữ mặt nước ở nửa khung hình để nhìn rõ cả hai ngọn núi.","lake"],["Mép nước","Canh lúc sóng rút để ghi lại đường viền trên cát.","sea"]];
  cols.forEach(([t,d,k],j)=>{
   const im=add(t,[38+j*380,41,358,232],[16,22+j*202,135,177],{type:"image",auto:false,reveal:"iris"});im.src=im.id;q.files[im.id]=DATA.pics[k];
   head(t,[38+j*380,290,355,75,38],[171,23+j*202,201,56,23],{...ink,...serif});
   add(d,[41+j*380,372,344,108,17],[171,85+j*202,199,113,15],ink);
  });
  surface("Hậu trường",296,324);
  caption("THỰC HÀNH  /  02",[46,32,660,70,19],[20,26,350,52,13],{fg:accent});
  head("Để đường chân trời dẫn mắt đi.",[42,112,1120,153,56],[18,89,353,208,39],{...serif,reveal:"rise"});
 }else{
  surface("Đài quan sát",675,629);
  picture("Thung lũng phương Bắc","labsky",[0,0,1200,675],[0,0,390,629],null,true);
  nav.href=href(surface("Thời tiết không gian",503,510));
  caption("BẮC BÁN CẦU    /    HỒ SƠ 08",[47,14,777,62,16],[20,13,350,54,14],{fg:accent});
  head("Màn sáng\ntrong đêm",[42,92,633,318,87],[16,69,351,174,58],{level:1,reveal:"rise"});
  add("Các hạt mang điện từ Mặt Trời đi dọc theo từ trường Trái Đất. Khi va chạm với khí trong tầng cao, chúng làm bầu trời phát sáng.",[705,108,424,237,23],[21,251,344,167,18],{reveal:"wipe"});
  caption("MÔ PHỎNG   /   KÉO THANH GIỜ ↑",[704,371,446,51,17],[20,436,350,51,14],{fg:accent});
  surface("Dải màu",378,484,accent);
  [["Xanh lục","Ôxy • 100–150 km"],["Đỏ","Ôxy • Trên 200 km"],["Tím","Nitơ • Dưới 100 km"]].forEach(([n,d],i)=>{
   const y=12+i*117,u=12+i*153;
   add("",[43,y+41,33,33],[18,u+29,32,32],{type:"shape",bg:["#197143","#e34224","#7043ea"][i],radius:33,auto:false,reveal:"iris"});
   head(n,[117,y+4,528,103,48],[68,u+5,290,72,33],ink);
   caption(d,[659,y+9,486,93,21],[68,u+81,302,51,16],{...ink,...end})
  })
 }
 start(2,173,190,key==="iris"?fg:base);
 const color=key==="iris"?base:fg;
 add(key==='iris'?'studio@example.com':key==="fold"?"Nhật ký ảnh   /   05":"Giờ địa phương mô phỏng",[42,12,801,140,40],[19,10,352,86,23],{fg:color,weight:600,tracking:-.054,href:key==="iris"?"mailto:studio@example.com":""});
 caption("VỀ ĐẦU  ↑",[906,32,246,102,18],[19,116,353,57,15],{fg:color,...end,href:"#header",hover:"lift"});
 return q;
}
