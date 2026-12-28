// Each design owns its copy, navigation, section order and illustration.
const collection=[
["mica","Mica","Công nghệ","Dashboard","#111522","#f4f6fe","#a2f9c6","saas analytics app dashboard báo cáo theo dõi dữ liệu",
 "Dữ liệu gọn.\nQuyết định rõ.","Xem doanh thu, lượt truy cập và tỷ lệ quay lại trong một bảng theo dõi chung cho cả nhóm.","Xem báo cáo","Gửi báo cáo","Kênh bán","Nhật ký",
 "Theo dõi sát từng thay đổi","Doanh thu|Tách doanh số theo cửa hàng và kênh bán.|+18%","Khách mới|So sánh nguồn truy cập theo tuần.|1.248","Cảnh báo|Nhận tổng hợp bất thường vào đầu ngày.|08:00",
 "Chọn gói cho nhóm","Cá nhân|Một báo cáo, cập nhật cuối ngày.|Miễn phí","Nhóm|Năm thành viên, xuất CSV và gửi email.|149k / tháng","Công ty|Phân quyền và báo cáo theo chi nhánh.|Liên hệ","Nhận bản dùng thử","Vui lòng cho biết số người và loại báo cáo bạn cần."],
["nau","Nâu rang","Ẩm thực","Pha phin","#f7ebd7","#3c2118","#ab351c","cafe coffee cà phê quán bán hàng cửa hàng đồ uống",
 "Cà phê\nrang mộc.","Từ những lô nhỏ ở Cầu Đất. Rang vào thứ Ba và thứ Sáu, gửi đi trong ngày để giữ hương.","Xem hạt","Đặt hạt","Hạt rang","Cách pha",
 "Chọn theo gu của bạn","Đất đỏ|Robusta rang đậm, vị cacao và đường cháy.|95k / 250g","Mây sớm|Arabica rang sáng, hương cam và hoa trắng.|165k / 250g","Nâu số 3|Phối hai loại hạt, hợp với sữa tươi.|125k / 250g",
 "Pha phin buổi sáng","Làm nóng phin|Tráng phin rồi cho cà phê xay vừa vào.|22 g","Ủ hạt|Rót nhẹ để nước thấm đều lớp bột.|30 giây","Chiết xuất|Thêm nước nóng và đợi giọt cuối cùng.|65 ml","Gửi đơn cho xưởng","Ghi tên hạt, số túi và cách xay trong email."],
["grid","Góc Kiến trúc","Portfolio","Mặt cắt","#e8e7df","#22241e","#94421f","kiến trúc công trình xây dựng architect interior nhà ở thiết kế nội thất",
 "Nhà ở\nvừa đủ.","Chúng tôi thiết kế nhà hẹp ở thành phố, dành diện tích cho ánh sáng tự nhiên và khoảng xanh.","Xem công trình","Tư vấn","Công trình","Quy trình",
 "Hồ sơ công trình","Nhà xuyên gió|Tân Bình · Cầu thang quanh giếng trời.|86 m²","Hiên trong|Bình Thạnh · Cải tạo căn hộ hai phòng ngủ.|61 m²","Nhà xếp|Thủ Đức · Ba thế hệ cùng sinh sống.|145 m²",
 "Từ bản vẽ đến công trường","Khảo sát|Đo hiện trạng, hướng nắng và vị trí thoát nước.|Tuần 1","Phác thảo|So sánh hai phương án và dự toán vật tư.|Tuần 2–3","Triển khai|Bàn giao hồ sơ kỹ thuật và lịch giám sát.|Tuần 4–8","Gửi sơ đồ khu đất","Đính kèm kích thước, hướng nhà và ngân sách dự kiến."],
["air","Tần số","Sự kiện","Sơ đồ ghế","#ff6647","#201620","#fff2d4","music show liveshow âm nhạc concert đĩa than radio vé",
 "TẦN SỐ\nMỞ 08","Ba ban nhạc độc lập. Một sân khấu sát khán giả tại nhà kho ven sông, tối thứ Bảy ngày 17.04.","Xem lịch","Giữ vé","Lịch diễn","Chọn ghế",
 "Trên sân khấu","Nếp|Mở màn với guitar thùng và giọng hát mộc.|18:30","Gió lệch|Indie rock với bộ gõ tự chế.|19:15","Đường chân trời|Synth-pop cùng phần chiếu ánh sáng trực tiếp.|20:30",
 "Chọn vị trí","Sàn đứng|Gần sân khấu, đến trước để chọn chỗ.|190k","Gác lửng|Ghế ngồi, nhìn toàn bộ sân khấu.|280k","Nhóm bốn|Bốn vé sàn, nhận cùng lúc tại quầy.|680k","Hẹn gặp ở đêm diễn","Gửi số vé và vị trí. Ban tổ chức sẽ xác nhận qua email."],
["lo","Lò Nhỏ","Sản phẩm","Gốm","#f5f0e7","#353827","#925139","gốm decor bán hàng handmade bình hoa thủ công xưởng shop",
 "Gốm dùng\nmỗi ngày.","Chén, đĩa và bình hoa nặn tay ở Bát Tràng. Mỗi chiếc có một vệt men riêng.","Xem bộ gốm","Đặt gốm","Bộ sưu tập","Bảo quản",
 "Men mùa hạ","Bình bầu|Men rêu mờ, miệng nhỏ cho một cành hoa.|480k","Tách sỏi|Đất đốm không quai, dung tích 180 ml.|150k","Đĩa trăng|Men kem trên đất đỏ, đường kính 22 cm.|240k",
 "Gốm ở trong nhà","Làm sạch|Rửa bằng miếng bọt biển mềm.|Hằng ngày","Giữ men|Tránh đổ nước sôi vào bình còn lạnh.|Nhiệt độ","Cất gọn|Lót vải mỏng giữa các đĩa xếp chồng.|Sau khi khô","Chọn một món","Xưởng gửi ảnh từng chiếc còn sẵn để bạn chọn trước khi mua."],
["loop","Loop.js","Công nghệ","Mã nguồn","#141313","#f2efe9","#d6ff52","developer github docs tài liệu open source mã nguồn mở thư viện lập trình",
 "Chạy việc nền\nvới JavaScript.","Thư viện hàng đợi nhỏ cho ứng dụng Node. Theo dõi tiến trình và chạy lại tác vụ khi cần.","Đọc hướng dẫn","Góp ý","Bắt đầu","Tài liệu",
 "Ba bước đầu tiên","Khởi tạo|Tạo hàng đợi riêng cho email và hình ảnh.|Queue","Thêm việc|Gắn định danh để tránh xử lý trùng.|push()","Lắng nghe|Theo dõi kết quả và cập nhật tiến độ.|on()",
 "Tham chiếu nhanh","Đồng thời|Giới hạn số tác vụ chạy song song.|concurrency","Thử lại|Đặt số lần chạy lại khi gặp lỗi.|retries","Hủy việc|Truyền tín hiệu hủy vào hàm xử lý.|signal","Báo lỗi cho nhóm","Gửi phiên bản Node, thông báo lỗi và đoạn mã tối thiểu."],
["mai","Mai Anh","Portfolio","Hồ sơ","#fbe6f2","#271628","#85354f","freelance hồ sơ cá nhân cv resume designer minh họa freelancer",
 "Mai Anh","Mình vẽ nhân vật, bìa sách và những lát cắt đời thường ở Sài Gòn.","Xem dự án","Liên hệ","Dự án","Dịch vụ",
 "Những dự án gần đây","Trạm chờ|Tập tranh về sáu tuyến xe buýt trong thành phố.|2026","Bạn nhỏ|Nhân vật cho bộ sách đọc đầu đời.|2025","Gánh hàng|Nhãn hộp quà cho một tiệm bánh gia đình.|2024",
 "Cùng làm việc","Bìa sách|Hai bản phác và file in hoàn chỉnh.|2 tuần","Minh họa báo|Một tranh chính và hai hình phụ.|5 ngày","Bộ nhân vật|Ba góc nhìn và sáu biểu cảm.|3 tuần","Kể mình nghe ý tưởng","Cho mình biết khổ tranh, thời hạn và nơi sử dụng."],
["moc","Mộc Yoga","Sức khỏe","Nhịp thở","#e0efd8","#143f36","#7e4327","spa wellness yoga lịch tập fitness sức khỏe pilates",
 "Thở chậm.\nTập vừa sức.","Lớp nhỏ tối đa tám người, có gạch và thảm tập. Người mới được hướng dẫn riêng buổi đầu.","Chọn lớp","Đặt buổi","Lịch tập","Học phí",
 "Lịch tập trong tuần","Khởi động|Thứ Hai và thứ Tư · Giãn cơ toàn thân.|06:30","Thăng bằng|Thứ Ba và thứ Năm · Chuỗi động tác đứng.|17:30","Phục hồi|Thứ Bảy · Thư giãn với gối và dây.|09:00",
 "Gói tập linh hoạt","Học thử|Một buổi để làm quen với lớp.|80k","Bốn buổi|Dùng trong một tháng, tự chọn lịch.|480k","Tám buổi|Bảo lưu một tuần khi bận.|840k","Giữ một chỗ tập","Gửi lớp và ngày bạn định đến, nhóm sẽ kiểm tra chỗ trống."],
["type","Học chữ","Giáo dục","Sắp chữ","#f9f1da","#202052","#b83d19","khóa học lớp học online giáo dục đào tạo course typography",
 "Lớp chữ\ncăn bản","Sáu buổi thực hành typography tiếng Việt với bài tập trên poster, tạp chí và website.","Xem đề cương","Ghi danh","Đề cương","Lịch học",
 "Từ chữ đến bố cục","Chọn phông|Kiểm tra dấu tiếng Việt, độ đậm và cỡ chữ.|Buổi 1–2","Phân cấp|Chia nội dung thành các nhịp đọc rõ ràng.|Buổi 3–4","Dàn trang|Hoàn thiện một trang trên cả desktop và mobile.|Buổi 5–6",
 "Thông tin lớp","Thời gian|Tối thứ Tư và thứ Sáu, học trực tuyến.|19–21h","Quy mô|Chữa bài trực tiếp cho từng học viên.|12 người","Học phí|Bao gồm file bài tập và bản ghi.|1.200k","Đăng ký lớp tiếp theo","Gửi tên và mục tiêu học tập để nhận bài chuẩn bị."],
["may","Mây & An","Sự kiện","Thiệp cưới","#fff6eb","#5c2334","#993d48","wedding đám cưới thiệp mời lễ thành hôn rsvp",
 "Mây & An","Mời bạn đến ăn một bữa cơm thân mật cùng hai gia đình, dưới tán cây trong vườn.","Xem ngày vui","Phản hồi","Lịch lễ","Đường đi",
 "Thứ Bảy, 16.10.2027","Đón khách|Chụp ảnh cùng gia đình tại cổng hoa.|16:00","Làm lễ|Cùng chứng kiến khoảnh khắc trao nhẫn.|17:00","Tiệc tối|Dùng bữa và nghe nhạc bên hiên nhà.|18:00",
 "Đến khu vườn","Xe chung|Đón ở quảng trường trung tâm lúc ba giờ chiều.|15:00","Xe riêng|Gửi xe ở sân bên phải lối vào.|Cổng B","Xe về|Chuyến cuối về quảng trường sau tiệc.|21:30","Bạn đến cùng ai?","Nhắn số khách, món chay và nhu cầu đi xe chung."],
["bao","Trạm Đọc","Tạp chí","Bản tin","#fcf7eb","#171e29","#99341d","tin tức blog cá nhân news báo tạp chí bài viết đọc newsletter",
 "Qua miền\ncát trắng","Ghi chép dọc tuyến ven biển phía Nam. Nơi những đồi cát dịch chuyển sau từng mùa gió.","Đọc tiếp","Nhận tin","Ghi chép","Tủ sách",
 "Nhật ký miền cát","05 giờ sáng|Chợ cá họp khi vệt nắng đầu chạm lên bờ thúng.|4 phút","Con đường cũ|Người dẫn đường nhớ từng cột mốc giữa hai làng.|6 phút","Mùa đổi gió|Hàng phi lao đầu làng bắt đầu nghiêng về biển.|5 phút",
 "Tủ sách thực địa","Vệt nắng|Bộ ảnh đen trắng chụp ở làng chài.|Ảnh","Đường bờ|Bản đồ tay đánh dấu các bến đò nhỏ.|Bản đồ","Tiếng gió|Phỏng vấn ba thế hệ làm nghề vá lưới.|Ký sự","Thư sáng Chủ nhật","Gửi yêu cầu đăng ký để nhận bài viết tuần tới."],
["tram","Trạm 12","Dịch vụ","Sơ đồ bàn","#ffdb57","#201d19","#77251b","coworking văn phòng cho thuê bất động sản phòng họp dịch vụ",
 "Chỗ ngồi\ncủa bạn.","Bàn làm việc theo ngày, phòng họp theo giờ. Mở cửa từ 7 đến 22 giờ, kể cả cuối tuần.","Xem chỗ","Giữ chỗ","Không gian","Bảng giá",
 "Một ngày ở Trạm","Bàn cạnh cửa|Ổ cắm riêng, ánh sáng tự nhiên và ghế tựa.|12 bàn","Phòng tập trung|Cách âm cho cuộc gọi riêng và phỏng vấn.|3 phòng","Bàn nhóm|Bảng trắng, màn hình và bộ dây trình chiếu.|8 chỗ",
 "Trả theo thời gian","Buổi lẻ|Chọn một ca sáng hoặc chiều, kèm nước uống.|60k","Cả ngày|Ra vào nhiều lần trong ngày.|100k","Phòng họp|Tối thiểu một giờ, tính thêm theo nửa giờ.|150k / giờ","Chọn ngày đến Trạm","Cho biết số người và giờ đến để nhận sơ đồ bàn còn trống."]
];
collection.push(
["phone","Vega Store","Điện tử","Điện thoại","#f6f7fa","#151827","#214cc0","smartphone shop điện thoại điện tử cấu hình mua bán","Vega X1","Máy ảnh, màn hình và hiệu năng.","Xem máy","Tư vấn","Thông số","Hỗ trợ","Phần cứng","Màn hình|OLED với tần số quét thích ứng.|120 Hz","Máy ảnh|Cảm biến chính với chống rung quang học.|48 MP","Bộ nhớ|Tùy chọn theo nhu cầu sử dụng.|128–512 GB","Hỗ trợ tại cửa hàng","Trải nghiệm|Xem màu và cầm máy trước khi mua.|Miễn phí","Chuyển dữ liệu|Mang theo điện thoại cũ và cáp.|45 phút","Bảo hành|Mang theo hóa đơn khi cần kiểm tra.|12 tháng","Cần tư vấn cấu hình?","Cho biết nhu cầu lưu trữ và màu máy bạn thích."],
["earth","Trạm Xanh","Môi trường","Bản đồ","#f2f2dd","#183d34","#aeeb81","môi trường tài nguyên rừng bản đồ nước thiên nhiên gis","Lưu vực","Dữ liệu môi trường minh họa.","Xem trạm","Góp dữ liệu","Quan trắc","Phương pháp","Ba vùng quan trắc","Hồ thượng|Theo dõi biến động tại vùng cấp nước.|A01","Rừng đệm|Đo tán cây tại các tuyến cố định.|B02","Cửa sông|Theo dõi mực nước và nhiệt độ.|C03","Đọc dữ liệu","Tán cây|Tỷ lệ che phủ trên diện tích lấy mẫu.|%","Mực nước|Chiều cao so với mốc tại trạm.|m","Nhiệt độ|Nhiệt độ tại bề mặt điểm đo.|°C","Đóng góp cho bản đồ","Dữ liệu mẫu phục vụ minh họa, không dùng làm dự báo."]
);
const edgeTitles=[
 ["Thanh nổi · tìm kiếm","Bản tin & danh mục"],
 ["Dải thông báo quán","Giờ mở cửa & chỉ đường"],
 ["Hai tầng · hồ sơ","Danh bạ văn phòng"],
 ["Vé · lịch diễn","Cuống vé & chia sẻ"],
 ["Cửa hàng · logo giữa","Dịch vụ cửa hàng"],
 ["Tài liệu · phím tìm","Tài nguyên & phiên bản"],
 ["Chữ ký · tình trạng","Danh thiếp cá nhân"],
 ["Lịch lớp · đặt buổi","Lịch tuần & liên hệ"],
 ["Điều hướng khóa học","Đề cương & bản in"],
 ["Thiệp · ngày cưới","Xác nhận tham dự"],
 ["Tòa soạn · chuyên mục","Bản tin & tác giả"],
 ["Không gian · giờ mở","Bảng giờ & báo giá"],["Tra cứu điện thoại","Dịch vụ điện tử"],["Trạm đo","Liên hệ trạm"]
];
collection.forEach(([k,n,g,m,b,f,a,t],i)=>sites.push([k,n,g,m,t,[b,f,a],["Tối giản","Tạp chí","Đồ họa"][[0,1,0,2,1,0,2,0,2,1,1,2,0,0][i]]]));

