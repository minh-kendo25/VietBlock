function top13(){
 return '<section class="lead13"><div class="caption13"><span class="micro13"><i></i> VIETBLOCK　 /　 '+sites.length+' MẪU MÃ NGUỒN MỞ</span><h1 tabindex="-1">Website mẫu<span>.</span></h1><p class="paths13" data-original>'+paths13()+'</p></div>'+foldArt13()+'</section>'
}
// Each locale controls its own sentence order and the two interactive phrases.
function paths13(){
 const [before,pick,between,mix,after]={
  vi:["","Chọn mẫu web"," mà bạn thích, hoặc ","ghép từng phần"," theo ý bạn rồi tải về dưới dạng HTML hoặc React."],
  en:["","Choose a website template"," you like, or ","combine sections"," your way, then download your site as HTML or React."],
  ja:["お好きな","テンプレートを選ぶ","か、自由に","パーツを組み合わせて","、HTML または React 形式でダウンロードできます。"],
  ko:["마음에 드는 ","웹 템플릿을 선택","하거나 원하는 대로 ","섹션을 조합","한 뒤 HTML 또는 React로 다운로드하세요."],
  zh:["","选择网站模板","，或按自己的喜好","自由组合各个部分","，然后下载为 HTML 或 React。"]
 }[lang16];
 return before+'<button type="button" data-g="browse13" aria-controls="templates13">'+pick+'</button>'+between+
  '<button type="button" data-g="hint13" aria-controls="studio13">'+mix+'</button>'+after
}
function browseTemplates13(keyboard){
 const nav=gallery.querySelector(".gh"),controls=gallery.querySelector(".intro");
 const list=gallery.querySelector(".covers"),first=list.querySelector("article:not([hidden]) .poster");
 const destination=first?list:gallery.querySelector("#noHits");
 const y=controls.getBoundingClientRect().top,bar=nav.getBoundingClientRect().bottom;
 const firstRow=destination.getBoundingClientRect().top;
 // Leave filters in reach unless the open filter list would obscure the designs.
 const edge=firstRow-y<.44*(gallery.clientHeight-bar)?y:firstRow;
 if(keyboard)(first||destination.querySelector("button")).focus({preventScroll:true});
 gallery.scrollTo({top:gallery.scrollTop+edge-bar-16,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})
}
let stopHint13=()=>{};
function hintStudio13(source,keyboard){
 stopHint13();
 const target=gallery.querySelector("#studio13");
 if(!target)return;
 if(keyboard)target.focus({preventScroll:true});
 const from=source.getBoundingClientRect(),to=target.getBoundingClientRect();
 const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(!target.animate){target.focus({preventScroll:true});return}
 const fx=document.createElement("div"),animations=[];
 fx.className="spark13";fx.setAttribute("aria-hidden","true");
 gallery.append(fx);
 const play=(el,frames,opts)=>{
  const a=el.animate(frames,opts);animations.push(a);return a
 };
 const end=()=>{
  for(const a of animations)a.cancel();
  fx.remove();window.removeEventListener("resize",end);
  stopHint13=()=>{}
 };
 stopHint13=end;window.addEventListener("resize",end);
 const x0=from.left+from.width/2,y0=from.top+from.height/2;
 const x1=to.left+to.width/2,y1=to.top+to.height/2;
 const dx=x1-x0,dy=y1-y0;
 const ms=still?0:Math.round(Math.min(790,420+Math.hypot(dx,dy)*.28));
 if(!still){
  // The comet and its fading tail follow one curved path on the compositor.
  const curve=Array.from({length:33},(_,i)=>{
   const t=i/32,u=1-t,progress=t*t*(3-2*t);
   const x=x0+dx*(.86*progress+.14*t);
   const y=y0+dy*(progress+1.62*u*u*t);
   return {x,y}
  });
  const trail=curve.map(({x,y},j)=>{
   const a=curve[Math.max(0,j-1)],b=curve[Math.min(32,j+1)];
   const angle=Math.atan2(b.y-a.y,b.x-a.x);
   const step=Math.hypot(b.x-a.x,b.y-a.y)*16;
   return {pos:"translate3d("+x+"px,"+y+"px,0)",turn:" rotate("+angle+"rad)",length:Math.max(.45,step*15/ms/12*1.36)}
  });
  for(let i=8;i>=0;i--){
   const dot=document.createElement("i");fx.append(dot);
   const size=1-i*.095;
   play(dot,trail.map(({pos,turn,length},j)=>({
    transform:i?pos+turn+" scale("+length+","+(size*.54)+")":pos+" scale("+(j===0?.15:j===32?.58:1)+")",
    opacity:j===0?0:i?size*size*.84:1
   })),{duration:ms,delay:i?(i-.5)*15:0,easing:"cubic-bezier(.27,0,.69,1)"})
  }
  // Squash at impact, then rebound with progressively smaller hops.
  const hop=Math.min(11,to.top*.67);
  play(target,[
   {transform:"none"},{offset:.105,transform:"translateY(3px) scale(1.09,.86)"},
   {offset:.29,transform:"translateY(-"+hop+"px) scale(.97,1.09) rotate(-3deg)"},
   {offset:.46,transform:"translateY(1px) scale(1.06,.94)"},
   {offset:.62,transform:"translateY(-"+hop*.56+"px) rotate(2deg)"},
   {offset:.76,transform:"translateY(1px) scale(1.025,.97)"},
   {offset:.88,transform:"translateY(-2px)"},{transform:"none"}
  ].map(k=>({...k,easing:"ease-in-out"})),{duration:900,delay:ms});
  for(let i=0;i<8;i++){
   const fleck=document.createElement("b");fx.append(fleck);
   const a=(i+.5)*Math.PI/4;
   const start="translate3d("+x1+"px,"+y1+"px,0) rotate("+a+"rad)";
   const reach=Math.hypot(Math.cos(a)*to.width*.56,Math.sin(a)*to.height*.55);
   play(fleck,[{transform:start+" translateX(6px)",opacity:0},{offset:.22,opacity:1},
    {transform:start+" translateX("+(reach+24)+"px) scale(.2)",opacity:0}],{duration:475,delay:ms,easing:"ease-out"})
  }
 }
 const glow="0 0 0 3px var(--paper),0 0 0 5px var(--hot),0 0 24px #ff702b95";
 const halo=play(target,still?[{boxShadow:glow},{boxShadow:glow}]:[
  {boxShadow:"none"},{offset:.1,boxShadow:glow},{offset:.52,boxShadow:"0 0 0 8px #ff783700,0 0 18px #ff711960"},{boxShadow:"none"}
 ],{delay:ms,duration:1200});
 halo.onfinish=end
}
const guide13={
 how:['Bắt đầu với Studio','Chọn ảnh bìa để xem trang chạy thật. Thử các khổ màn hình, rồi chọn Dùng mẫu để đưa trang vào Studio.','Muốn tự ghép trang? Chọn Trang trắng và thêm từng phần từ Header, Body và Footer. Trong Vật liệu, mở Từ mẫu để lấy riêng một lớp.'],
 save:['Lưu và xuất dự án','Dùng mục Dự án để giữ phiên bản trên trình duyệt. Tải tệp .vietblock để mang sang máy khác hoặc để dự phòng.','Trong Studio, bấm Xuất để lấy HTML, dự án React hoặc gói bàn giao cho AI. Thay email, hình ảnh và dữ liệu mẫu trước khi chia sẻ.'],
 privacy:['Dữ liệu trên máy','Bản nháp, mẫu yêu thích và tùy chọn hiển thị được lưu trong trình duyệt này. Xóa dữ liệu trang hoặc đổi trình duyệt có thể làm mất bản lưu.','Ảnh bạn chọn có thể được nhúng vào tệp xuất. Kiểm tra tệp và các liên kết bên ngoài trước khi gửi cho người khác.'],
 rights:['Giấy phép sử dụng','Mã nguồn VietBlock dùng giấy phép MIT. Giữ thông báo bản quyền và giấy phép khi phân phối lại.','Ảnh, phông chữ và mô hình 3D có ghi chú riêng trong LICENSES.txt đi kèm gói tải. Nội dung và các giao dịch trong mẫu chỉ để minh họa.']
};
function tail13(){
 const ref='https://github.com/minh-kendo25/VietBlock',link=(path,label)=>'<a rel="noopener" target="_blank" href="'+ref+path+'">'+label+' ↗</a>';
 const btn=(k,t)=>'<button data-f13="'+k+'">'+t+'</button>';
 return '<div class="end13">'+btn("top","Về đầu trang ↑")+'</div><footer class="foot13"><div class="footgrid13"><div><strong>'+$(".brand svg").outerHTML.replaceAll("wing","footWing").replaceAll("flight","footFlight")+'VietBlock</strong><p>Thư viện mở cho người thiết kế và lập trình web. Tạo và lưu dự án ngay trong trình duyệt.</p>'+btn("new","Tạo trang trắng ↗")+'</div><div><h2>Thư viện</h2>'+btn("reset","Kho website")+btn("headers","Đầu trang")+btn("sections","Nội dung")+btn("footers","Chân trang")+'</div><div><h2>Hướng dẫn</h2>'+btn("how","Dùng Studio")+btn("save","Lưu và xuất")+btn("privacy","Quyền riêng tư")+btn("rights","Giấy phép")+'</div><div><h2>Cộng đồng</h2>'+link("","GitHub")+link("/issues","Báo lỗi, góp ý")+link("/pulls","Đóng góp")+btn("about","Về VietBlock")+'</div></div><div class="brand13" aria-hidden="true"><svg viewBox="0 0 1100 209"><text x="0" y="183" textLength="881" lengthAdjust="spacingAndGlyphs">VietBlock</text><g transform="translate(1005 110)">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" d="M-8 0V-91H9V0Z"/>').join('')+'</g></svg></div><div class="credits13"><span>© VietBlock　/　The Ocean Dev</span><span>Studio 14　·　MIT</span></div></footer>'
}
function controls13(){
 const container=gallery.querySelector('.genres'),btn=gallery.querySelector('.more13');
 if(!btn)return;
 const box=gallery.querySelector('.genres13');
 btn.onclick=()=>{
  const on=box.classList.toggle('all13');btn.setAttribute('aria-expanded',on);btn.firstChild.textContent=on?'Thu gọn ':'Tất cả chủ đề ';
  if(!on)container.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 };
 ribbon16(gallery.querySelector('.fold13'));invite17.init();
}
