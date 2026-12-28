function ocean11(el,cv,slider,reduce,edit,eco){
 const ctx=cv.getContext("2d"),ta=Math.PI*2;
 let depth=85,t=0,visible=false,raf=0,prev=0,W=1,H=1,pulse=null,dx=0,dy=0,aimX=0,aimY=0;
 const rng=i=>(Math.sin(i*879.235)*7145.843%1+1)%1;
 function jelly(x,y,s,a,hue,time,detail){
  const c=ctx; c.save();c.translate(x,y);c.rotate(a);c.scale(s/100,s/100);
  c.globalCompositeOperation="lighter";
  const tint=(v,l=66)=>"hsla("+hue+",95%,"+l+"%,"+v+")";
  let halo=c.createRadialGradient(0,-10,1,0,5,174);halo.addColorStop(0,tint(.35));halo.addColorStop(1,tint(0));c.fillStyle=halo;c.fillRect(-190,-190,380,385);
  const pulse=Math.sin(time*2)*5;
  for(let j=0;j<(detail?54:20);j++){
   const u=rng(j+1)*2-1;
   const len=72+rng(j+31)*242,sway=rng(j+125)*2+1;
   c.lineWidth=.48+rng(j+85)*1.1;c.strokeStyle=tint(.14+rng(j+30)*.38,70);
   c.beginPath();
   for(let k=0;k<=34;k++){
    const v=k/34,l=v*len;
    const xx=u*(70-26*v+pulse)+Math.sin(v*7-time*1.7+u*2)*24*v+Math.sin(v*24+time*sway+j)*v*8+v*v*34;
    c.lineTo(xx,2+22*Math.cos(u*2)+l)
   }c.stroke()
  }
  for(let j=0;j<6;j++){
   for(let k=0;k<4;k++){
    c.beginPath();c.strokeStyle=tint(.14,82);c.lineWidth=1.3;
    for(let i=0;i<95;i++){
     const f=i/95;
     c.lineTo((j-2.5)*14+12*Math.sin(i/10-time*2+j)+Math.cos(i*.8+j+time*3)*k*3*(1-f)+26*f*f,8+i*(1.6+Math.sin(j)*.45))
    }c.stroke()
   }
  }
  c.scale(1+pulse*.007,1-pulse*.011);
  const cap=c.createRadialGradient(-10,-12,2,0,-3,102);
  cap.addColorStop(0,tint(.11));cap.addColorStop(.57,tint(.25));cap.addColorStop(.88,tint(.59,74));cap.addColorStop(1,tint(.07));
  c.beginPath();c.moveTo(-100,0);c.bezierCurveTo(-100,-112,88,-126,100,0);
  for(let j=0;j<=100;j++)c.lineTo(100*Math.cos(j*Math.PI/100),Math.sin(j*Math.PI/100)*25+4*Math.sin(j*1.4+time));
  c.closePath();c.fillStyle=cap;c.fill();c.lineWidth=1.6;c.strokeStyle=tint(.75,88);c.stroke();
  for(let i=0;i<33;i++){
   const u=Math.cos(i*Math.PI/32);
   c.beginPath();c.moveTo(-5,-85);c.bezierCurveTo(u*63,-87,u*99,-56,u*100,Math.sin(i*Math.PI/32)*25);
   c.lineWidth=i%4?.44:1.1;c.strokeStyle=tint(i%4?.24:.52,82);c.stroke()
  }
  for(let j=0;j<(detail?480:110);j++){
    let a=rng(j+320)*ta,rr=Math.sqrt(rng(j+106))*91;
    let u=Math.cos(a)*rr,v=Math.sin(a)*rr*.55-30;
    c.fillStyle=tint(.58,82);const size=rng(j+456)*1.9;c.fillRect(u,v,size,size)
  }
  c.restore()
 }
 function render(){
   const c=ctx,d=depth/800;
   const bg=c.createLinearGradient(0,0,W*.24,H);
   bg.addColorStop(0,"hsl("+(192+38*d)+",85%,"+(29-23*d)+"%)");bg.addColorStop(.55,"#041536");bg.addColorStop(1,"#020617");c.fillStyle=bg;c.fillRect(0,0,W,H);
   for(let j=0;j<21;j++){
     const x=(rng(j)+.12)*W;
     c.beginPath();c.moveTo(x,0);c.lineTo(x+W*(.01+.1*rng(19+j)),0);c.lineTo(x-W*(.13+rng(j)*.4)+W*.03*Math.sin(t),H);c.fillStyle="rgba(65,210,255,"+(.022*(1-d))+")";c.fill()
   }
   for(let i=0;i<430;i++){
    c.fillStyle="rgba(188,232,255,"+(.1+rng(i)*.55)+")";
    const s=rng(i+273)*1.6+.4;c.fillRect(rng(i+78)*W,(rng(i+160)*H+H-((t*6+depth)*s)%H)%H,s,s)
   }
   dx+=(aimX-dx)*.11;dy+=(aimY-dy)*.11;
   const narrow=W/H<1,sz=Math.min(W*(narrow?.228:.153),H*.27);
   const hue=181+135*d;
   jelly(W*(narrow?.91:.93),H*.08+Math.sin(t)*10,sz*.41,.53,hue+6,t+4);
   jelly(W*(narrow?.15:.405),H*.82,sz*.44,-.37,hue+48,t*1.1);
   jelly(W*(narrow?.68:.704)+dx+Math.sin(t*.65)*12,H*(narrow?.47:.325)+dy+Math.cos(t*1.1)*H*.026,sz,-.29+Math.sin(t*.65)*.14,hue,t,true);
   if(pulse){
    const age=reduce?.39:(performance.now()-pulse.born)/900;
    if(age<1)for(let j=0;j<3;j++){c.strokeStyle="rgba(158,247,255,"+((1-age)*.66)+")";c.beginPath();c.arc(pulse.x,pulse.y,age*(95+28*j),0,ta);c.stroke()}else pulse=null
   }
 }
 const resize=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  const k=Math.min(devicePixelRatio,1.7,1660/w);cv.width=Math.round(w*k);cv.height=Math.round(h*k);W=w;H=h;ctx.setTransform(k,0,0,k,0,0);render()
 };
 function tick(now){if(!visible)return;raf=requestAnimationFrame(tick);if(now-prev<(eco?32:16))return;t+=Math.min(.06,(now-prev)/1000);prev=now;render()}
 const ro=new ResizeObserver(resize);ro.observe(cv);
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;cancelAnimationFrame(raf);if(visible){resize();if(!reduce&&!edit)raf=requestAnimationFrame(tick)}});io.observe(el);
 if(!edit){
  slider.oninput=()=>{depth=+slider.value;el.querySelector("output").textContent=depth+" m";render()};
  cv.onpointermove=e=>{if(reduce)return;const b=cv.getBoundingClientRect();aimX=(e.clientX-b.left-b.width/2)*.1;aimY=(e.clientY-b.top-b.height/2)*.12};
  cv.onpointerleave=()=>aimX=aimY=0;
  cv.onpointerdown=e=>{pulse={x:e.offsetX,y:e.offsetY,born:performance.now()};if(reduce)render()}
 }
 return ()=>{visible=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect()}
}
let moonMap11;
function moon11(cv){
 const size=480,c=cv.getContext("2d");cv.width=cv.height=size;
 if(!moonMap11){
   const f=document.createElement("canvas");f.width=f.height=size;const g=f.getContext("2d");g.fillStyle="#d5d5d5";g.fillRect(0,0,size,size);
   let seed=322;const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
   for(let i=0;i<7800;i++){
    const r=i<55?rand()*73:rand()**5*14+.6,x=rand()*size,y=rand()*size;
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=rand()>.56?"#13131320":"#ffffff38";g.fill();
    g.beginPath();g.arc(x,y,r,0,Math.PI);g.strokeStyle="#ffffff76";g.lineWidth=r*.1;g.stroke()
   }
   const raw=g.getImageData(0,0,size,size).data;moonMap11=new Float32Array(size*size);
   for(let i=0;i<size*size;i++)moonMap11[i]=Math.max(.12,raw[i*4]/255+rand()*.35-.18)
 }
 return d=>{
   const img=c.createImageData(size,size),data=img.data,a=Math.PI*d/15,cos=Math.cos(a),sin=Math.sin(a);
   for(let i=0;i<size*size;i++){
    const x=(i%size-240)/238,y=(Math.floor(i/size)-240)/238,r=x*x+y*y;if(r>1)continue;
    const z=Math.sqrt(1-r),lux=Math.pow(Math.max(0,x*sin-z*cos),.38),grain=moonMap11[i];
    const m=i*4,intensity=(.074+lux*1.14)*grain;
    data[m]=22+234*intensity;data[m+1]=16+204*intensity;data[m+2]=31+148*intensity;data[m+3]=255
   }
   c.putImageData(img,0,0)
 }
}