// Lightweight inline vectors, also available independently in the material shelf.
function illustration(i) {
 const repeat=(n,draw)=>Array.from({length:n},(_,j)=>draw(j)).join("");
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
 const lines=(d,c,w=2)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
 const ellipse=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';
 const turn=(a,s)=>'<g transform="rotate('+a+' 300 240)">'+s+'</g>';
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const white="#fff6dd",black="#191820",green="#a2f9c6",orange="#ff633c";
 let art;
 if(i===0)art=repeat(36,j=>lines('M18 '+(280+j*4)+'C145 '+(312+j*3)+' 161 '+(18+j*12)+' 300 '+(230+j*4)+'S489 '+(420-j*10)+' 582 '+(94+j*4),j<14?green:'#8981ff',2.4))+circle(300,230,9,green)+lines('M300 80V425','#a2f9c660');
 if(i===1)art=ellipse(317,446,207,16,"#cdab87")+'<g transform="rotate(-9 300 240)">'+path("M170 29H462L480 438H141Z","#632c20")+path("M170 29H436L418 105L445 432H140L180 100Z","#b23d20")+path("M170 29H436L418 92H180Z","#cb4d2e")+repeat(5,j=>lines('M180 '+(41+4*j)+'H424',"#e06f41",2))+rect(180,125,226,260,white,4)+circle(293,246,79,"#f9ba49")+repeat(10,j=>lines('M197 '+(250+j*9)+'Q264 '+(160+j*14)+' 382 '+(250+j*9),"#6f321b",5))+ellipse(295,169,26,9,black)+lines("M279 170q18 4 32 -2",white)+'</g>';
 if(i===2)art=repeat(13,j=>lines('M'+(22+j*46)+' 32v418M20 '+(42+j*33)+'H580','#c4c6bb',1))+path("M40 344L342 436L587 306L319 233Z","#b2b6a9")+path("M104 337V192L312 250V401Z","#fefaf0")+path("M312 250L525 150V296L312 401Z","#565951")+repeat(13,j=>lines("M"+(320+j*16)+" "+(254-j*7.6)+"v131","#d1d1bd",3))+path("M104 192L315 102L525 150L312 250Z","#f9f7eb")+path("M158 354V252L246 277V381Z","#343a35")+path("M78 174L310 67L550 129L312 237Z","#e3e1d6")+lines("M78 174L310 67L550 129L312 237ZM78 174V194L312 257L550 149V129M312 237v20M45 342l292 88 236-116M78 132V370M550 93V315M40 166L342 247","#262d27",2)+circle(310,67,6,orange);
 if(i===3)art=circle(300,240,232,black)+repeat(26,j=>'<circle cx="300" cy="240" r="'+(96+j*5)+'" fill="none" stroke="#43394a" stroke-width="'+(j%5===0?4:1.2)+'"/>')+repeat(8,j=>turn(j*45,path("M300 145L302 15L346 20Z","#ffffff12")))+circle(300,240,87,white)+repeat(10,j=>turn(j*36,ellipse(300,200,14,41,orange)))+circle(300,240,11,black);
 if(i===4)art=ellipse(311,449,218,18,"#d1bd9c")+path("M217 57Q264 138 154 231C71 303 135 439 212 450H376C448 425 499 314 427 228Q326 139 379 57Z","#777954")+ellipse(298,57,81,18,"#afb28b")+ellipse(298,56,65,12,"#302b20")+repeat(31,j=>lines("M"+(215+j*5.4)+" 67C"+(269+j*2)+" 185 "+(-5+j*20)+" 282 "+(217+j*5)+" 445",j<10?"#ffffff26":"#22221122",3))+path("M382 212Q386 124 489 141Q565 156 501 248L454 319L447 285Q531 153 464 167Q417 170 410 246Z","#a65537")+repeat(65,j=>circle(183+(j*83)%230,255+(j*23)%138,1+j%3,"#33332166"));
 if(i===5)art=repeat(21,j=>turn(j*8.55,'<ellipse cx="300" cy="240" rx="219" ry="100" fill="none" stroke="'+(j%3?"#d6ff52":"#6a764a")+'" stroke-width="2"/>'))+path("M272 193l-58 47 58 47v-25l-29-22 29-22zm56 0 58 47-58 47v-25l29-22-29-22zM308 187h18l-35 106h-18Z","#d6ff52");
 if(i===6)art=repeat(13,j=>turn(j*360/13,ellipse(300,110,61,101,"#f86338")))+circle(300,240,157,"#ffc643")+ellipse(255,214,13,33,black)+ellipse(345,214,13,33,black)+lines("M214 274Q305 404 386 274",black,10)+circle(198,264,16,"#ef805c")+circle(402,264,16,"#ef805c");
 if(i===7)art=repeat(23,j=>turn(j*360/23,'<ellipse cx="300" cy="141" rx="74" ry="132" fill="#337c5016" stroke="#295941" stroke-width="1.5"/>'))+circle(300,240,55,"#ffdb8c");
 if(i===8)art=repeat(6,j=>turn(11-j*5,rect(147,52,305,371,["#282252","#fffaf4","#df4523","#f6cc35","#f7a9b9","#25265a"][j],9)))+turn(-14,path("M183 347L270 115H327L414 347H348L331 296H250L234 347ZM264 253H317L291 171Z",white)+rect(214,373,165,4,orange)+circle(382,131,29,orange));
 if(i===9)art=repeat(2,j=>'<circle cx="'+(244+j*112)+'" cy="240" r="141" fill="none" stroke="'+(j?"#aa5b48":"#b6924d")+'" stroke-width="9"/>')+repeat(18,j=>turn(j*20,ellipse(300,40,6,15,"#ad7159")))+path("M300 276C209 200 286 184 300 221C314 184 391 200 300 276Z","#ac3545");
 if(i===10)art=repeat(7,j=>turn(j*4-13,rect(157,51,289,370,j===6?"#ef5c37":"#1d2432",6)+rect(165,57,273,356,white)))+turn(11,circle(300,191,91,orange)+repeat(6,j=>rect(191,304+j*12,219,4,black)));
 if(i===11)art=repeat(4,j=>{const y=174+60*j;return path('M35 '+y+'l278 -136 253 87-277 139Z',j===0?black:white)+path('M35 '+y+'v15l254 91 277 -141v-14L289 '+(y+90)+'Z',j===0?"#ef602d":black)+repeat(5,n=>lines("M"+(80+n*44)+" "+(y+16+16*n)+"l276 -137",j===0?"#fada61":"#9c998a"))});
 return '<svg viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" aria-hidden="true">'+art+'</svg>';
}
const legacyIcons=collection.slice(0,12).map((_,i)=>illustration(i));
const drawings=collection.map((r,i)=>({type:"model",group:4,name:r[3]+" · "+r[1],text:r[3],tags:r[7],sculpt:r[0],w:350,h:310,size:16,yaw:i===12?149:12,pitch:i===13?-50:10,speed:50}));
presets.push(...drawings);materials.push(...drawings);

