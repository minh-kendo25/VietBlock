function panelMarkup(k,s={},p,layer){
 const rows=readRows(k,layer);
 if(k==="atlas")return atlasMarkup();
 if(k.startsWith("story"))return storyMarkup(k,layer);
 if(k.startsWith("fresh"))return freshMarkup(k,p);
 if(k.startsWith("orig"))return originalMarkup(k);
 if(k.startsWith("ed"))return editionMarkup(k,s);
 const button=(label,v,on=false,extra="")=>'<button type="button" data-pick="'+v+'" aria-pressed="'+on+'" '+extra+'>'+label+'</button>';
 const tabs=(items,field)=>'<div class="vx-tabs">'+items.map((t,j)=>button(t,field+j,(s[field]||0)===j)).join("")+'</div>';
 const num=n=>n.toLocaleString("vi-VN")+" đ";
 const wrap=v=>'<div class="vx vx-'+k+'">'+v+'</div>';
 if(k==="report"){
  const period=s.p||0,m=s.m||0;
  const a=rows[period+m*3];
  const j=Math.min(s.day??a.length-1,a.length-1),fmt=v=>v.toLocaleString(active21)+" "+text21(m?"đơn":"triệu đ"),name=i=>period===1?"W"+(i+1):active21==="vi"?period===2?"T"+(i+1):["T2","T3","T4","T5","T6","T7","CN"][i]:period===2?new Date(2024,i,1).toLocaleString(active21,{month:"short"}):new Date(2024,0,i+1).toLocaleString(active21,{weekday:"short"});
  const pts=a.map((v,i)=>[32+i*936/(a.length-1),235-206*v/Math.max(1,...a)]);
  return wrap('<div class="vx-row">'+tabs(["Doanh thu","Đơn hàng"],"m")+tabs(["7 ngày","12 tuần","Năm"],"p")+'</div><div class="vx-row"><div><small>Tổng kỳ này</small><h2>'+fmt(a.reduce((v,n)=>v+n,0))+'</h2></div><output>'+name(j)+' · '+fmt(a[j])+'</output></div><div class="vx-graph"><svg viewBox="0 0 1000 260" preserveAspectRatio="none"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#87f4c4" stop-opacity=".38"/><stop offset="1" stop-color="#83fada" stop-opacity="0"/></linearGradient></defs><path fill="url(#area)" d="M32 260 L'+pts.join(' L')+' L968 260 Z"/><polyline fill="none" stroke="#86eec4" stroke-width="4" points="'+pts.join(" ")+'"/></svg>'+pts.map(([x,y],i)=>'<button data-pick="day'+i+'" aria-label="'+name(i)+' '+fmt(a[i])+'" aria-pressed="'+(j===i)+'" style="left:'+x/10+'%;top:'+y/2.6+'%"></button>').join("")+'</div><div class="vx-axis">'+a.map((_,i)=>'<span>'+name(i)+'</span>').join("")+'</div>')
 }
 if(k==="tickets"){
  const [heading,stage,date1,date2,front,back]=rows[0],dates=[date1,date2],a=s.seats||[],t=s.t||0,code=n=>"ABCDE"[Math.floor(n/8)]+(n%8+1),total=a.reduce((v,n)=>v+(n<16?front:back),0);
  return wrap('<div class="vx-row"><h2>'+heading+'</h2>'+tabs(dates,"t")+'</div><div class="vx-stage">'+stage+'</div><div class="vx-seats">'+Array.from({length:40},(_,n)=>button(code(n),"seat"+n,a.includes(n),[2,5,8,11,20,21,32,36].includes(n+t)?'disabled aria-label="'+code(n)+' đã hết"':"")).join("")+'</div><small>A–B · '+num(front)+'　 C–E · '+num(back)+'　 × Đã hết</small><div class="vx-row"><output>'+a.length+' ghế · '+num(total)+'</output>'+button("Xem vé →","review",false,a.length?"":"disabled")+'</div>'+(s.review?'<p>Vé mẫu · '+dates[t]+' · '+a.map(code).join(", ")+' · Chưa giữ chỗ</p>':''))
 }
 if(k==="phone"){
  const c=s.c||0,g=s.g||0,price=rows[0][5+g];
  return wrap('<small>ĐIỆN THOẠI　 /　 DÒNG PRO</small><h2>'+rows[0][0]+'</h2><p>'+rows[0][1]+'</p><b>Hoàn thiện</b>'+tabs(rows[0].slice(2,5),"c")+'<b>Dung lượng</b>'+tabs(["128 GB","256 GB","512 GB"],"g")+'<div class="vx-row"><output>'+num(price)+'</output>'+button("Thêm vào giỏ","cart")+'</div><p aria-live="polite">'+(s.cart?"Giỏ mẫu · "+s.cart:"Kéo để xoay điện thoại 360°.")+'</p>')
 }
 if(k==="earth"){
  const n=s.r||0,index=s.metric||0;
  const list=[["Hồ thượng","Rừng đệm","Vùng cửa sông"],["78%","91%","47%"],["1,2 m","0,6 m","2,8 m"],["26 °C","23 °C","30 °C"]];
  return wrap('<small>BẢN ĐỒ LƯU VỰC　 /　 SỐ LIỆU MẪU</small><h2>'+list[0][n]+'</h2>'+tabs(list[0],"r")+tabs(["Tán cây","Mực nước","Nhiệt độ"],"metric")+'<h2>'+list[index+1][n]+'</h2><p>'+["Theo dõi tỷ lệ diện tích được che phủ.","Độ cao mặt nước so với mốc quan trắc.","Nhiệt độ bề mặt tại điểm đo."][index]+'</p>'+button("Tải dữ liệu CSV ↓","csv"))
 }
 const projects=rows;
 const n=s.work||0;
 return wrap('<div class="vx-index">'+projects.map(([t,title,,bg],i)=>button('<small>0'+(i+1)+'</small><strong>'+title+'</strong><small>'+t+'</small><i style="background:'+bg+'">↗</i>',"work"+i,i===n)).join("")+'</div><p>'+projects[n][2]+'</p>')
}
function startPanel(f,k,root,p,layer){
 if(k==="atlas")return startAtlas(f,root,layer);
 if(k.startsWith("story"))return startStory(f,k,root,p,layer);
 if(k.startsWith("fresh"))return startFresh(f,k,root,p);
 if(k.startsWith("orig"))return startOriginal(f,k,root);
 if(k.startsWith("ed"))return startEdition(f,k,root);
 const s={};
 function pick(b,focus){
   const v=b.dataset.pick;if(!v||b.disabled)return;
   const [,key,i]=v.match(/^([a-z]+)(\d*)$/);
   if(key==="csv"){
     const a=document.createElement('a');a.download="luu-vuc.csv";a.href="data:text/csv;charset=utf-8,"+encodeURIComponent("\ufeffKhu vực,Che phủ (%),Mực nước (m),Nhiệt độ (C)\nHồ thượng,78,1.2,26\nRừng đệm,91,0.6,23\nVùng cửa sông,47,2.8,30");a.click();return
   }
   if(key==="seat"){let set=new Set(s.seats);if(set.has(+i))set.delete(+i);else set.add(+i);s.seats=[...set];s.review=false}
   else if(key==="cart")s.cart=readRows(k,layer)[0][2+(s.c||0)]+" · "+[128,256,512][s.g||0]+" GB";
   else if(key==="review")s.review=!s.review;
   else {s[key]=+i;if(key==="t"){s.seats=[];s.review=false}if(key==="p")delete s.day}
   if(["c","work","r"].includes(key))root.querySelector('canvas[data-pair="'+k+'"]')?.variant?.(k==="earth"?[0,.55,-.64][+i]:+i);
   f.innerHTML=panelMarkup(k,s,p,layer);
   if(focus)f.querySelector('[data-pick="'+v+'"]')?.focus({preventScroll:true})
 }
 f.onclick=e=>{let b=e.target.closest('button');if(b)pick(b,e.detail===0)};
 if(k==="report")f.onpointerover=e=>{const b=e.target.closest('.vx-graph button');if(b&&e.pointerType==='mouse'&&b.getAttribute("aria-pressed")==="false")pick(b,false)}
}
