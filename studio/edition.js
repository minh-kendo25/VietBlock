// Standalone scene widgets used in preview, HTML and exported modules.
function editionMarkup(k,s={}){
 const view=(name,body)=>'<div class="ed '+name+'">'+body+'</div>';
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const btn=(name,label,x="")=>'<button type="button" data-ed="'+name+'" '+x+'>'+label+'</button>';
 const svg=(width,height,shapes,mode="xMidYMid meet")=>'<svg aria-hidden="true" viewBox="0 0 '+width+' '+height+'" preserveAspectRatio="'+mode+'">'+shapes+'</svg>';
 if(["edroast","edrsvp","edhours"].includes(k))return editionDetail(k,view,btn);
 if(k==="edsignal"){
   const bars=many(145,i=>{
     const t=i/144,amp=10+Math.cos(t*12)**2*48+104*Math.exp(-Math.pow((t-.49)*6,2)),h=amp*(.24+.76*Math.sin(197*t)**2);
     return '<rect x="'+(i*8.33)+'" y="'+(165-h)+'" width="5.8" height="'+(h*2)+'" style="animation-delay:-'+((i*57)%920)+'ms"/>'
   });
   return view("ed-signal",svg(1200,330,bars,"none"))
 }
 if(k==="edluma")return view("ed-luma","")
 if(k==="edart"){
  const a=svg(350,420,'<rect width="350" height="420" fill="#ef5723"/><circle cx="184" cy="220" r="139" fill="#ffd887"/>'+many(11,i=>'<path d="M184 220 Q105 200 90 164 C159 155 182 181 184 220" transform="rotate('+i*32.73+' 184 220)" fill="#ff6133" stroke="#ffd887" stroke-width="7"/>')+'<circle cx="184" cy="220" r="22" fill="#fff1c5"/><path d="M153 81Q60 108 31 19Q132 5 153 81M191 79Q229 4 313 26Q300 98 191 79" fill="#29422c"/>');
  const b=svg(350,420,'<rect width="350" height="420" fill="#b2aeff"/><circle cx="197" cy="118" r="73" fill="#fef6bc"/>'+many(24,i=>'<path d="M-50 '+(169+i*11)+'q98 '+(-97+i*5)+' 214 0t238 0" fill="none" stroke-width="12" stroke="'+(i%2?"#212980":"#d1e6ff")+'"/>')+'<path d="M150 163L20 163 141 45ZM156 164L219 164 159 69ZM25 174H236L207 190H61Z" fill="#fd5c23"/>');
  const c=svg(350,420,'<rect width="350" height="420" fill="#bad45f"/>'+many(9,i=>'<path d="M-25 374V155a117 117 0 0 1 234 0v218" fill="none" stroke="'+(i%2?"#efc9f6":"#15432e")+'" stroke-width="24" transform="translate('+i*17+' '+i*13+')"/>')+'<circle cx="243" cy="150" r="67" fill="#ffed9d"/><rect x="0" y="354" width="350" height="66" fill="#15432e"/>');
  return view("ed-art",[a,b,c].map((art,j)=>btn("art"+j,art.replace('xMidYMid meet','xMidYMid slice')+'<span>'+["Mùa cam","Vệt nắng","Khoảng thở"][j]+' ↗</span>','aria-pressed="false"')).join("")+'<output aria-live="polite">Chạm vào tranh để xem gần</output>')
 }
 if(k==="edratio")return view("ed-ratio",'<div class="ed-wheel"><b>56%</b></div><div><strong>Nguồn đơn</strong>'+["Cửa hàng","Website","Đối tác"].map((n,j)=>'<p>'+n+'<b>'+[56,29,15][j]+'%</b></p>').join("")+'</div>');
 if(k==="edqueue"){
  return view("ed-queue",'<div class="ed-console"><header><span>● ● ●</span> &nbsp; main.js</header><pre><small>1</small> <em>const</em> jobs = <em>new</em> Queue()\n<small>2</small> \n<small>3</small> jobs.push(<b>"scale"</b>, photo)\n<small>4</small> jobs.push(<b>"compress"</b>)\n<small>5</small> jobs.push(<b>"export"</b>)\n<small>6</small> <em>await</em> jobs.run()</pre></div><div class="ed-tasks"><header>Hàng đợi · Mô phỏng</header><ol>'+['Đổi kích thước','Nén ảnh','Xuất WebP'].map((n,j)=>'<li><span>0'+(j+1)+' / '+n+'</span><b>Đợi</b></li>').join("")+'</ol><footer>'+btn("run","▶ &nbsp; Chạy thử")+'<output aria-live="polite">0 / 3</output></footer></div>')
 }
 if(k==="eddesk"){
  const busy=[2,5,8,11];
  return view("ed-desk",'<div class="ed-room"><small>CỬA SỔ　↗</small><section class="ed-desks">'+many(12,j=>btn('d'+j,'A'+(j+1).toString().padStart(2,'0'),(busy.includes(j)?'disabled':'')+' aria-pressed="'+(j===0)+'"'))+'</section><div class="ed-sofa">Sảnh</div><div class="ed-kitchen">Bếp</div><div class="ed-steps"></div></div><div class="ed-choice"><small>BÀN LÀM VIỆC</small><h2>A01</h2><div>'+btn("am","Sáng",'aria-pressed="true"')+btn("pm","Chiều",'aria-pressed="false"')+btn("all","Cả ngày",'aria-pressed="false"')+'</div><output aria-live="polite">07:00 – 12:00 · 60.000 đ</output><a href="mailto:tram@example.com?subject=A01%20-%20Sang">Hỏi giữ chỗ ↗</a></div>')
 }
 if(k==="edplan"){
  const paths='<path d="M70 60H800V352H70ZM70 257H188V350M70 210H188V60M236 60V167M236 212V352M406 60V307H536M580 61V351M580 199H803M714 200V350" stroke-width="6"/><path d="M120 2V400M510 2V400M10 124H838M10 272H832" opacity=".4" stroke-dasharray="6 6"/><path d="M70 212Q108 212 108 251H70M406 307Q358 307 358 352H406M580 140Q524 140 524 198H580"/><rect x="267" y="104" width="110" height="186" rx="53"/>'+many(12,i=>'<path d="M'+(410+i*14)+' 231v73"/>')+many(6,i=>'<circle cx="'+(455+Math.cos(i*1.05)*29)+'" cy="'+(142+Math.sin(i*1.05)*31)+'" r="32"/>')+'<rect x="617" y="66" width="153" height="109"/><rect x="640" y="72" width="48" height="25"/><rect x="698" y="72" width="48" height="25"/><path d="M70 37H801M70 28V45M800 28V45"/>';
  return view("ed-plan",'<div hidden>'+svg(870,406,'<g stroke="currentColor" fill="none" stroke-width="1.8">'+paths+'</g>')+'</div>'+btn("plan","＋ Mặt bằng",'aria-pressed="false"'))
 }
 if(k==="edpin")return view("ed-pin",["Tách sỏi · 150k","Bình bầu · 480k","Men rêu mờ"].map((t,j)=>btn("pin"+j,'<span>'+t+'</span>','aria-label="'+t+'" aria-pressed="false"')).join(""));
 if(k==="edmark")return view("ed-mark",svg(168,168,'<circle fill="#a42111" cx="84" cy="84" r="81" stroke="#ffeab1" stroke-width="4"/><circle fill="none" cx="84" cy="84" r="69" stroke="#ffeab1"/>'+many(16,i=>'<path d="M84 33L84 135" stroke="#ffeab1" stroke-width="3" transform="rotate('+i*11.25+' 84 84)"/>')+'<circle cx="84" cy="84" r="26" fill="#ffeab1"/><path fill="#a42111" d="M67 89Q65 58 98 67Q76 68 78 82T68 95M100 74Q103 106 70 99Q85 98 84 85T98 70"/>'))
 if(k==="edleaf")return view("ed-leaf",svg(190,165,'<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 161Q28 90 171 10M44 104Q39 66 71 35Q97 54 44 104ZM69 83Q106 100 136 66Q89 53 69 83ZM112 45Q102 12 127 5Q132 22 112 45Z"/>'+many(8,j=>'<ellipse cx="153" cy="96" rx="13" ry="27" transform="rotate('+45*j+' 153 115)"/>')+'</g>'))
 if(k==="edbreath")return view("ed-breath",'<div class="ed-pulse">'+many(8,i=>'<i style="--a:'+i*45+'deg"></i>')+'</div><h1>Thở chậm.</h1>'+btn("breath","Bắt đầu  ·  1 phút",'aria-pressed="false"')+'<output>4 giây hít vào　 /　 6 giây thở ra</output>');
 if(k==="edpress")return view("ed-press",'<div><span>C</span><span>h</span><span>ữ</span><span>.</span></div><footer><small>XƯỞNG CHỮ　 /　 08</small>'+btn("print","Đảo kiểu chữ ↻")+'</footer>');
 return ""
}
function startEdition(f,k,root){
 const el=f.querySelector(".ed");if(!el)return;
 if(["edroast","edrsvp"].includes(k))return startDetail(el,k);
 const get=q=>el.querySelector(q),all=q=>Array.from(el.querySelectorAll(q)),out=get('output');
 let job=0,breath=0,style=0,desk=0,slot="am";
 const group=(q,b)=>all(q).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
 el.onclick=e=>{
  const b=e.target.closest("[data-ed]");if(!b)return;
  const key=b.dataset.ed;
  if(k==="edplan"){
    const plan=get("div");plan.hidden=!plan.hidden;b.textContent=plan.hidden?"＋ Mặt bằng":"− Ảnh thực tế";b.setAttribute("aria-pressed",!plan.hidden);
  }
  if(k==="edpin")group('button',b.matches('[aria-pressed=true]')?null:b);
  if(k==="edart"){
    const j=+key.slice(-1),on=b.getAttribute("aria-pressed")!=="true";
    group("button",on?b:null);el.classList.toggle("reading",on);
    out.textContent=on?["Nhận diện cho vườn cam ở Bảo Lộc","Bìa sách ảnh dọc bờ biển miền Trung","Chỉ dẫn cho nhà triển lãm"][j]:"Chạm vào tranh để xem gần";
    root.querySelector('canvas[data-pair="work"]')?.variant?.(j)
  }
  if(k==="eddesk"){
    if(key.startsWith("d")){desk=+key.slice(1);group(".ed-desks button",b)}
    else{
      slot=key;group(".ed-choice button",b);
      all(".ed-desks button").forEach((x,i)=>{x.disabled=({am:[2,5,8,11],pm:[0,3,8,11],all:[0,2,3,5,8,11]})[slot].includes(i)});
      const ds=all(".ed-desks button");if(ds[desk].disabled)desk=ds.findIndex(x=>!x.disabled);group(".ed-desks button",ds[desk])
    }
    get("h2").textContent=all(".ed-desks button")[desk].textContent;
    out.textContent=({am:"07:00 – 12:00 · 60.000 đ",pm:"13:00 – 18:00 · 60.000 đ",all:"07:00 – 22:00 · 100.000 đ"})[slot];
    get("a").href="mailto:tram@example.com?subject="+encodeURIComponent(get("h2").textContent+" · "+out.textContent)
  }
  if(k==="edpress")el.dataset.style=++style%3;
  if(k==="edqueue"){
    const rows=all("li b");let i=0;b.disabled=true;
    const tick=()=>{
      rows.forEach((x,j)=>{x.textContent=j<i?"Xong":j===i?"Đang chạy":"Đợi";x.style.color=j<i?"#ccff66":j===i?"#ffc476":"#b7b7af"});
      out.textContent=i+" / 3";if(i++===3){b.disabled=false;b.textContent="↺ Chạy lại"}else job=setTimeout(tick,520)
    };tick()
  }
  if(k==="edbreath"){
    const stop=()=>{clearInterval(breath);breath=0;b.textContent="Bắt đầu  ·  1 phút";get('h1').textContent="Thở chậm.";b.setAttribute('aria-pressed','false');el.classList.remove('running');out.textContent="4 giây hít vào　 /　 6 giây thở ra"};
    if(breath){stop();return}
    const t=Date.now();b.setAttribute('aria-pressed','true');el.classList.add("running");b.textContent="Dừng";
    const tick=()=>{const n=Math.floor((Date.now()-t)/1000);if(n>=60){stop();out.textContent="Đã hoàn thành 6 nhịp thở.";return}
    get("h1").textContent=n%10<4?"Hít vào":"Thở ra";out.textContent=(n%10<4?4-n%10:10-n%10)+" giây　 /　 Nhịp "+(1+Math.floor(n/10))+" trên 6"};tick();breath=setInterval(tick,250)
  }
 };
 return ()=>{clearTimeout(job);clearInterval(breath)}
}