function newSite(key){
 const i=collection.findIndex(s=>s[0]===key);
 const [,brand,genre,motif,paper,ink,accent,,headline,body,go,cta,nav1,nav2,h1,...rest]=collection[i];
 const [a,b,c,h2,d,e,f,outro,note]=rest;
 const q=empty(),mail=key+"@example.com",contact="mailto:"+mail;
 const serif=[1,4,7,9,10].includes(i),font=serif?"VSerif":"VB",dark=luminance(paper)<.2,hit=luminance(accent)>.45?"#16151b":"#ffffff";
 const mid={align:"center"},right={align:"right"},round=[2,3,5,8,11].includes(i)?4:70;
 Object.assign(q,{slug:key,title:brand,palette:[paper,ink,accent],description:body});
 q.sections=[paper,paper,ink].map(bg=>({bg,heights:[0,0,0]}));
 let z=0,dy=0,my=0,band="";
 const rect=([x,y,w,h,size=15],delta)=>({x,y:y+delta,w,h,size});
 function put(str,desktop,mobile,opts={}){
  const r=rect(desktop,dy),m=rect(mobile,my);
  const x=create({name:str.slice(0,38)||"Trang trí",type:"text",text:str,fg:ink,weight:400,role:"copy",auto:true,align:"left",w:r.w,h:r.h,size:r.size,...opts},z,r.x,r.y);
  x.over[2]=m;x.over[1]={x:r.x*.64,y:r.y*.64,w:r.w*.64,h:r.h*.64,size:Math.round(m.size+(r.size-m.size)*.467)};
  if(band)x.band=band;
  q.items.push(x);return x;
 }
 const shape=(bg,D,M,o)=>put("",D,M,{type:"shape",role:"shape",bg,auto:false,...o});
 const head=(s,D,M,o)=>put(s,D,M,{type:"title",role:"title",font,weight:serif?600:800,level:2,...o});
 const label=(s,D,M,o)=>put(s,D,M,{weight:600,role:"label",...o});
 const button=(s,D,M,href,bg=ink,fg=paper,o)=>put(s,D,M,{type:"button",role:"button",href,bg,fg,align:"center",weight:600,radius:round,hover:"lift",press:"ripple",...o});
 const graphic=(D,M,o={})=>{
  const x=put(motif,D,M,{name:motif,sculpt:key,type:"model",role:"art",auto:false,pitch:10,yaw:15,speed:38,quality:2,...o,motion:"none"});
  x.render=x.id;q.files[x.render]=DATA.renders[key];return x
 };
 function block(name,h,m,bg=paper){
   z=1;band=id();[dy,,my]=q.sections[1].heights;
   q.sections[1].heights=[dy+h,(dy+h)*.64,my+m];
   return shape(bg,[0,0,1200,h],[0,0,390,m],{name,backdrop:true,full:true,lock:true})
 }
 const props={i,key,q,brand,genre,motif,paper,ink,accent,hit,contact,mail,cta,nav1,nav2,put,head,label,button,shape,graphic,mid,right,round};
 const links=newHeader(props);
 const href=x=>"#layer-"+x.id;

 const [first,second]=editionBody({...props,block,href,headline,body,go,h1,h2,entries:[a,b,c],details:[d,e,f],outro,note});
 for(const [x,index] of links)x.href=href(index?second:first);
 for(const x of q.items)if(x.href==="#first"||x.href==="#second")x.href=href(x.href==="#first"?first:second);
 z=2;dy=my=0;band="";
 newFooter({...props,first:href(first),second:href(second)});
 return q;
}
