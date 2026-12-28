const text13={
 exorbit:"Chọn vệ tinh để đổi đường quét, tọa độ mô phỏng và chu kỳ bay. Có thể tạm dừng.",
 exstylex:"Thử sắc áo, chọn kích thước và xem thông tin phiên bản trên ảnh thời trang.",
 exrail:"Đổi giữa bảng giờ tàu đi và đến, chọn chuyến để xem thông tin sân ga. Dữ liệu minh họa.",
 excare:"Chọn chuyên khoa để lấy phiếu thứ tự minh họa. Không thu thông tin cá nhân hoặc đăng ký khám thật.",
 exjet:"Đổi hành trình, chọn ghế và tải thẻ chuyến bay minh họa.",
 exbun:"Chọn phần ăn, thêm đồ ăn kèm, đổi số lượng và xem phiếu tạm tính.",
 exstop:"Chọn lon, nhấn lấy hàng để thấy lon rơi xuống khay. Máy bán hàng mô phỏng.",
 exparcel:"Xem hành trình kiện mẫu trên bản đồ, chuyển giữa các điểm để xem trạng thái."
};
Object.assign(exNotes,text13);
const train13=[["SE 02","Hà Nội","06:20","03"],["SNT 4","Nha Trang","08:45","01"],["SPT 2","Phan Thiết","10:10","04"],["SE 22","Đà Nẵng","11:55","02"]];
const routes13=[["SGN","HAN","08:40","10:50"],["HAN","DAD","14:15","15:40"],["DAD","SGN","18:20","19:45"]];
function mark13(x,p){
 const k=x.panel,wrap=body=>'<div class="scene13 '+k+'">'+body+'</div>';
 const img=name=>'<img draggable="false" src="'+p.files[x.src]+'" alt="'+name+'">';
 const btn=(id,name,ext="")=>'<button type="button" data-t13="'+id+'" '+ext+'>'+name+'</button>';
 const tabs=(names,group="opt")=>'<nav>'+names.map((name,i)=>btn(group+i,name,'aria-pressed="'+(i===0)+'"')).join('')+'</nav>';
 if(k==="exorbit")return wrap(img("Đường chân trời nhìn từ quỹ đạo")+'<header><small>MISSION CONTROL　 /　01</small><strong>Cận Điểm</strong></header><div class="scope13"><i></i><i></i><i></i><div><b></b></div></div><aside>'+tabs(["Aster","Mira","Eos"])+'<output></output>'+btn("spin","Ⅱ　Tạm dừng")+'</aside>');
 if(k==="exstylex")return wrap('<b>ĐƯỜNG <br>BĂNG</b><div class="portrait13">'+img("Áo khoác bạc cổ đứng")+'</div><aside><small>DROP　03　 /　 UNISEX</small>'+tabs(["Bạc","Lam","Lửa"])+'</aside><footer>'+tabs(["S","M","L"],"size")+'<output></output></footer>');
 if(k==="exrail")return wrap('<header><strong>Giờ tàu</strong>'+tabs(["Tàu đi ↗","Tàu đến ↙"])+'</header><div class="rows13"><small><span>CHUYẾN</span><span>ĐIỂM ĐẾN</span><span>GIỜ</span><span>GA</span></small>'+train13.map(([a,b,c,d],i)=>btn("row"+i,'<span>'+a+'</span><span>'+b+'</span><time>'+c+'</time><i>'+d+'</i>')).join("")+'</div><output></output>');
 if(k==="excare")return wrap('<header><small>SẢNH A　 /　 MÔ PHỎNG</small><strong>Lấy số khám</strong></header><div class="queues13">'+["Nội tổng quát","Tai mũi họng","Răng hàm mặt"].map((t,i)=>btn("opt"+i,'<i>0'+(i+1)+'</i>'+t+'<span>→</span>')).join('')+'</div><aside><small>PHIẾU MINH HỌA</small><output></output><em></em>'+btn("take","Lấy số ngay")+'</aside>');
 if(k==="exjet")return wrap(img("Máy bay trên tầng mây")+'<header><small>CHUYẾN BAY　 /　 MÔ PHỎNG</small><strong>Đi đâu nhỉ?</strong>'+tabs(["Hà Nội","Đà Nẵng","Sài Gòn"])+'</header><div class="pass13"><b></b><span></span>'+tabs(["Cửa sổ","Lối đi"],"seat")+btn("fly","Tải thẻ mẫu ↓")+'</div>');
 if(k==="exbun")return wrap('<div class="bowl13">'+img("Bún thịt nướng và chả giò")+'</div><header><small>BẾP MỞ　 /　 08–20H</small><strong>Bún thịt<br>nướng.</strong></header><aside>'+tabs(["Thường","Đặc biệt"]) +btn("roll","＋ Thêm chả giò",'aria-pressed="false"')+'<div>'+btn("less","−",'aria-label="Bớt tô"')+'<b>1</b>'+btn("more","+",'aria-label="Thêm tô"')+'</div><output></output>'+btn("bill","Xem đơn ↗")+'</aside><div hidden class="bill13"><b>Phiếu tạm tính</b><pre></pre>'+btn("return","Quay lại")+'</div>');
 if(k==="exstop")return wrap('<header><strong>MỞ 24</strong><small>SHOP　 /　 24 GIỜ</small></header><div class="soda13">'+["CHANH","ĐÀO","MƠ","NHO"].map((n,i)=>btn("opt"+i,'<i>'+n+'</i><span>A'+(i+1)+'</span>')).join("")+'</div><aside><output></output>'+btn("drop","Lấy lon ↓")+'<div class="tray13"></div></aside>');
 if(k==="exparcel")return wrap('<svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><pattern id="map13'+x.id+'" patternUnits="userSpaceOnUse" width="144" height="120" patternTransform="rotate(-20)"><path d="M0 0H144V120H0Z M72 0V120 M72 52H144" fill="#e3e4da" stroke="#fff" stroke-width="6"/></pattern></defs><rect width="1000" height="620" fill="url(#map13'+x.id+')"/><path d="M-10 0Q600 320 540 -10T800 620" stroke="#9ed8e9" stroke-width="54" fill="none"/><path d="M181 471L295 426 244 280 485 193 513 266 752 182 784 252 900 209" stroke="#252b22" stroke-width="9" fill="none" stroke-linejoin="round" stroke-dasharray="15 8"/><path class="path13" d="M181 471L295 426 244 280 485 193 513 266 752 182 784 252 900 209" pathLength="100" stroke="#1c2618" stroke-width="10" fill="none" stroke-linejoin="round"/><g class="van13"><circle r="29" stroke="#19231c" stroke-width="4" fill="#beef38"/><path d="M-13 -7L0 -14L13 -7V8L0 15L-13 8ZM0 15V0L-13 -7M0 0L13 -7" stroke="#19231c" stroke-width="3" fill="none"/></g></svg><header><small>ĐƠN MẪU　 /　 NG–028</small><strong>Kiện của bạn</strong></header><aside><output></output>'+tabs(["Điểm gửi","Tại kho","Đã giao"])+'</aside>');
}
function boot13(face,x,reduce,edit){
 const root=face.firstChild,k=x.panel,q=a=>root.querySelector(a),bt=a=>q('[data-t13="'+a+'"]'),out=q("output"),quiet=reduce||edit;
 if(quiet)root.classList.add("quiet13");
 const state={opt:0,row:0,size:0,seat:0},cash=v=>v.toLocaleString("vi-VN")+" đ";
 let qty=1,roll=false,taken=false,spin=!quiet,io;
 function pulse(el,from="translateY(8px)"){
  if(!quiet)el.animate([{opacity:.2,transform:from},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})
 }
 function paint(){
  const i=state.opt;
  for(const el of root.querySelectorAll("button")){
    const m=el.dataset.t13.match(/^([a-z]+)(\d+)$/);if(m)el.setAttribute("aria-pressed",+m[2]===state[m[1]])
  }
  if(k==="exorbit"){
   q(".scope13").style.setProperty("--s",[1,.78,.58][i]);q("header small").textContent="MISSION CONTROL　 /　0"+(i+1);
   q(".scope13 div").style.animationDuration=[16,12,9][i]+"s";root.classList.toggle("pause13",!spin);bt("spin").textContent=spin?"Ⅱ　Tạm dừng":"▷　Chạy";
   out.textContent=["620 km　/　97 phút","510 km　/　95 phút","410 km　/　93 phút"][i]
  }
  if(k==="exstylex"){
   root.style.setProperty("--shift",[0,125,265][i]+"deg");
   out.textContent=["Bạc","Lam","Lửa"][i]+"　 /　"+"SML"[state.size]+"　 /　"+[66,69,72][state.size]+" cm"
  }
  if(k==="exrail"){
   q(".rows13 small span:nth-child(2)").textContent=i?"ĐIỂM ĐI":"ĐIỂM ĐẾN";
   train13.forEach((a,j)=>{bt("row"+j).querySelector("time").textContent=i?["13:20","14:30","16:10","19:05"][j]:a[2]});
   const v=train13[state.row];out.textContent=v[0]+"　·　"+(i?"Từ ":"Đi ")+v[1]+"　·　Sân ga "+v[3]
  }
  if(k==="excare"){
   out.textContent=taken?["A042","B019","C025"][i]:"— — —";q("em").textContent=taken?"Phòng 0"+(i+1)+"　·　Số mẫu":"Đã chọn phòng 0"+(i+1);
   bt("take").textContent=taken?"Lấy lại từ đầu":"Lấy số ngay"
  }
  if(k==="exjet"){
   const [a,b,t,u]=routes13[i];q(".pass13 b").textContent=a+"　✈　"+b;
   q(".pass13 span").textContent=t+" – "+u+"　 /　"+(state.seat?"14C":"14A")
  }
  if(k==="exbun"){
   bt("roll").setAttribute("aria-pressed",roll);bt("roll").textContent=roll?"✓ Đã thêm chả giò":"＋ Thêm chả giò";
   bt("less").disabled=qty<=1;bt("more").disabled=qty>=10;q("aside b").textContent=qty;
   out.textContent=cash((45000+15000*i+(roll?8000:0))*qty);
   q("pre").textContent="Bún thịt nướng × "+qty+"\n"+(i?"Đặc biệt":"Thường")+(roll?" + chả giò":"")+"\n\nTổng　"+out.textContent+"\n\nĐơn minh họa"
  }
  if(k==="exstop")out.textContent="A"+(i+1)+"　/　"+cash([12000,16000,14000,16000][i]);
  if(k==="exparcel"){
   const path=q(".path13"),len=path.getTotalLength(),pct=[0,53,100][i],point=path.getPointAtLength(len*pct/100);
   path.style.strokeDasharray=pct+" 100";q(".van13").style.transform="translate("+point.x+"px,"+point.y+"px)";
   out.textContent=["08:30　Đã nhận kiện","11:15　Đang chia tuyến","14:20　Giao thành công"][i]
  }
 }
 if(k==="exstylex"){const clone=q("img").cloneNode();clone.alt="";q(".portrait13").append(clone)}
 paint();if(edit)return;
 if(k==="exorbit"){io=new IntersectionObserver(([e])=>root.classList.toggle("hidden13",!e.isIntersecting));io.observe(root)}
 root.onclick=e=>{
  const el=e.target.closest("button");if(!el)return;const a=el.dataset.t13,m=a.match(/^([a-z]+)(\d+)$/);
  if(m){state[m[1]]=+m[2];taken=false}
  if(a==="spin")spin=!spin;
  if(a==="take"){taken=!taken;pulse(q("aside"),"scale(.94)")}
  if(a==="fly"){
    const d=document.createElement("a");d.download="the-mau.txt";d.href="data:text/plain;charset=utf-8,"+encodeURIComponent("THẺ MINH HỌA · KHÔNG CÓ GIÁ TRỊ LÊN MÁY BAY\n"+q(".pass13 b").textContent+"\n"+q(".pass13 span").textContent);d.click()
  }
  if(a==="roll")roll=!roll;
  if(a==="less"||a==="more")qty+=a==="more"?1:-1;
  if(a==="bill"||a==="return"){
   const open=a==="bill";q(".bill13").hidden=!open;q("aside").inert=open;bt(open?"return":"bill").focus();if(open)pulse(q(".bill13"))
  }
  if(a==="drop"){
    const clone=bt("opt"+state.opt).querySelector("i").cloneNode(true);clone.style.setProperty("--can",getComputedStyle(bt("opt"+state.opt).querySelector("i")).getPropertyValue("--can"));q(".tray13").replaceChildren(clone);
    if(!quiet)clone.animate([{transform:"translateY(-150%) rotate(5deg)"},{transform:"translateY(6%) rotate(87deg)",offset:.74},{transform:"translateY(-9%) rotate(93deg)",offset:.89},{transform:"rotate(90deg)"}],{duration:530,easing:"ease-in"})
  }
  paint();
  if(k==="exrail"&&m?.[1]==="opt")for(const el of root.querySelectorAll("time"))pulse(el,"rotateX(88deg)");
  if(k==="exjet"&&m?.[1]==="opt")pulse(q(".pass13"),"translateX(12%)");
  if(k==="exbun"&&m)pulse(q(".bowl13"),"rotate(-17deg) scale(.9)")
 };
 return ()=>io?.disconnect()
}
