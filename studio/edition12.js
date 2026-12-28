const edition12=[
 ["folio","Nếp Studio","Portfolio","Bìa chuyển động","portfolio porfolio đồ họa in ấn thiết kế graphic designer brand typography dự án",["#f4f2e8","#191913","#e73f1a"],"Đồ họa"],
 ["minh","Lê Duy","Cá nhân","Danh thiếp","profile cá nhân bio portfolio hồ sơ lý lịch CV freelancer giới thiệu tôi",["#f5f0e7","#171810","#dae442"],"Tối giản"],
 ["core","Lõi","Công nghệ","Hạt không gian","máy tính tech technology api developer dữ liệu mã nguồn mở lập trình code shader",["#070b0d","#efffff","#58ffb2"],"Đồ họa"],
 ["paper","Nhật Trình","Tạp chí","Nhật báo","tin tức báo online newspaper báo chí nhật báo phóng sự thời sự tin mới",["#f8f4e8","#20201a","#aa2b13"],"Tạp chí"],
 ["dial","Sóng 68","Sản phẩm","Radio","bán hàng loa radio âm thanh điện tử shop product ecommerce giỏ hàng",["#b9d8ea","#102636","#ff5316"],"Đồ họa"],
 ["opal","Giọt","Trang sức","Kính soi","nữ trang nhẫn vàng cưới kim cương luxury tiệm bán hàng jewelry shop",["#330c13","#fff2d4","#e4be8a"],"Tạp chí"],
 ["mart","Sạp Năm","Tạp hóa","Giỏ đi chợ","bán hàng thực phẩm đồ ăn tạp hoá siêu thị grocery rau củ quả shop",["#fff6dc","#0b4430","#fe6434"],"Đồ họa"],
 ["cine","Rạp Khuya","Giải trí","Chọn ghế","đặt vé rạp chiếu phim cinema movie film vé xem suất chiếu nghệ thuật",["#140e22","#fff3e3","#ff6755"],"Tối giản"]
];sites.push(...edition12);
function makeEdition12(key,{p,base,ink,hot,part,put,start,head,tagln,line,mid,end,ser,rev,inv,ct}){
 const [brand,link,h,m,copy,contact,mail]=({
 folio:["NẾP®","Hồ sơ",650,590,"Dự án đã chọn","Gửi brief","nep"],
 minh:["duy.works","Kinh nghiệm",618,656,"Từng làm ở đâu?","Lưu danh thiếp","duy"],
 core:["◈   LÕI     /     LAB","Tài liệu",666,582,"Bắt đầu với Lõi","Liên hệ nhóm","dev"],
 paper:["NHẬT TRÌNH","Chuyên mục",680,738,"Đọc tiếp","Tòa soạn","tin"],
 dial:["SÓNG®","Thông số",658,652,"Bên trong máy","Đặt hàng","song"],
 opal:["G I Ọ T","Chế tác",694,706,"Từ một nét vẽ","Hẹn thử nhẫn","hen"],
 mart:["✳  Sạp Năm","Đi chợ",612,735,"Giao trong ngày","Nhắn cho sạp","sap"],
 cine:["◉   RẠP KHUYA","Lịch chiếu",666,726,"Cùng tuần này","Liên hệ rạp","rap"]
 })[key];
 const email=mail+"@example.com",b=key==="paper"||key==="minh"||key==="opal",mono={font:"monospace",weight:500},dark=key==="core"||key==="cine";
 start(0,76,60,key==="mart"?ink:base);
 const fg=key==="mart"?base:ink;
 put(brand,b&&key==="opal"?[431,4,339,66,29]:[35,5,411,66,key==="paper"?18:26],[15,5,165,48,key==="paper"?14:18],{weight:b?600:800,fg,href:"#header",tracking:-.04,...(key==="opal"?{...mid,...ser}:{})});
 const nav=put(link+" ↓",key==="opal"?[32,9,239,57,16]:[726,9,210,57,16],[170,6,104,48,13],{fg,align:key==="opal"?"left":"right",hover:"lift",weight:600});
 put(contact+" ↗",[963,9,198,57,16],[279,4,101,52,12],{...end,fg,href:"mailto:"+email,action:key==="minh"?"vcard":"",hover:"lift",weight:600});
 if(!b)tagln(({mart:"CHỢ SÁNG   /   QUẬN 3",cine:"SUẤT TỐI     •    2D",core:"v1.0   /   WEB",folio:"HÀ NỘI    /    2023—26",dial:"FM   /   STEREO"})[key],[417,8,324,58,13],[0,0,1,1,1],{...mid,desktopOnly:true,fg});
 start(1,0,0);part(p.description,h,m);
 const scene=put("",[0,0,1200,h],[0,0,390,m],{type:"shape",role:"panel",name:p.title+" · "+edition12.find(v=>v[0]===key)[3],panel:"ex"+key,auto:false,full:true});
 if(["minh","dial","opal","paper"].includes(key)){scene.src=scene.id;p.files[scene.id]=DATA.pics[key]}
 const types={
 folio:[["01","Âm bản","Nhận diện cho phòng triển lãm ảnh đen trắng."],["02","Vòng lặp","Hệ áp phích cho tuần lễ nghệ thuật âm thanh."],["03","Bóng nắng","Bìa tạp chí in hai màu, phát hành theo quý."]],
 minh:[["2024—nay","Độc lập","Thiết kế sản phẩm, nhận diện và minh họa."],["2021—24","Hẻm Studio","Phụ trách hình ảnh và hệ thống giao diện."],["2019—21","Xưởng In","Dàn trang sách ảnh, in lụa và thử màu."]],
 core:[["01","Khởi tạo","Chọn hình học rồi đặt mật độ hạt."],["02","Điều khiển","Kéo thanh trượt để thay đổi nhịp quay."],["03","Tạm dừng","Đóng băng khung hình để nhìn rõ cấu trúc."]],
 paper:[["05:30","Dọc bến sông","Phiên chợ mở khi đèn trên bờ vẫn sáng."],["07:00","Chuyến đò đầu","Từ cù lao, những giỏ trái cây theo đò vào phố."],["09:15","Nắng trên mui","Ghe hàng cuối rẽ vào con rạch nhỏ sau vườn."]],
 dial:[["01","18 giờ","Thời lượng nghe ở mức âm lượng trung bình."],["02","420 g","Thân nhôm gọn nhẹ, quai xách bằng thép."],["03","USB-C","Cổng sạc sau thân máy, kèm cáp dài một mét."]],
 opal:[["I","Tạo dáng","Dải sáp mềm được uốn theo đường cong bàn tay."],["II","Gắn đá","Chấu nhỏ ôm sát giọt đá để hở mặt đón sáng."],["III","Đánh bóng","Mỗi đường cong được hoàn thiện bằng tay."]],
 mart:[["06—09h","Lên sạp","Rau củ và trái cây về theo từng chuyến nhỏ."],["09—16h","Gói hàng","Soạn từng giỏ và gọi bạn nếu cần đổi món."],["16—18h","Giao tận cửa","Giao quanh quận 3, nhận cả giỏ và túi dùng lại."]],
 cine:[["Thứ sáu","Qua miền tối","19:30    /    Phim ngắn    /    68 phút"],["Thứ bảy","Đảo xa","20:00    /    Tài liệu    /    82 phút"],["Chủ nhật","Lời từ biển","18:30    /    Chính kịch    /    94 phút"]]
 };
 const tones=key==="opal"?["#f3e5cb",base]:key==="core"?["#111a20",ink]:key==="cine"?["#281735",ink]:key==="mart"?["#fbd469",ink]:key==="dial"?[ink,base]:key==="minh"?[hot,ink]:[base,ink],accent=tones[1];
 nav.href=part(copy,556,686,tones[0]);
 const stack=["folio","paper","minh","cine"].includes(key);
 const titleStyle={...(b||key==="folio"?ser:{}),fg:accent,level:1,reveal:"wipe"};
 head(copy,[42,21,1116,119,66],[15,19,358,91,35],titleStyle);
 types[key].forEach(([idx,name,body],i)=>{
   const L=43+i*376,Y=154+i*126,V=130+i*176;
   const box=put("",stack?[44,Y,1112,1]:[L,160,354,1],[18,V,354,1],{name:"Đường phân cách",type:"shape",bg:accent,opacity:45,auto:false});
   tagln(idx,stack?[48,Y+17,222,85,18]:[L,179,344,53,19],[18,V+9,350,37,15],{...mono,fg:accent});
   head(name,stack?[287,Y+3,408,108,42]:[L,251,353,103,46],[17,V+48,354,55,28],{...titleStyle,level:2,...rev});
   put(body,stack?[730,Y+12,421,102,17]:[L,367,335,119,19],[18,V+103,351,65,15],{fg:accent,...rev});
 });
 const foot=[key==="core"?hot:key==="opal"?base:ink,key==="core"?base:key==="opal"?ink:base];
 if(key==="cine")foot.splice(0,2,hot,base);
 part("Liên hệ",254,241,foot[0]);
 const cta={folio:"Làm chung nhé ↗",minh:"Lưu liên hệ ↓",core:"Trao đổi với nhóm ↗",paper:"Gửi chuyện của bạn ↗",dial:"Hỏi về Sóng 68 ↗",opal:"Hẹn tại xưởng ↗",mart:"Nhắn cho cô Năm ↗",cine:"Hỏi lịch chiếu ↗"}[key];
 head(cta,[44,32,1105,121,67],[15,21,355,129,36],{...titleStyle,level:2,fg:foot[1],href:"mailto:"+email,action:key==="minh"?"vcard":"",hover:"lift"});
 tagln(email,[48,157,623,67,18],[18,154,349,58,15],{fg:foot[1],href:"mailto:"+email});
 start(2,101,85,base);
 put(p.title,[41,11,490,74,25],[15,6,184,68,19],{weight:800,fg:ink,tracking:-.05});
 put("Về đầu ↑",[900,11,248,74,18],[214,6,157,68,16],{weight:600,...end,fg:ink,href:"#header"});
 return p
}
