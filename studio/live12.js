Object.assign(exNotes,{
 exfolio:"Ba bìa dự án hình học in lụa. Chọn bìa hoặc dùng phím mũi tên để chuyển dự án.",
 exminh:"Danh thiếp cá nhân hai mặt. Lật để xem kỹ năng và thông tin liên hệ.",
 excore:"Đám mây hạt ba chiều chiếu lên canvas. Đổi hình, điều chỉnh nhịp, dừng khi ra ngoài màn hình.",
 expaper:"Trang nhất với ba bài đọc ngắn. Đổi bài, mở bản đọc và điều chỉnh cỡ chữ.",
 exdial:"Radio ba phiên bản màu. Chọn màu và số lượng để tính giá minh họa.",
 exopal:"Kính lúp soi nhẫn. Chạm hoặc di chuyển chuột, chọn cỡ nhẫn để xem đường kính minh họa.",
 exmart:"Giỏ tạp hóa sáu mặt hàng. Tăng giảm số lượng, xem hóa đơn, tải danh sách mua sắm.",
 excine:"Phòng chiếu mô phỏng. Chọn suất và ghế, tải phiếu xem thử. Không giữ ghế thật."
});
function art12(n){
 const shapes=[
  Array.from({length:24},(_,j)=>'<ellipse cx="160" cy="182" rx="'+(148-j*5.5)+'" ry="'+(62-j)+'" transform="rotate('+j*6+' 160 182)" fill="none" stroke="#ff5228" stroke-width="5"/>').join(""),
  Array.from({length:9},(_,j)=>'<path fill="none" stroke="#282116" stroke-width="17" d="M-10 '+(125+j*23)+' Q70 '+(15+j*25)+' 156 '+(125+j*23)+'T340 '+(125+j*23)+'"/>').join(""),
  Array.from({length:13},(_,j)=>'<circle cx="'+(75+15*j)+'" cy="'+(240-Math.sin(j/4)*117)+'" r="64" fill="#2932ae" stroke="#fffac6" stroke-width="3"/>').join("")
 ];
 return '<svg aria-hidden="true" viewBox="0 0 320 380">'+shapes[n]+'</svg>'
}
function food12(i){
 const items=[
  '<path fill="#f24a2c" d="M102 46C19 13 8 101 41 129Q97 175 152 133C197 96 175 24 102 46"/><path fill="#136141" d="M101 51L64 36L83 55L55 75L94 66L111 84L116 62L152 53L115 45L122 16L105 12Z"/>',
  '<path fill="#398353" d="M123 59Q112 4 143 7L141 39Q161 0 182 12Q177 29 152 46Q204 34 181 57L123 70"/> <path fill="#ff7a0b" d="M9 151Q53 87 111 40Q152 27 156 80Q156 106 9 151"/><path stroke="#b44818" stroke-width="5" d="M86 64l15 12m-47 23l13 9m42-3l-11-17"/>',
  '<path fill="#ffe34d" stroke="#b4870f" stroke-width="2" d="M51 36Q83 122 154 60L171 72Q159 144 76 133Q19 122 38 32Z"/><path fill="#7f5019" d="M36 41L30 12L46 9L52 39M150 66L175 51L181 62L165 77"/>',
  '<ellipse fill="#e79c6f" cx="77" cy="89" rx="48" ry="63" transform="rotate(29 77 89)"/><ellipse fill="#f6c294" cx="125" cy="94" rx="46" ry="57" transform="rotate(-20 125 94)"/><ellipse fill="#fff8e5" cx="111" cy="74" rx="7" ry="14"/>',
  '<path fill="#70a7d3" d="M56 50L80 17H134L155 52V149H56Z"/><path fill="#366b9b" d="M120 51L135 17L155 52V149H120Z"/><path fill="#f9eed0" d="M56 51H120L136 17H82Z"/><circle cx="87" cy="94" r="24" fill="#f7f5da"/><path fill="#70a7d3" d="M86 75Q63 108 87 108Q109 109 86 75"/>',
  '<path fill="#6f9941" d="M100 134C7 174 1 78 56 79C19 52 71 6 100 60C111 5 167 13 140 74C206 42 201 154 100 134"/><path stroke="#c9de6c" stroke-width="7" fill="none" d="M102 155L102 80M102 127L56 93M103 125L142 90"/>'
 ];return '<svg viewBox="0 0 200 165" aria-hidden="true"><ellipse cx="102" cy="144" rx="68" ry="9" fill="#45220322"/>'+items[i]+'</svg>'
}
function mark12(x,p){
 const k=x.panel,rows=readRows(k,x);
 const btn=(id,text,a="")=>'<button type="button" data-t="'+id+'" '+a+'>'+text+'</button>';
 const img=alt=>'<img alt="'+alt+'" src="'+p.files[x.src]+'">';
 const tabs=(list,n=0)=>list.map((s,i)=>btn("tab"+i,s,'aria-pressed="'+(n===i)+'"')).join("");
 const wrap=html=>'<div class="ed12 '+k+'">'+html+'</div>';
 if(k==="exfolio")return wrap('<div class="wall12">'+["Âm bản","Vòng lặp","Bóng nắng"].map((s,i)=>btn('tab'+i,art12(i)+'<strong>'+s+'</strong><small>NẾP / 0'+(i+1)+'　✳</small>','aria-pressed="'+(i===1)+'"')).join('')+'</div><aside>'+btn("prev","←",'aria-label="Dự án trước"')+'<output>02　/　03</output>'+btn("next","→",'aria-label="Dự án sau"')+'</aside>');
 if(k==="exminh")return wrap('<div class="bio12"><small>●　NHẬN DỰ ÁN　 /　 SÀI GÒN</small><b>Lê Duy<span>.</span></b><p>Thiết kế sản phẩm số.<br>Thích chữ đẹp và in lụa.</p>'+btn("flip","Lật danh thiếp ↗",'aria-pressed="false"')+'</div><div class="badge12">'+img("Ảnh hồ sơ")+'<div><small>DUY / 026</small><strong>UI & UX<br>Typography<br>Print</strong><span>duy@example.com</span></div></div><i>✳</i>');
 if(k==="excore")return wrap('<canvas aria-label="Mô hình điểm"></canvas><strong>LÕI</strong><small>FIG. 01　/　PARTICLE LAB</small><aside>'+tabs(["Xoắn","Cầu","Sóng"])+'</aside><footer>'+btn("play","Dừng")+'<input type="range" min="1" max="9" value="4" aria-label="Nhịp"><output>04</output></footer>');
 if(k==="expaper")return wrap('<header>Nhật Trình</header><nav>'+tabs(rows.map(r=>r[0]))+btn("font","A+",'aria-label="Đổi cỡ chữ"')+'</nav><article>'+img("Chợ nổi lúc bình minh")+'<div><small>PHÓNG SỰ　 /　 MIỀN TÂY</small><strong>'+rows[0][1]+'</strong><p>'+rows[0][2]+'</p><p hidden>'+rows[0][3]+'</p>'+btn("read","Đọc tiếp ↗")+'</div></article>');
 if(k==="exdial")return wrap('<strong>SÓNG</strong>'+img("Máy thu thanh cầm tay")+'<aside><b>FM—68</b><small>RADIO DI ĐỘNG</small><nav>'+tabs(["Cam","Ngọc","Tím"])+'</nav></aside><footer><small>GIỎ HÀNG</small><div>'+btn("minus","−",'aria-label="Giảm số lượng"')+'<span>1</span>'+btn("plus","+",'aria-label="Tăng số lượng"')+'</div><output></output></footer>');
 if(k==="exopal")return wrap('<div class="gem12">'+img("Nhẫn vàng đính đá hình giọt nước")+'<i></i></div><header><small>01　/　VÀNG 18K</small><b>Giọt sương</b></header><aside>'+btn("zoom","＋　Soi chi tiết",'aria-pressed="false"')+'<div><small>CHỌN NI NHẪN</small><nav>'+tabs([10,12,14,16],1)+'</nav><output></output></div></aside>');
 if(k==="exmart")return wrap('<header><strong>Chợ sáng.</strong>'+btn("basket","Xem giỏ　→")+'</header><div class="fruit12">'+rows.map(([n,u,v],i)=>'<article>'+food12(i)+'<b>'+n+'</b><small>'+money12(v)+' / '+u+'</small><nav>'+btn('sub'+i,'−','aria-label="Bớt '+n+'"')+'<output>0</output>'+btn('add'+i,'+','aria-label="Thêm '+n+'"')+'</nav></article>').join("")+'</div><aside hidden>'+btn("close","←　Đi chợ")+'<strong>Giỏ của bạn</strong><pre></pre>'+btn("save","Lưu danh sách ↓")+'</aside>');
 if(k==="excine")return wrap('<header><small>RẠP 02　 /　 PHIM NGẮN</small><b>Qua miền tối</b><nav>'+tabs(rows[0].slice(0,3))+'</nav></header><div class="aud12"><div>M À N　 H Ì N H</div><div class="rows12">'+Array.from({length:40},(_,i)=>btn("seat"+i,seat12(i), 'aria-label="Ghế '+seat12(i)+'" aria-pressed="false"')).join("")+'</div></div><footer><output aria-live="polite"></output>'+btn("ticket","Lưu vé mẫu ↓")+'</footer>');
}
function seat12(i){return "ABCDE"[Math.floor(i/8)]+(i%8+1)}
function money12(v){return v.toLocaleString("vi-VN")+" đ"}
