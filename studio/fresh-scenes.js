// Five self-contained demos, shared by Studio, HTML and React exports.
function freshMarkup(key, project) {
  const shell = html => '<div class="fr7 '+key+'">'+html+'</div>';
  if (key === 'freshmetro') {
    const route = (start,end,where,label) => '<label><small>'+label+'</small><select aria-label="'+label+'" data-route="'+where+'">'+metroStops().map(([name],j)=>'<option value="'+j+'" '+(j===(where==='a'?start:end)?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';
    return shell('<div class="f7-plan">'+route(1,5,'a','GA ĐI')+'<button type="button" aria-label="Đổi chiều" data-switch>⇄</button>'+route(1,5,'b','GA ĐẾN')+'<output aria-live="polite">'+metroFare(1,5)+'</output></div><div class="f7-network">'+metroMap(1,5,false)+metroMap(1,5,true)+'</div><div class="f7-line"><b>M1</b> Chạm hai ga để chọn tuyến <span>Sơ đồ mẫu</span></div>');
  }
  if (key==='freshbep') {
    return shell('<div class="f7-recipe"><div class="f7-flavor">CƠM NHÀ &ensp; / &ensp; 07</div><h1>Bún<br>thịt nướng</h1><p>Hành phi giòn, rau vừa hái<br>và nước mắm tỏi ớt.</p></div>'+freshBowl()+
    '<aside><div class="f7-count"><button aria-label="Bớt một phần" data-port="-1">−</button><output aria-live="polite">2 phần</output><button aria-label="Thêm một phần" data-port="1">+</button></div><div class="f7-list">'+[['Bún tươi',200],['Thịt vai',120],['Đậu phộng',10],['Rau thơm',50],['Đồ chua',30]].map(([s,n])=>'<label><input type="checkbox"><span>'+s+'</span><b data-w="'+n+'">'+n*2+' g</b></label>').join('')+'</div><small>Đánh dấu món đã chuẩn bị</small></aside>');
  }
  if(key==='freshfilm'){
    const frames=project?.items?.filter(i=>i.frameStrip&&/^data:image\/(png|webp|jpeg);base64,[a-z\d+/=]+$/i.test(project.files[i.src])).sort((a,b)=>a.frameStrip-b.frameStrip)||[];
    if(!frames.length){
      const fallback=project?.items.find(x=>x.panel===key&&/^data:image\/(png|webp|jpeg);base64,[a-z\d+/=]+$/i.test(project.files[x.src]));
      if(fallback)frames.push({src:fallback.src,text:'Khung hình đầu tiên'})
    }
    if(!frames.length)return shell('<p>Thêm ảnh từ bộ Khổ 35 để mở buồng tối.</p>');
    return shell('<div class="f7-slides">'+frames.map((x,i)=>'<figure data-i="'+i+'" '+(i?'hidden':'')+'><img alt="'+esc(x.text)+'" src="'+project.files[x.src]+'"><figcaption>'+esc(x.text)+'</figcaption></figure>').join('')+'</div><div class="f7-darkroom"><div><button aria-label="Ảnh trước" data-step="-1">←</button><output aria-live="polite">01 / 0'+frames.length+'</output><button aria-label="Ảnh sau" data-step="1">→</button></div><div><button aria-pressed="true" data-tone="0">Màu</button><button aria-pressed="false" data-tone="1">Đơn sắc</button><button aria-pressed="false" data-tone="2">Âm bản</button></div><label>EV<input aria-label="Bù sáng" type="range" min="-20" max="20" value="0"><output>0.0</output></label></div>');
  }
  if(key==='freshset'){
    return shell('<div class="f7-match"><h1>Bán kết nữ</h1><span>Đơn nữ &ensp; / &ensp; Sân cứng</span><b>HIỆP 03</b></div><div class="f7-court">'+tennisCourt(0)+'</div><div class="f7-points" role="group" aria-label="Xem lại điểm">'+['Giao bóng','Thuận tay','Trái tay'].map((s,i)=>'<button data-rally="'+i+'" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')+'</div>')
  }
  if(key==='freshchu'){
    return shell('<div class="f7-proof"><div class="f7-ticks"><i>01</i><i>02</i><i>03</i><i>04</i><i>05</i><i>06</i></div><div class="f7-word" data-print="Nắng">Nắng</div></div><div class="f7-font"><label>THỬ CHỮ<input type="text" aria-label="Nhập chữ mẫu" value="Nắng" maxlength="8" spellcheck="false"></label><div><button aria-pressed="true" data-type="0">Có chân</button><button aria-pressed="false" data-type="1">Không chân</button></div><label>GIÃN CHỮ<input type="range" min="-7" max="8" value="-5"></label><label>ĐỘ NỔI<input type="range" min="0" max="20" value="13"></label></div>');
  }
  return '';
}
function metroStops(){return [['Bến Thành',87,284,91,461],['Nhà hát',242,284,243,461],['Ba Son',419,107,388,316],['Văn Thánh',630,107,388,208],['Tân Cảng',807,284,490,106],['Thảo Điền',999,284,490,256]]}
function metroFare(a,b){
  const n=Math.abs(a-b);
  return n?'<b>'+n*3+' phút</b> '+n+' chặng &nbsp; · &nbsp; '+(7000+n*1000).toLocaleString("vi-VN")+' đ':'Chọn ga khác làm điểm đến';
}
function metroMap(a,b,mobile){
  const stops=metroStops().map(([s,x,y,u,v])=>[s,mobile?u:x,mobile?v:y]);
  const path=list=>list.map(([,x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
  const selected=stops.slice(Math.min(a,b),Math.max(a,b)+1);
  if(a>b)selected.reverse();
  const river=mobile?'M60 -20 Q54 201 201 237 T303 528 L311 635':'M155 -60 Q287 44 351 251 T807 362 Q930 340 924 189 T1086 -64';
  const cross=mobile?'M-8 89H134L388 343V616 M18 659L237 660L459 438H662':'M106 -20 L418 292H500L629 421V478 M807 -26V284L986 460H1300';
  const e=mobile?27:23,points=mobile?[[0,63],[0,-36],[-81,8],[-100,10],[0,-36],[0,59]]:[[0,56],[0,-38],[0,-36],[0,-36],[0,62],[0,-37]];
  return '<svg class="'+(mobile?'f7-narrow':'f7-wide')+'" viewBox="0 0 '+(mobile?'600 565':'1100 429')+'" role="img" aria-label="Từ '+stops[a][0]+' đến '+stops[b][0]+'"><g fill="none">'+
  '<path d="'+river+'" stroke="#a9d2f6" stroke-width="51"/><path d="'+cross+'" stroke="#f19847" stroke-width="10" stroke-linejoin="round"/><path d="'+(mobile?'M-4 107L144 107L388 351V581':'M-10 5L284 300H500L615 438V478')+'" stroke="#ef8c9c" stroke-width="10" stroke-linejoin="round"/>'+
  '<path d="'+path(stops)+'" stroke="#c2c6d3" stroke-width="13"/><path d="'+path(selected)+'" stroke="#123ed3" stroke-width="14" stroke-linejoin="round"/>'+
  '<path class="f7-train" d="'+path(selected)+'" stroke="#88ffca" pathLength="100" stroke-width="7" stroke-dasharray="4 96" stroke-linecap="round"/></g>'+
  stops.map(([name,x,y],i)=>'<g data-stop="'+i+'" style="cursor:pointer" transform="translate('+x+' '+y+')"><circle r="34" fill="transparent"/>'+(i===a||i===b?'<circle r="27" fill="#2744ff24"/><circle r="17" stroke-width="6" stroke="#fff" fill="#173bc7"/>':'<circle r="9" stroke="#142139" fill="#fff" stroke-width="4"/>')+'<text x="'+points[i][0]+'" y="'+points[i][1]+'" font-size="'+e+'" font-weight="600" text-anchor="middle" fill="#142139" stroke="#f5f3ea" stroke-width="7" paint-order="stroke">'+name+'</text></g>').join('')+
  (mobile?'':'<text x="695" y="377" fill="#185697" letter-spacing=".12em" font-size="13">SÔNG SÀI GÒN</text>')+'</svg>';
}
function freshBowl(){
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const sprig=(x,y,angle)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+repeat(5,i=>'<path transform="rotate('+i*46+')" d="M0 0Q-67 -45 -7 -114Q44 -75 0 0" fill="'+['#56851d','#399c55','#145e42','#358235','#76a115'][i]+'" stroke="#124a34" stroke-width="3"/><path transform="rotate('+i*46+')" d="M0 0L-7 -92M-4 -56L-24 -71" stroke="#cddc67" stroke-width="3"/>')+'</g>';
  return '<svg class="f7-dish" viewBox="0 0 700 690" aria-label="Bún thịt nướng với rau thơm, hành phi và đậu phộng" role="img">'+
  '<ellipse cx="349" cy="396" rx="291" ry="283" fill="#903109"/><circle cx="345" cy="376" r="286" fill="#fff7d4" stroke="#262d6b" stroke-width="6"/><circle cx="345" cy="376" r="261" stroke="#282fa7" stroke-width="4" fill="#f5deab"/>'+
  repeat(48,i=>'<path d="M334 100Q345 122 356 101Z" fill="#282fa7" transform="rotate('+i*7.5+' 345 376)"/>')+
  repeat(14,i=>'<ellipse transform="rotate('+i*14+' 395 392)" cx="416" cy="380" rx="'+(96+i*6)+'" ry="'+(175-i*6)+'" fill="none" stroke="'+(i%2?'#fff8d9':'#f8eac4')+'" stroke-width="11"/>')+
  sprig(213,357,-55)+sprig(249,244,25)+sprig(155,431,-35)+
  repeat(4,i=>'<g transform="translate('+(379+i*48)+' '+(234+i*35)+') rotate('+(28+i*13)+')"><ellipse rx="57" ry="90" fill="#91bb32" stroke="#174d2d" stroke-width="10"/><ellipse rx="43" ry="74" fill="#eedf7b"/>'+repeat(7,j=>'<ellipse cy="'+(j*18-54)+'" rx="15" ry="6" fill="#fffbd1"/>')+'</g>')+
  repeat(4,i=>'<g transform="translate('+(235+i*55)+' '+(409+i*37)+') rotate('+(-27+i*26)+')"><path d="M-110 -22 Q-92 -70 -33 -48 T36 -51 Q111 -31 102 14 Q79 85 17 53 Q-113 78 -110 -22" stroke="#642408" stroke-width="6" fill="#be4918"/><path d="M-91 -17Q-63 -55 -25 -33T53 -28" stroke="#f28c26" stroke-width="8" fill="none"/>'+repeat(6,j=>'<path transform="translate('+(-76+j*26)+' '+(Math.cos(j*3)*9)+')" d="M-4 -17 Q3 24 24 29" fill="none" stroke="#642408" stroke-width="8" stroke-linecap="round"/>')+'</g>')+
  repeat(23,i=>'<rect width="8" height="15" rx="2" transform="translate('+(486+Math.cos(i*2.31)*(24+i*3))+' '+(435+Math.sin(i*2.31)*(32+i*3))+') rotate('+i*101+')" fill="'+(i%2?'#2e6127':'#70a722')+'"/>')+
  repeat(25,i=>'<rect width="11" height="21" rx="5" x="-7" y="-8" transform="translate('+(331+Math.cos(i*17)*(22+i*6))+' '+(394+Math.sin(i*17)*(22+i*6))+') rotate('+i*77+')" stroke="#9c4718" stroke-width="2" fill="#fac36c"/>')+
  repeat(6,i=>'<g transform="translate('+(300+Math.sin(i*6)*122)+' '+(286+i*8)+') rotate('+(i*60)+')"><ellipse rx="25" ry="19" fill="#ed391b" stroke="#902115" stroke-width="2"/><path d="M-14 5Q-8 -19 13 -6L2 7Z" fill="#fd9d49"/><circle r="5" fill="#fff9c8"/></g>')+
  '<g class="f7-sticks"><path d="M394 380L628 19L648 30L404 386ZM426 396L668 70L685 83L435 399Z" fill="#442013"/><path d="M452 305L618 40M477 336L663 91" stroke="#cd7039" stroke-width="4"/></g></svg>';
}
function tennisCourt(i){
 const turns=[['6  4  3','3  6  2','40','30','176','M755 36Q634 18 533 273T235 394'],['6  4  3','3  6  2','40','40','94','M326 480Q623 159 720 116T808 37'],['6  4  4','3  6  2','4','2','103','M792 43Q626 -2 574 174T417 388L106 425']][i];
 return '<div class="f7-score"><div><b>Ngọc</b><small>'+turns[0]+'</small></div><strong>'+turns[2]+'</strong><span>–</span><strong>'+turns[3]+'</strong><div><b>Mai</b><small>'+turns[1]+'</small></div></div>'+
 '<svg viewBox="0 0 1100 480" aria-label="Quỹ đạo bóng" role="img" class="f7-field"><path d="M361 20H739L1009 456H91Z" fill="#1956cc"/><g fill="none" stroke="#f5ffed" stroke-width="3"><path d="M361 20H739L1009 456H91Z M410 20L217 456M690 20L884 456M380 88H720M550 88V316M279 316H821"/><path d="M275 160H825" stroke-width="38" opacity=".16"/><path d="M275 140H825M275 141V181M825 141V181" stroke-width="6"/></g>'+
 '<path class="f7-arc" d="'+turns[5]+'" fill="none" stroke="#e9ff48" stroke-width="6" pathLength="1"/><g class="f7-ball" style="--f7path:path(\''+turns[5]+'\');--f7end:translate('+[[236,393],[808,37],[106,425]][i].join('px,')+'px)"><circle r="24" fill="#dfff45"/><path d="M-22 7Q-2 0 -15 -17M15 17Q2 0 22 -7" stroke="#fff" stroke-width="4" fill="none"/></g></svg>'+
 '<div class="f7-speed" aria-live="polite"><small>Tốc độ</small><b>'+turns[4]+'</b> km/h</div>';
}
function startFresh(f,key,root,project){
 const q=s=>f.querySelector(s),all=s=>[...f.querySelectorAll(s)];
 const press=b=>all('button').forEach(el=>el.hasAttribute('aria-pressed')&&el.setAttribute('aria-pressed',el===b));
 if(key==='freshmetro'){
   const [a,b]=all("select");
   function redraw(){
     q("output").innerHTML=metroFare(+a.value,+b.value);
     q(".f7-network").innerHTML=metroMap(+a.value,+b.value,false)+metroMap(+a.value,+b.value,true)
   }
   a.onchange=b.onchange=redraw;
   let start=true;
   q('.f7-network').onclick=e=>{
     const station=e.target.closest('[data-stop]');if(!station)return;
     (start?a:b).value=station.dataset.stop;start=!start;redraw()
   };
   q('button').onclick=()=>{[a.value,b.value]=[b.value,a.value];redraw()}
 }else if(key==='freshbep'){
   let n=2;
   all("[data-port]").forEach(btn=>btn.onclick=()=>{
     n=Math.max(1,Math.min(10,n+Number(btn.dataset.port)));
     all("[data-port]").forEach(b=>b.disabled=n===1&&b.dataset.port==='-1'||n===10&&b.dataset.port==='1');
     q('output').textContent=n+" phần";
     all('[data-w]').forEach(el=>el.textContent=Number(el.dataset.w)*n+' g');
   })
 }else if(key==='freshfilm'){
   const frames=all('figure');let n=0,t=0;if(!frames.length)return;
   all('[data-step]').forEach(b=>b.onclick=()=>{
     n=(n+frames.length+Number(b.dataset.step))%frames.length;
     frames.forEach((x,i)=>x.hidden=i!==n);q('output').textContent='0'+(n+1)+' / 0'+frames.length
   });
   const range=q('input');
   function process(){const v=Number(range.value)/10;
    q('.f7-slides').style.setProperty('--film-fx',['saturate(1.08)','grayscale(1) contrast(1.14)','invert(1) hue-rotate(-16deg)'][t]+' brightness('+2**v+')');
    all('output')[1].textContent=(v>0?'+':'')+v.toFixed(1)}
   all('[data-tone]').forEach(b=>b.onclick=()=>{t=Number(b.dataset.tone);press(b);process()});
   range.oninput=process
 }else if(key==='freshset'){
   all('[data-rally]').forEach(b=>b.onclick=()=>{press(b);q('.f7-court').innerHTML=tennisCourt(Number(b.dataset.rally))})
 }else if(key==='freshchu'){
   const word=q('.f7-word'),[content,space,depth]=all('input');
   let font=0;
   function update(){
    const str=content.value.trim()||'Aa';
    word.dataset.print=word.textContent=str;
    word.style.fontFamily=font?'VB':'VSerif';
    word.style.fontWeight=font?800:600;
    word.style.letterSpacing=Number(space.value)/100+'em';
    word.style.textShadow=Array.from({length:+depth.value},(_,i)=>((i+1)*.008)+'em '+((i+1)*.007)+'em '+(i%3===2?'#850f24':'#e34825')).join(',')||'none';
    word.style.fontSize='min('+(Math.min(33,94/([...str].reduce((n,c)=>n+(/[WM@]/i.test(c)?1.3:.88)+Number(space.value)/100,0))))+'cqw,58cqh)';
   }
   all('[data-type]').forEach(b=>b.onclick=()=>{font=Number(b.dataset.type);press(b);update()});
   all('input').forEach(e=>e.oninput=update);update()
 }
}
