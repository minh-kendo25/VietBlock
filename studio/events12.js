function boot12(face,x,reduce,edit,eco){
 const el=face.firstChild,sel=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)],bt=id=>sel('[data-t="'+id+'"]'),out=sel('output'),k=x.panel,r=x.rows9||dataRows(k),tabs=all('[data-t^="tab"]');
 const mute=reduce||edit;
 if(mute)el.classList.add('still12');
 let n=k==='exfolio'||k==='exopal'?1:0,count=1,bag=Array(6).fill(0),seats=[new Set(),new Set(),new Set()];
 function save(body,file){let a=document.createElement("a");a.href="data:text/plain;charset=utf-8,"+encodeURIComponent(body);a.download=file+".txt";a.click()}
 function paint(){
  tabs.forEach((b,i)=>b.setAttribute("aria-pressed",n===i));
  if(k==="exfolio"){
   tabs.forEach((b,i)=>{let side=(i-n+4)%3-1;b.style.setProperty('--side',side);b.style.zIndex=side?1:3});out.textContent='0'+(n+1)+'　/　03'
  }
  if(k==="expaper"){
   sel('article strong').textContent=r[n][1];all("article p").forEach((a,i)=>a.textContent=r[n][i+2]);sel("img").style.objectPosition=["50% 43%","40% 92%","64% 12%"][n]
  }
  if(k==="exdial"){
   sel('img').style.filter="hue-rotate("+[0,151,267][n]+"deg)";el.style.background=["#b9d8ea","#edd0cc","#e0e7b9"][n];
   sel('footer span').textContent=count;out.textContent=money12(r[0][n]*count);bt("minus").disabled=count===1;bt("plus").disabled=count===20
  }
  if(k==="exopal")out.textContent="Ø "+((48+2*n)/Math.PI).toFixed(1).replace('.',',')+" mm";
  if(k==="exmart"){
   const total=bag.reduce((v,m,i)=>v+m*r[i][2],0),num=bag.reduce((a,b)=>a+b,0);
   bag.forEach((v,i)=>{bt('sub'+i).disabled=!v;bt('add'+i).disabled=v>=99;all('output')[i].textContent=v});
   bt("basket").textContent=num?num+" món · "+money12(total):"Xem giỏ　→";
   sel("pre").textContent=num?bag.map((v,i)=>v?r[i][0]+" × "+v+"   "+money12(v*r[i][2]):"").filter(Boolean).join("\n")+"\n\nTổng   "+money12(total):"Giỏ còn trống.";bt('save').disabled=!num
  }
  if(k==="excine"){
   const group=seats[n];
   all('[data-t^="seat"]').forEach((b,i)=>{b.disabled=(i*29+n*3)%13<3;b.setAttribute("aria-pressed",group.has(i))});
   out.textContent=group.size?[...group].map(seat12).join(" · ")+"　/　"+money12(group.size*r[0][3]):"Chọn tối đa 4 ghế　·　"+money12(r[0][3]);bt("ticket").disabled=!group.size
  }
 }
 paint();
 if(k==="excore")return core12(el,edit,reduce,eco);
 if(edit)return;
 if(k==="exopal"){
  const gem=sel(".gem12"),glass=sel(".gem12 i");glass.style.backgroundImage='url("'+sel("img").src+'")';
  function lens(a,b){glass.style.left=a+"%";glass.style.top=b+"%";glass.style.backgroundPosition=a+"% "+b+"%"}
  lens(52,38);
  gem.onpointermove=e=>{const box=gem.getBoundingClientRect();lens(100*(e.clientX-box.left)/box.width,100*(e.clientY-box.top)/box.height)};
  gem.onclick=()=>bt("zoom").click()
 }
 el.onkeydown=e=>{if(tabs.includes(e.target)&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();let index=(tabs.indexOf(e.target)+(e.key==="ArrowLeft"?-1:1)+tabs.length)%tabs.length;tabs[index].click();tabs[index].focus()}};
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const a=b.dataset.t;
  if(tabs.includes(b))n=tabs.indexOf(b);
  if(k==="exfolio"){
   if(a==="prev"||a==="next")n=(n+(a==="next"?1:2))%3
  }
  if(a==="flip"||a==="zoom"){
   const on=el.classList.toggle("active12");b.setAttribute("aria-pressed",on);b.textContent=a==="flip"?(on?"Xem ảnh ↗":"Lật danh thiếp ↗"):(on?"−　Tắt kính soi":"＋　Soi chi tiết")
  }
  if(a==="read"){const p=sel("article p+p");p.hidden=!p.hidden;b.textContent=p.hidden?"Đọc tiếp ↗":"Thu gọn ↑";sel('article').scrollTop=0}
  if(a==="font")b.textContent=el.classList.toggle("large12")?"A−":"A+";
  if(a==="minus"||a==="plus")count+=a==="plus"?1:-1;
  if(k==="exmart"){
    if(/^(add|sub)/.test(a)){
      bag[+a.slice(3)]+=a.startsWith("add")?1:-1;
      if(!mute)b.closest("article").querySelector("svg").animate([{transform:"translateY(0)"},{transform:"translateY(-9%) rotate(-9deg)"},{transform:"none"}],300)
    }
    if(a==="basket"||a==="close"){const open=a==="basket";sel('aside').hidden=!open;sel(".fruit12").inert=open;sel("header").inert=open;bt(open?"close":"basket").focus()}
    if(a==="save")save(sel("pre").textContent,"gio-hang")
  }
  if(k==="excine"){
    if(a.startsWith("seat")){
     const i=+a.slice(4),v=seats[n];
     if(v.has(i))v.delete(i);else if(v.size<4)v.add(i);else{out.textContent="Đã đủ 4 ghế · Bỏ chọn một ghế để đổi";return}
    }
    if(a==="ticket")save("VÉ MẪU • KHÔNG CÓ GIÁ TRỊ VÀO RẠP\n"+sel("header b").textContent+"　"+r[0][n]+"\n"+[...seats[n]].map(seat12).join(" · ")+"\n"+money12(seats[n].size*r[0][3]),"ve-mau")
  }
  paint()
 }
}
function core12(el,edit,reduce,eco){
 const cv=el.querySelector('canvas'),c=cv.getContext("2d"),slider=el.querySelector('input'),tabs=Array.from(el.querySelectorAll('aside button')),play=el.querySelector("footer button");
 let paused=reduce||edit,visible=false,angle=.42,shape=0,frame=0,last=0;
 const N=eco?1800:3300,tau=Math.PI*2,pts=new Float32Array(N*3);
 function setup(){
  for(let i=0;i<N;i++){
   const a=tau*i/N,u=2*i/N-1,v=i*2.39996,b=i*2.3,s=Math.sqrt(1-u*u);
   let x,y,z;
   if(!shape){const r=.67+.23*Math.cos(a*3),j=.19*Math.cos(b);x=(r+j)*Math.cos(a*2);y=(r+j)*Math.sin(a*2);z=.41*Math.sin(a*3)+.19*Math.sin(b)}
   else if(shape===1){x=s*Math.cos(v)*.91;y=s*Math.sin(v)*.91;z=u*.91}
   else{x=u;y=(i%45)/22-1;z=.35*Math.sin(x*5+y*4)}
   pts.set([x,y,z],3*i)
  }
 }
 function draw(){
  const w=cv.width,h=cv.height,co=Math.cos(angle),si=Math.sin(angle),size=Math.min(w*.41,h*.46);
  c.clearRect(0,0,w,h);
  for(let i=0;i<pts.length;i+=3){
   const x=pts[i],y=pts[i+1],z=pts[i+2],u=x*co+z*si,v=z*co-x*si,d=v*.78-y*.626,m=size/(1.05-d*.19);
   c.fillStyle=d>.46?"#ecfff9":d>0?"#59ffd5":"#1eaca2";c.globalAlpha=Math.min(1,.66+d*.39);
   const r=Math.max(1.2,(1.5+.84*d)*size/158);
   c.fillRect(w/2+u*m,h/2+(y*.78+v*.626)*m,r,r)
  }
 }
 function tick(now){
  if(!visible||paused)return;
  if(now-last>(eco?39:27)){angle+=(Math.min(now-last,80)*+slider.value)*.00013;last=now;draw()}
  frame=requestAnimationFrame(tick)
 }
 function update(){cancelAnimationFrame(frame);play.textContent=paused?"Chạy":"Dừng";if(visible&&!paused)frame=requestAnimationFrame(tick)}
 const ro=new ResizeObserver(()=>{let k=Math.min(1.6,devicePixelRatio,1700/(cv.clientWidth||1));cv.width=cv.clientWidth*k;cv.height=cv.clientHeight*k;draw()});
 const io=new IntersectionObserver(a=>{visible=a[0].isIntersecting;update()});
 setup();ro.observe(cv);io.observe(el);
 if(!edit){
   play.onclick=()=>{paused=!paused;update()};
   slider.oninput=()=>{el.querySelector("output").textContent="0"+slider.value;if(paused){angle=slider.value*.2;draw()}};
   tabs.forEach((b,i)=>b.onclick=()=>{shape=i;setup();draw();tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));el.querySelector('small').textContent='FIG. 0'+(i+1)+'　/　PARTICLE LAB'})
 }
 return ()=>{visible=false;cancelAnimationFrame(frame);io.disconnect();ro.disconnect()}
}
