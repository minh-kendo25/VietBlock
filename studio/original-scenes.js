// Standalone graphic instruments used in the studio, HTML and React exports.
function originalMarkup(key) {
 const scene=(cls,html)=>'<div class="os os-'+cls+'">'+html+'</div>';
 const art=(w,h,body,fit="none")=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="'+fit+'">'+body+'</svg>';
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 if(key==="origdrift"){
   return scene("drift",art(1200,600,
    '<g fill="none" stroke="currentColor" stroke-width="1.2">'+
    many(5,i=>'<path d="M0 '+(311+18*i)+'H303C634 '+(311+18*i)+' 600 '+(336+18*i)+' 928 '+(336+18*i)+'H1200"/>')+
    '</g><g fill="currentColor">'+
    many(26,i=>'<path d="M'+(53+5*i)+' 562h'+(i%3+1)+'v24h-'+(i%3+1)+'z"/>')+'</g>'
   ));
 }
 if(key==="origsole"){
   const cells=many(17,i=>'<path d="M'+(42+i*30)+' 57l-18 142" stroke="currentColor" stroke-width="'+(11+Math.sin(i*.66)*6)+'" />');
   const sole='M17 129C17 77 78 42 178 65Q314 97 400 53C529 -8 613 112 545 169Q498 215 397 189C344 171 247 161 174 189Q17 236 17 129Z';
   return scene("sole",art(600,248,'<defs><clipPath id="ossole"><path d="'+sole+'"/></clipPath></defs><g fill="none" stroke="currentColor" stroke-width="2"><path d="'+sole+'"/><g clip-path="url(#ossole)">'+cells+'<ellipse cx="357" cy="122" rx="188" ry="23" stroke-width="10" fill="#161719" transform="rotate(-12 357 122)"/></g></g><path d="M47 241h495M47 232v16M542 232v16" stroke="currentColor" stroke-dasharray="4 3" />'));
 }
 if(key==="origsky"){
  return scene("sky",art(1200,580,many(7,i=>'<path d="M0 8q10 -8 18 0q8 -10 18 -6q-8 -1 -17 10q-8 -6 -19 -4Z" fill="#fffae8" transform="translate('+(713+Math.sin(i*4)*112+i*39)+' '+(71+Math.sin(i*3.5)*61)+') scale('+(1-i*.091)+')"/>'))+'<div class="os-haze"></div>');
 }
 if(key==="orighour")return scene("hour",'<div role="group" aria-label="Ánh sáng bên hồ">'+["Sớm","Chiều","Tối"].map((t,i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join("")+'</div>');
 if(key==="origrooms")return scene("rooms",
   '<label>Loại phòng<select><option>Hiên Gỗ</option><option>Dưới Tán Cây</option><option>Nhà Bên Bến</option></select></label>'+
   '<div>Số đêm<div class="os-step"><button aria-label="Bớt một đêm" disabled>−</button><b>1</b><button aria-label="Thêm một đêm">+</button></div></div><div>Tạm tính<output>1.450.000 đ</output></div>');
 if(key==="origtrip")return scene("trip",'<div>Số khách<div class="os-step"><button aria-label="Bớt một khách" disabled>−</button><b>1</b><button aria-label="Thêm một khách">+</button></div></div><div>Chi phí cả đoàn<output>2.450.000 đ</output></div>');
 if(key==="origprint"){
   const record='<div class="os-record"><i></i></div>'+
     art(320,320,many(8,i=>'<ellipse cx="160" cy="160" rx="71" ry="139" fill="none" stroke="currentColor" stroke-width="3" transform="rotate('+i*22.5+' 160 160)"/>'));
   const book='<div class="os-spine"></div><strong>Hạ<span>.</span></strong>'+art(320,320,many(11,i=>'<path d="M0 '+(i*8+179)+'Q114 '+(i*8+255)+' 193 '+(i*9+205)+'T320 '+(i*8+196)+'" stroke="currentColor" stroke-width="3" fill="none"/>'));
   const dune=art(320,320,'<rect x="19" y="19" height="282" width="282" fill="none" stroke="currentColor" stroke-width="1.5"/>'+many(6,i=>'<path d="M'+(51+37*i)+' 250v-'+(119+9*i)+'a18 23 0 0 1 35 0v'+(119+9*i)+'Z" fill="currentColor"/>')+'<circle cx="232" cy="152" r="63" fill="var(--os-mat)"/>');
   return scene("print",[record,book,dune].map((art,i)=>'<button class="os-print-'+i+'" aria-label="Đổi bản in '+["Onda","Hạ","Dune"][i]+'" aria-pressed="false">'+art+'</button>').join(""));
 }
 if(key==="origpost")return scene("post",art(260,200,'<g stroke="currentColor" fill="none" stroke-width="3"><circle cx="87" cy="94" r="80"/><circle cx="87" cy="94" r="72"/><path d="M28 103Q65 90 91 103T148 103M29 112Q65 99 91 112T148 112M46 94A38 38 0 0 1 122 91"/>'+many(5,i=>'<path d="M171 '+(62+i*15)+'Q197 '+(45+i*15)+' 214 '+(62+i*15)+'T259 '+(62+i*15)+'"/>')+'</g><g font-weight="800" font-size="16" fill="currentColor" text-anchor="middle"><text x="87" y="51">MŨI NÉ</text><text x="87" y="142">VIỆT NAM</text></g>',"xMidYMid meet"));
 if(key==="origwaves")return scene("waves",art(1200,110,many(3,i=>'<path d="M-200 '+(15+i*32)+many(11,()=> 'q45 -26 90 0t90 0')+'" fill="none" stroke="currentColor" stroke-width="12"/>')));
 if(key==="origtrail"){
  const profile=[[6,78],[13,66],[19,69],[30,57],[36,61],[41,55],[47,38],[53,49],[62,22],[68,28],[74,37],[78,54],[85,50],[92,72],[94,78]];
  const stops=[0,3,8,12,14].map(i=>profile[i]);
  const route=profile.map(([x,y])=>x*10+','+y*4).join(" ");
  return scene("trail",art(1000,400,'<g stroke="#f4ffea" stroke-opacity=".36" stroke-dasharray="4 6">'+many(6,i=>'<path d="M25 '+(i*52+65)+'H976"/>')+many(12,i=>'<path d="M'+(29+i*85)+' 43v297"/>')+'</g><polygon points="'+route+' 940,338 60,338" fill="#caff42" fill-opacity=".14"/><polyline points="'+route+'" fill="none" stroke="#dbff57" stroke-width="4" vector-effect="non-scaling-stroke"/>')+
  stops.map(([x,y],i)=>'<button style="left:'+x+'%;top:'+y+'%" aria-label="'+["Xuất phát","Trạm nước","Sống núi","Rừng thưa","Về đích"][i]+'" aria-pressed="'+(i===2)+'"></button>').join("")+
  '<output>7,5 km　/　Sống núi　1.804 m</output>');
 }
 return "";
}
function startOriginal(f,key,root){
 const buttons=[...f.querySelectorAll("button")];
 const activate=(b)=>buttons.forEach(el=>el.setAttribute("aria-pressed",String(el===b)));
 const output=f.querySelector("output");
 if(key==="origrooms"||key==="origtrip"){
   const select=f.querySelector("select");
   let amount=1;
   function redraw(){
     f.querySelector("b").textContent=String(amount);
     buttons[0].disabled=amount<=1;
     buttons[1].disabled=amount>=14;
     const price=select?[1450000,1850000,2900000][select.selectedIndex]:2450000;
     output.textContent=(price*amount).toLocaleString("vi-VN")+" đ";
   }
   buttons[0].onclick=()=>{if(amount>1)amount--;redraw()};
   buttons[1].onclick=()=>{if(amount<14)amount++;redraw()};
   if(select)select.onchange=redraw;
 }
 if(key==="orighour"){
  const sky=f.closest(".piece");
  const layers=[...sky.parentNode.children];
  const photo=layers.slice(0,layers.indexOf(sky)).reverse().find(el=>el.querySelector("img"))?.querySelector("img");
  buttons.forEach((b,i)=>b.onclick=()=>{
    activate(b);
    if(!photo)return;
    photo.style.transition=root.classList.contains("still")?"none":"filter 1.2s ease";
    photo.style.filter=["","sepia(.6) saturate(1.6) brightness(.93)","saturate(.56) brightness(.62) hue-rotate(28deg)"][i];
  })
 }
 if(key==="origprint")buttons.forEach(b=>b.onclick=()=>b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true")));
 if(key==="origtrail"){
  const values=["0 km　/　Trại chính　1.350 m","4 km　/　Trạm nước　1.516 m","7,5 km　/　Sống núi　1.804 m","10 km　/　Rừng thưa　1.569 m","12 km　/　Về đích　1.350 m"];
  buttons.forEach((b,i)=>{
   b.onclick=()=>{activate(b);output.textContent=values[i]};
   b.onpointerenter=e=>{if(e.pointerType==="mouse")b.click()}
  });
 }
}