// Additional interactive bands in the middle of the page.
function editionDetail(k,view,btn){
 if(k==="edroast")return view("ed-roast",
  '<div class="ed-menu">'+["Mây sớm","Nâu số 3","Đất đỏ"].map((t,i)=>btn("pick"+i,"0"+(i+1)+"　"+t,'aria-pressed="'+(!i)+'"')).join("")+'</div>'+
  '<div class="ed-sample"><div class="ed-saucer" aria-hidden="true"></div><div aria-live="polite"><small>RANG SÁNG　 /　 ARABICA</small><p>Hương cam và hoa trắng.</p><a href="mailto:nau@example.com?subject=M%C3%A2y%20s%E1%BB%9Bm">165.000 đ　/　250 g ↗</a></div></div>')
 if(k==="edrsvp")return view("ed-rsvp",'<h2>Mình sẽ đến cùng…</h2><div class="ed-steppers">'+btn("less","−",'aria-label="Bớt một khách" disabled')+'<output aria-live="polite">1 khách</output>'+btn("more","+",'aria-label="Thêm một khách"')+'</div><label><input type="checkbox"> Đăng ký xe chung</label><a href="mailto:may@example.com?subject=RSVP%201">Soạn thư phản hồi ↗</a>')
 return view('ed-hours','<div><span>07:00</span><span>12:00</span><span>17:00</span><span>22:00</span></div>'+["Bàn bên cửa sổ","Phòng tập trung","Phòng nhóm"].map((n,j)=>'<div><strong>'+n+'</strong><b style="--left:'+([0,33,60][j])+'%;width:'+([33,40,40][j])+'%">'+["Ca sáng","Ca chiều","Cuối ngày"][j]+'</b></div>').join(''))
}
function startDetail(el,k){
 const mail=el.querySelector("a");
 if(k==="edroast"){
  const tastes=[["SÁNG","ARABICA","Hương cam và hoa trắng.",165,"#a74512","Mây sớm"],["VỪA","PHỐI TRỘN","Vị hạt dẻ, hợp với sữa tươi.",125,"#693210","Nâu số 3"],["ĐẬM","ROBUSTA","Vị cacao và đường cháy.",95,"#30190c","Đất đỏ"]];
  el.querySelectorAll("button").forEach((b,j)=>b.onclick=()=>{
    el.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",String(t===b)));
    const [tone,type,detail,price,color,title]=tastes[j];
    el.style.setProperty("--bean",color);
    el.querySelector("small").textContent="RANG "+tone+"　 /　 "+type;
    el.querySelector("p").textContent=detail;
    mail.textContent=price+".000 đ　/　250 g ↗";mail.href="mailto:nau@example.com?subject="+encodeURIComponent(title+" · 250 g")
  });return
 }
 let count=1;
 const update=()=>{
   el.querySelector("output").textContent=count+" khách";
   el.querySelector("[data-ed=less]").disabled=count===1;
   el.querySelector("[data-ed=more]").disabled=count===10;
   mail.href="mailto:may@example.com?subject="+encodeURIComponent("Dự tiệc · "+count+" khách"+(el.querySelector("input").checked?" · Đi xe chung":""))
 };
 el.querySelectorAll("button").forEach((b,j)=>b.onclick=()=>{count+=j?1:-1;update()});
 el.querySelector("input").onchange=update;update()
}
