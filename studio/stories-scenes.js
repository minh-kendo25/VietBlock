// All artwork is constructed locally with SVG, including the 16 sprite slices.
function storyPrints(){
 return [
  ["Lưu huỳnh","12.01","Vệt đen","Kho số 4","#f5c32a","#171513"],
  ["Phản âm","21.03","Mạch nước","Nhà gạch","#332478","#f6a6dc"],
  ["Mặt trời đôi","06.06","Bộ ba Cát","Sân thượng","#f14720","#fff0bc"],
  ["Nhảy sóng","19.08","Sên & Mèo","Ga cũ","#9acf82","#17244c"],
  ["Thả diều","04.12","Mai Phố","Rạp Hồng","#f5a8b5","#b22924"]
 ]
}
function storyMarkup(k,layer){
 const shell=s=>'<div class="st8 '+k+'">'+s+'</div>';
 const button=(cmd,txt,desc,pressed)=>'<button type="button" data-st="'+cmd+'" aria-label="'+desc+'"'+(pressed==null?'':' aria-pressed="'+pressed+'"')+'>'+txt+'</button>';
 if(k==="storybay"){
  return shell(storyCove()+'<div class="s8-journey"><span>01 / 03　 •　 20°54′ B</span><time>19:20</time></div><div class="s8-caption"><small>HẠ LONG 　 / 　 QUẢNG NINH</small><h2>Trăng lên</h2></div><div class="s8-light">'+["Đêm","Bình minh","Trưa"].map((n,i)=>button("sky"+i,n,n,i===0)).join("")+'</div>')
 }
 if(k==="storypixel"){
  return shell('<div class="s8-garage"><div class="s8-flag"></div><div class="s8-build"><b>GP–08</b><small>COUPÉ　/　TURBO</small></div><div class="s8-turn" tabindex="0" role="slider" aria-label="Góc xoay xe" aria-valuemin="0" aria-valuemax="359" aria-valuenow="33">'+storyCar()+'</div><div class="s8-unit">01 / 03 <b>Đỏ ớt</b></div><div class="s8-paint">'+["Đỏ ớt","Xanh biển","Vàng chanh"].map((n,i)=>button("color"+i,'<i></i>',n,!i)).join("")+'</div><div class="s8-spin">'+button("prev","←","Xoay trái")+button("explode","Tách lớp","Tách các lớp xe",false)+button("next","→","Xoay phải")+'</div></div>')
 }
 if(k==="storylift"){
  return shell('<div class="s8-glass">'+storyTower()+'</div><div class="s8-plate"><span>HÌNH 01　 /　 MẶT CẮT</span><h2>Thang <br>đối trọng</h2></div><div class="s8-floor">'+[2,1,0].map(i=>button("floor"+i,"0"+(i+1),"Tới tầng "+(i+1),i===0)).join("")+'</div><div class="s8-liftcaption"><span>01 / 03</span><h3>Sảnh đón</h3><p>Chọn số tầng để quan sát buồng thang và đối trọng.</p></div>')
 }
 if(k==="storyposter"){
  const prints=readRows(k,layer);
  return shell('<div class="s8-top"><b>2026   /   NHẠC SỐNG</b>'+button("all","Trải ra ↗","Trải hoặc xếp áp phích",false)+'</div><div class="s8-fan">'+prints.map(([n,d,a,v,bg,ink],i)=>'<button type="button" aria-label="Xem '+n+'" data-st="card'+i+'" aria-pressed="'+(i===2)+'" class="s8-print" style="--pb:'+bg+';--pi:'+ink+';--j:'+(i-2)+';--j2:'+Math.abs(i-2)+';--z:'+(8-Math.abs(i-2))+';--n:'+i+'"><span class="s8-num">ÉP SẮC　  0'+(i+1)+'<span>2026</span></span>'+storyArt(i)+'<strong>'+n+'</strong><span class="s8-by">'+a+' <span>'+d+'</span></span></button>').join("")+'</div><div class="s8-under">'+button("prev","←","Áp phích trước")+'<output aria-live="polite"><b>'+prints[2][0]+'</b><span>'+prints[2][1]+'　 /　 '+prints[2][3]+'</span></output>'+button("next","→","Áp phích tiếp")+'</div>')
 }
 return ""
}
function storyCove(){
 const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 let seed=19;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const peak=(x,y,w,h,i)=>{
   const profile=[[0,1],[.025,.96],[.1,.9],[.14,.78],[.24,.69],[.22,.59],[.28,.5],[.3,.24],[.39,.17],[.4,.05],[.51,.01],[.56,.04],[.61,.12],[.66,.55],[.74,.49],[.77,.52],[.81,.65],[.81,.89],[.92,.92],[1,1]];
   let points=profile.map(([a,b],j)=>j===0||j===profile.length-1?[a,b]:[a+r()*.06,b+r()*.1]);
   const d=points.map(([a,b],j)=>(j?'L':'M')+Math.round(a*w)+' '+Math.round(b*h)).join('')+'Z';
   return '<g transform="translate('+x+' '+(y-h)+')"><path fill="var(--c'+i+')" d="'+d+'"/><path fill="var(--sun)" opacity=".095" d="M'+Math.round(points[8][0]*w)+' '+Math.round(points[8][1]*h)+' l-'+Math.round(w*.1)+' '+Math.round(.64*h)+' 2 -56 6 -24Z M'+Math.round(points[11][0]*w)+' '+Math.round(points[11][1]*h)+'l-5 58 12 6Z"/><path transform="translate(0 '+2*y+') scale(1 -1) translate(0 '+2*(h-y)+')" fill="var(--c'+i+')" opacity=".22" d="'+d+'"/></g>'
  };
 const islands=[[-175,344,489,289,1],[122,345,335,184,1],[316,344,217,103,1],[493,343,137,65,1],[653,345,332,143,1],[913,343,368,265,1],[-166,376,510,350,2],[229,374,218,196,2],[351,370,201,112,2],[729,368,282,101,2],[903,381,417,328,2],[-218,428,456,375,3],[65,415,257,240,3],[132,413,252,126,3],[805,411,191,114,3],[921,444,437,413,3]];
 const sails=(x,y,z,main)=>'<g transform="translate('+x+' '+y+') scale('+z+')"><g class="s8-boat"><path fill="none" stroke="#131b30" stroke-width="3" d="M-36 -3V-176 M43 -3V-134 M-123 -27 L-36 -164 L129 -31 M-28 -129L33 -117"/>'+
 [[-36,-168,1],[43,-126,.72]].map(([a,b,s])=>'<g transform="translate('+a+' '+b+') scale('+s+')"><path fill="'+(main?'#dc4b2d':'#0b263f')+'" d="M-20 0 Q14 1 53 19 Q63 66 51 130 L-9 137 Q4 80-20 0"/><path fill="'+(main?'#fa9950':'#1a3552')+'" d="M-15 4 Q18 7 39 24 Q47 72 31 122L4 129 Q12 49-15 4"/>'+times(7,i=>'<path fill="none" stroke="#2b1527" stroke-width="2" opacity=".65" d="M'+(-21+12*Math.sin(i*.34))+' '+(i*19)+' Q 17 '+(i*16+6)+' '+(53+8*Math.sin(i*.52))+' '+(i*18+20)+'"/>')+'</g>').join("")+
 '<path fill="#0a192f" d="M-124 -32 L-96 -3Q-41 6 82 0 L130 -33L89 -24L65 -24L50 -38H-51L-85 -25Z"/><path stroke="#ffd37a" stroke-width="3" fill="none" d="M-105 -19 Q7 -3 105 -18"/>'+times(11,i=>'<rect x="'+(-48+i*10)+'" y="-33" width="6" height="7" fill="#ffe394"/>')+'<path fill="#111b32" opacity=".3" d="M-92 6 L78 6L61 19L31 22L-17 50L-51 28L-91 20Z"/></g></g>';
 return '<svg class="s8-cove" aria-hidden="true" viewBox="0 0 1200 634" preserveAspectRatio="xMidYMid slice">'+
 '<rect y="333" width="1200" height="350" fill="var(--water)"/><g class="s8-stars">'+times(135,()=>'<circle r="'+(.3+r()*1.3).toFixed(1)+'" cx="'+Math.round(1200*r())+'" cy="'+Math.round(311*r())+'" fill="#fffbe3" opacity="'+(.28+.65*r()).toFixed(2)+'"/>')+'</g>'+
 '<g class="s8-orb" fill="var(--sun)"><circle cx="622" cy="207" r="111" opacity=".055"/><circle cx="622" cy="207" r="98" opacity=".095"/><circle cx="622" cy="207" r="82"/></g>'+
 times(13,i=>'<path d="M'+Math.round(50+r()*930)+' '+Math.round(80+r()*180)+' q125 -20 222 1Z" fill="var(--sun)" opacity=".09"/>')+
 '<g class="s8-far">'+islands.slice(0,11).map(a=>peak(...a)).join("")+'</g><g class="s8-near">'+islands.slice(11).map(a=>peak(...a)).join("")+'</g>'+
 '<g class="s8-glint">'+times(116,i=>{const n=i/116;return '<path d="M'+Math.round(620+(r()-.5)*(55+200*n))+' '+Math.round(344+269*n)+'h'+Math.round(11+r()*68)+'" stroke="var(--sun)" stroke-width="'+(1+r()*3).toFixed(1)+'" opacity="'+(.15+.68*r()).toFixed(2)+'"/>'})+'</g>'+
 times(106,i=>'<path d="M'+Math.round(1190*r())+' '+Math.round(342+295*r())+'h'+Math.round(5+92*r())+'" stroke="var(--sun)" opacity=".21"/>')+
 '<g class="s8-sail">'+sails(640,472,1.3,true)+'</g>'+sails(449,391,.36,false)+sails(808,373,.21,false)+
 times(5,i=>'<path d="M'+(692+i*26)+' '+(107+Math.round(Math.cos(i)*13))+'q7 -3 12 3q2 -7 10 -8" stroke="#142f4a" stroke-width="2" fill="none"/>')+'</svg>'
}
function storyCar(){
 // 48x24 colour masks, drawn bottom to top. Each path occupies its own depth plane.
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const dark="#181631",rim="#eee5cf",pink="#fc7b6c",a='var(--body)',b='var(--shadow)',c='var(--light)';
 function wheels(j){
  const d=[2,1,0,0,0,0,1,2][j];
  return [5,34].map(x=>[0,20].map(y=>rect(x+d,y,9-d*2,4,dark)+(j===3||j===4?rect(x+3,y,3,4,rim):j===2||j===5?rect(x+4,y,1,4,rim):'')).join("")).join("")
 }
 const slices=Array.from({length:16},(_,j)=>{
  let s="";
  if(j<4)s=rect(2,3,44,18,dark);
  else if(j<=9){
   const color=j<6?b:j<9?a:c;
   s=rect(1,2,46,20,color)+rect(0,4,48,16,color)+rect(3,1,42,22,color);
   s+=rect(0,10,48,1,rim)+rect(0,13,48,1,rim);
   if(j===7)s+=rect(0,4,1,16,dark)+rect(47,3,1,18,dark)+rect(14,1,20,1,rim)+rect(14,22,20,1,rim);
   if(j===5||j===6)s+=rect(0,4,2,4,"#ffce50")+rect(0,16,2,4,"#ffce50")+rect(46,4,2,5,"#ed211e")+rect(46,15,2,5,"#ed211e");
   if(j===9)s+=rect(1,4,46,16,a)+rect(1,10,46,1,rim)+rect(1,13,46,1,rim)+rect(2,4,3,4,rim)+rect(2,16,3,4,rim)+rect(9,7,3,2,dark)+rect(9,15,3,2,dark)+rect(44,4,3,16,b)
  }else{
   const l=j-10,x=15+Math.floor(l*1.3), y=2+Math.floor(l/2),w=25-l*2;
   s=rect(x,y,w,24-2*y,dark)+rect(x+1,y+1,w-3,22-2*y,j>12?"#224568":"#355a7b");
   s+=rect(x+1,y+4,2,3,"#b9d9dc")+rect(x+1,y+8,2,1,"#b9d9dc")+rect(28,y,2,24-2*y,a);
   if(j===10||j===11)s+=rect(42,4,2,2,dark)+rect(42,18,2,2,dark);
   if(j===12)s+=rect(42,2,4,20,dark)+rect(43,2,2,20,b);
   if(j>=14)s+=rect(x-1,y,w+2,24-2*y,j===15?c:b)+rect(x,y+1,w,22-2*y,a)+rect(x-1,10,w+2,1,rim)+rect(x-1,13,w+2,1,rim)
  }
  if(j<8)s+=wheels(j);
  return '<svg aria-hidden="true" viewBox="0 0 48 24" style="--d:'+j+'">'+s+'</svg>'
 }).join("");
 return '<div class="s8-deck"></div><div class="s8-car">'+slices+'</div>'
}
function storyTower(){
 const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const navy="#0c2678",line="#e0e4ff",sky="#6988f2",yellow="#ffcf43",blue="#203bbb";
 const path=(d,c="none",a="")=>'<path fill="'+c+'" d="'+d+'" '+a+'/>';
 const plate=(x,y,w,h,d,c,side,roof)=>'<g transform="translate('+x+' '+y+')">'+path("M0 0h"+w+"v"+h+"h-"+w+"Z",c)+path("M"+w+" 0l"+d+" -"+d*.55+"v"+h+"l-"+d+" "+d*.55+"Z",side)+path("M0 0l"+d+" -"+d*.55+"h"+w+"l-"+d+" "+d*.55+"Z",roof)+'</g>';
 const pulley=(x,y,r)=>'<g transform="translate('+x+' '+y+')"><g class="s8-pulley"><circle r="'+r+'" fill="'+navy+'"/><circle r="'+(r-4)+'" fill="none"/><circle r="4" fill="'+yellow+'"/>'+times(6,i=>path("M4 0H"+(r-4),"none",'transform="rotate('+(i*60)+')"'))+'</g></g>';
 return '<svg viewBox="0 0 545 602" fill="none" stroke="'+line+'" stroke-width="1" stroke-linejoin="round" aria-hidden="true">'+
 path("M24 82H512M24 555H512M70 40V571M467 66V577","none",'stroke-dasharray="7 5" opacity=".6"')+
 '<g transform="translate(24 0)"><g opacity=".7">'+times(3,i=>path("M3 "+(273+i*141)+"H490","none",'stroke-dasharray="3 3"'))+'</g>'+
 plate(140,93,194,461,27,navy,blue,sky)+
 times(3,i=>{
   const y=262+i*141;
   return '<g transform="translate(0 '+y+')">'+plate(74,-113,69,113,26,blue,navy,sky)+
   path("M76 -109H140V-4H76ZM107 -109V-4")+times(15,j=>path("M78 -"+(7+6*j)+"H103","none",'opacity=".42"'))+
   plate(66,-1,92,12,30,sky,navy,line)+plate(333,-1,89,12,45,sky,navy,line)+
   path("M342 -3V-33H412V-3M342 -23H412M362 -33V-3M384 -33V-3M412 -33L458 -58V-26")+
   '<text x="17" y="-37" stroke="none" fill="'+line+'" font-family="monospace" font-size="23">0'+(3-i)+'</text>'+path("M16 -7h31l6 6-6 6")+'</g>'
  })+plate(148,96,8,452,7,blue,navy,line)+plate(274,96,6,450,9,blue,navy,line)+plate(319,96,9,452,7,blue,navy,line)+
  path("M56 115H451M353 94V553","none",'stroke-dasharray="4 3"')+
  plate(133,89,220,14,36,sky,navy,line)+plate(56,548,382,18,51,blue,navy,sky)+
  path("M200 58A24 24 0 0 1 224 34H281A24 24 0 0 1 305 58M205 58A19 19 0 0 1 224 39H281A19 19 0 0 1 300 58","none",'stroke="'+yellow+'" stroke-width="2"')+
  path("M200 58V441M205 58V441","none",'stroke="'+yellow+'" stroke-width="2" class="s8-a"')+
  path("M300 58V144M305 58V144","none",'stroke="'+yellow+'" stroke-width="2" class="s8-b"')+
  pulley(223,58,19)+pulley(282,58,19)+
  '<g class="s8-weight">'+plate(288,144,25,84,8,yellow,navy,sky)+times(10,i=>path('M289 '+(147+i*8)+'h23','none','stroke="'+navy+'"'))+'</g>'+
  '<g class="s8-cab" stroke="'+yellow+'" stroke-width="1.8">'+plate(163,441,95,98,14,yellow,navy,"#fff1a5")+
  path("M173 456H248V535H173Z",navy)+path("M173 456H248V535H173Z","#fff2b7")+
  path("M173 456H210V535H173ZM185 473l11 -10M184 481l6 -5",navy,'class="s8-leftdoor"')+
  path("M210 456H248V535H210ZM221 507l15 -12",navy,'class="s8-rightdoor"')+
  path("M162 540h98v7h-98Z",yellow)+path("M260 539L273 531V538L260 547Z",navy)+
  '<rect x="198" y="444" width="27" height="8" fill="'+navy+'"/></g>'+
  times(20,i=>path("M473 "+(110+i*23)+"h"+(i%2?6:13)))+'</g></svg>'
}
function storyArt(i){
 const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join("");
 const circle=(x,y,r,c="var(--pi)")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const paths=[
 ()=>repeat(15,j=>'<path transform="rotate('+j*24+' 100 100)" d="M100 98L79 10L99 0L110 8Z"/>')+circle(100,100,40,"var(--pb)")+circle(96,100,25),
 ()=>repeat(10,j=>'<ellipse cx="100" cy="'+(31+15*j)+'" rx="'+(92-j%2*13)+'" ry="23" stroke="var(--pi)" stroke-width="5" fill="var(--pb)" transform="rotate(-17 100 100)"/>'),
 ()=>circle(100,99,93)+circle(71,87,34,"var(--pb)")+circle(135,87,34,"var(--pb)")+circle(79,90,17)+circle(142,90,17)+'<path d="M51 135Q100 202 155 135Q96 154 51 135" fill="var(--pb)"/>'+repeat(16,j=>'<path transform="rotate('+j*22.5+' 100 100)" d="M94 12L100 27L104 12" fill="var(--pb)"/>'),
 ()=>repeat(13,j=>'<path d="M4 '+(22+12*j)+'q51 -43 96 0t96 0" stroke="var(--pi)" stroke-width="7" fill="none"/>')+circle(102,95,49)+circle(102,95,24,"var(--pb)"),
 ()=>repeat(6,j=>'<path d="M100 100L50 32L100 0L150 32Z" transform="rotate('+60*j+' 100 100) scale(.98)" stroke="var(--pb)" stroke-width="3"/>')+circle(100,100,27,"var(--pb)")
 ];
 return '<svg viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">'+paths[i]()+'</svg>'
}
function startStory(f,k,root,p,layer){
 const scene=f.querySelector('.st8');if(!scene)return;
 const get=s=>scene.querySelector(s),buttons=[...scene.querySelectorAll('[data-st]')];
 const quiet=p?.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(quiet)scene.classList.add('s8-quiet');
 const press=(k,i)=>buttons.forEach(b=>{if(b.dataset.st.startsWith(k))b.setAttribute("aria-pressed",b.dataset.st===k+i)});
 let n=k==='storyposter'?2:0,spread=false,angle=33;
 const spin=()=>{const el=get('.s8-turn');el.style.setProperty('--a',angle+'deg');el.setAttribute("aria-valuenow",Math.round((angle%360+360)%360)%360)};
 if(k==="storypixel"){
  let drag;
  const t=get('.s8-turn');
  t.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;drag=[angle,e.clientX];t.setPointerCapture(e.pointerId);t.classList.add('s8-turning')};
  t.onpointermove=e=>{if(!drag||!e.isPrimary)return;angle=drag[0]+(e.clientX-drag[1])*240/Math.max(80,t.clientWidth);spin()};
  t.onlostpointercapture=t.onpointercancel=()=>{drag=null;t.classList.remove('s8-turning')};
  t.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();angle=e.key==='Home'?0:e.key==='End'?359:angle+(e.key==='ArrowRight'||e.key==='ArrowUp'?15:-15);spin()}}
 }
 for(const b of buttons)b.onclick=()=>{
  const cmd=b.dataset.st,index=Number(cmd.slice(-1));
  if(k==='storybay'){
   scene.dataset.sky=index;press("sky",index);
   get('.s8-journey span').textContent='0'+(index+1)+' / 03　 •　 20°54′ B';get('time').textContent=['19:20','05:45','12:00'][index];
   get('h2').textContent=['Trăng lên','Sương sớm','Nắng đứng'][index]
  }else if(k==='storypixel'){
   if(cmd==='prev'||cmd==='next'){angle+=cmd==='prev'?-45:45;spin()}
   else if(cmd==='explode'){spread=!spread;b.setAttribute("aria-pressed",spread);b.textContent=spread?"Ghép lại":"Tách lớp";scene.classList.toggle('s8-sliced',spread)}
   else{scene.dataset.color=index;press('color',index);get('.s8-unit').innerHTML="0"+(index+1)+" / 03 <b>"+['Đỏ ớt','Xanh biển','Vàng chanh'][index]+"</b>"}
  }else if(k==='storylift'){
   press('floor',index);
   if(!quiet)for(const door of scene.querySelectorAll('.s8-leftdoor,.s8-rightdoor')){
     door.getAnimations().forEach(a=>a.cancel());
     door.animate([{transform:'scaleX(1)'},{transform:'scaleX(0.15)',offset:.24},{transform:'scaleX(0.15)',offset:.7},{transform:'scaleX(1)'}],{delay:1180,duration:1400,easing:'ease-in-out'})
   }
   scene.style.setProperty('--floor',index);
   get('.s8-liftcaption span').textContent="0"+(index+1)+" / 03";
   get('.s8-liftcaption h3').textContent=['Sảnh đón','Buồng thang','Phòng máy'][index];get('.s8-liftcaption p').textContent=['Chọn số tầng để quan sát buồng thang và đối trọng.','Khi thang lên một tầng, đối trọng hạ đúng một tầng.','Hai bánh kéo trên nóc đổi hướng chuyển động của dây cáp.'][index]
  }else if(k==='storyposter'){
   if(cmd==='all')spread=!spread;
   else{n=cmd==='prev'?(n+4)%5:cmd==='next'?(n+1)%5:index;spread=false}
   scene.classList.toggle('s8-wide',spread);get('[data-st="all"]').setAttribute('aria-pressed',spread);get('[data-st="all"]').textContent=spread?'Xếp lại ↙':'Trải ra ↗';
   press('card',n);
   const [name,date,,venue]=readRows(k,layer)[n];
   get('output').innerHTML='<b>'+name+'</b><span>'+date+'　 /　 '+venue+'</span>';
   buttons.filter(a=>a.dataset.st.startsWith("card")).forEach((card,j)=>{
    const pos=(j-n+7)%5-2;
    card.style.setProperty('--j',pos);card.style.setProperty('--j2',Math.abs(pos));card.style.setProperty('--z',8-Math.abs(pos))
   })
  }
 };
 const region=get('.s8-caption,.s8-liftcaption,.s8-unit');if(region)region.setAttribute('aria-live','polite')
}
