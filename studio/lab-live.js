// Reusable visual pieces. Drawing work only happens in the visible viewport.
const labDescriptions={
 labportrait:"Chân dung hàng nghìn hạt phản ứng con trỏ, chuyển sang mã ASCII hay phân rã theo cuộn. Thay ảnh bằng tệp tại máy.",
 labtype:"Ảnh dệt từ ký tự ASCII theo độ sáng, tương tác con trỏ.",labscatter:"Ảnh phân rã và tái tạo bằng hạt màu khi cuộn hoặc bấm.",
 labfold:"Năm nếp ảnh tương tác, mở một nếp bằng rê chuột, chạm hoặc phím mũi tên.",
 labsky:"Cảnh cực quang nhiều lớp, thị sai theo chuột và cuộn, chỉnh ánh sáng bằng thời gian."
};
function albumEntries(x){
 return ["Đỉnh cao","Đồi cỏ","Mặt hồ","Cồn cát","Mép sóng"].map((t,i)=>[
   x["foldTitle"+i]??t,x["foldNote"+i]??["4.800 m","710 m","345 m","52 m","0 m"][i]
 ])
}
function labMarkup(x,project){
 const k=x.panel,src=project.files[x.src]||"",wrap=(n,v)=>'<div class="lab8 l8-'+n+'">'+v+'</div>';
 if(k==='labfold'){
  return wrap('fold',albumEntries(x).map(([t,note],i)=>'<button type="button" data-f="'+i+'" aria-expanded="'+(i===2)+'"><i style="background-image:url('+src+');background-position:center '+i*25+'%"></i><b>0'+(i+1)+'</b><span>'+esc(t)+'</span><em>'+esc(note)+'</em></button>').join(""));
 }
 if(k==='labsky')return sky8();
 if(!['labportrait','labtype','labscatter'].includes(k))return "";
 return wrap('dye','<img draggable="false" src="'+src+'" alt="'+esc(x.name)+'"><canvas aria-hidden="true"></canvas><div class="l8-modes">'+['Hạt','ASCII','Tan ảnh'].map((s,i)=>'<button type="button" data-ink="'+i+'" aria-pressed="'+(i===['labportrait','labtype','labscatter'].indexOf(k))+'">'+s+'</button>').join('')+'</div>');
}
function startLab(f,x,p,reduce,edit){
 const el=f.querySelector('.lab8');if(!el)return;
 const many=s=>[...el.querySelectorAll(s)];
 if(x.panel==="labfold"){
  if(edit)return;
  const cells=many('button');
  const pick=b=>cells.forEach(c=>c.setAttribute('aria-expanded',b===c));
  for(const b of cells){
   b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(b)};
   b.onclick=()=>pick(b);
   b.onkeydown=e=>{
    const d={ArrowLeft:-1,ArrowRight:1,ArrowDown:1,ArrowUp:-1}[e.key];
    if(d){e.preventDefault();let a=cells[(cells.indexOf(b)+d+5)%5];a.focus({preventScroll:true});pick(a)}
   }
  }
  return
 }
 if(x.panel==="labsky")return edit?null:skyMotion8(el,reduce);
 const im=el.querySelector('img'),c=el.querySelector('canvas'),g=c.getContext('2d');
 let visible=false,disposed=false,frame=0,mode=['labportrait','labtype','labscatter'].indexOf(x.panel),data,table,w=0,h=0,dx=0,dy=0,radius=0,burst=0,heat=0,scroll=0,last=0;
 const controls=many('button');
 const schedule=()=>{if(!disposed&&!frame&&visible&&data)frame=requestAnimationFrame(draw)};
 const size=()=>{
   if(disposed||!visible||!im.naturalWidth||!el.clientWidth||!el.clientHeight)return;
   const wide=el.clientWidth,high=el.clientHeight;
   const ratio=Math.min(1.8,1200/high,1560/wide);
   w=c.width=Math.round(wide*ratio);h=c.height=Math.round(high*ratio);
   const cols=Math.round(Math.min(mode===1?147:223,Math.max(48,wide/(mode===1?5:3.1)))),rows=Math.min(280,Math.round(cols*h/w/(mode===1?1.42:1)));
   const s=document.createElement('canvas');s.width=cols;s.height=rows;
   const a=s.getContext('2d'),scale=Math.min(cols/im.naturalWidth,rows/im.naturalHeight);
   const W=im.naturalWidth*scale,H=im.naturalHeight*scale;
   a.drawImage(im,(cols-W)/2,(rows-H)/2,W,H);
   const rgba=a.getImageData(0,0,cols,rows).data;
   const ramp=' .:;!i+xo#8%@',step=w/cols,sz=h/rows;
   data=[];table=[];
   for(let j=0;j<16;j++){
    let l=j/15;
    table.push(mode===1?'rgb('+Math.floor(10+160*l)+' '+Math.floor(25+220*l)+' '+Math.floor(45+209*l)+')':'rgb('+Math.floor(20+235*l)+' '+Math.floor(15+228*l*l**.3)+' '+Math.floor(19+191*l*l)+')');
   }
   for(let n=0;n<cols*rows;n++){
    const r=rgba[n*4],green=rgba[n*4+1],b=rgba[n*4+2],v=(r*2+green*5+b)/8;
    if(v<12||rgba[n*4+3]<50)continue;
    const rnd=Math.sin(52.1*n+4.42)*1057,rx=rnd-Math.floor(rnd),ry=(rx*197)%1;
    const color=mode===2?'rgb('+r+' '+green+' '+b+')':table[Math.min(15,Math.round(v/17))];
    data.push([(n%cols+.5)*step,(Math.floor(n/cols)+.5)*sz,rx,ry,color,ramp[Math.ceil(v/255*(ramp.length-1))]]);
   }
   c._cell=[step,sz];schedule()
 };
 function draw(t){
  frame=0;if(disposed||!visible||!data)return;
  const tick=Math.max(.4,Math.min(4,(t-last)/16.67));last=t;
  const [step,sz]=c._cell;
  g.clearRect(0,0,w,h);
  g.font='bold '+Math.round(sz*1.13)+'px monospace';g.textAlign='center';g.textBaseline='middle';
  const R=Math.min(w,h)*.195,amount=Math.max(scroll,burst);
  for(const [x,y,rx,ry,color,ch] of data){
    let xx=x,yy=y;
    if(heat){
     const p=x-dx,q=y-dy,d=p*p+q*q;
     if(d<R*R){const r=Math.sqrt(d)||1,mag=(1-r/R)**2*heat*R;xx+=p/r*mag;yy+=q/r*mag}
    }
    let u=amount?Math.min(1,Math.max(0,(amount-.32*ry-.28*(1-y/h))*2.3)):0;
    if(u){xx+=(rx-.5)*w*u*1.24;yy-=u*h*(.23+.99*ry);if(yy<0||xx<0||xx>w)continue}
    g.fillStyle=color;
    if(mode===1)g.fillText(ch,xx,yy);
    else if(mode===2)g.fillRect(xx-step*.52,yy-sz*.52,step*(1.04-.6*u),sz*(1.04-.6*u));
    else {const l=(.49+.6*ry)*step;g.fillRect(xx-l/2+step*.54*(rx-.5),yy-l/2+sz*.54*(ry-.5),l,l)}
  }
  el.classList.add('drawn');
  if(heat||burst){
   heat*=.94**tick;burst=Math.max(0,burst-.021*tick);if(heat<.012)heat=0;
   schedule();
  }
 }
 const ro=new ResizeObserver(()=>{if(visible)size()});ro.observe(el);
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){measure();size()}});io.observe(el);
 function measure(){if(reduce||edit||!visible)return;const r=el.getBoundingClientRect();scroll=Math.min(.98,Math.max(0,-r.top/r.height*1.35));schedule()}
 im.onload=size;
 if(!edit){
  if(!reduce){
   window.addEventListener('scroll',measure,{passive:true});
   el.onpointermove=e=>{if(e.pointerType==="touch")return;const r=el.getBoundingClientRect();dx=(e.clientX-r.left)*w/r.width;dy=(e.clientY-r.top)*h/r.height;heat=.93;schedule()};
   el.onclick=e=>{if(!e.target.closest("button")){burst=.87;schedule()}}
  }
  controls.forEach((b,i)=>b.onclick=()=>{mode=i;burst=reduce?0:.7;controls.forEach(a=>a.setAttribute('aria-pressed',a===b));size()});
 }
 return ()=>{disposed=true;ro.disconnect();io.disconnect();cancelAnimationFrame(frame);im.onload=null;window.removeEventListener('scroll',measure)}
}
function sky8(){
 let seed=732;
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 let html='<div class="lab8 l8-sky"><div class="l8-head"><b>68°25′ N　18°49′ E</b><span>ABISKO　 /　 SE</span></div>';
 html+='<div class="l8-stars">'+Array.from({length:126},()=>'<i style="left:'+rand()*100+'%;top:'+rand()*86+'%;opacity:'+(.3+rand()*.7)+';scale:'+(.5+rand())+'"></i>').join("")+'</div><div class="l8-veil"></div><div class="l8-moon"></div>';
 const curve=(n,base,dist)=>Array.from({length:n},(_,i)=>[Math.round(i*1540/(n-1)),Math.round(base+Math.sin(i/(n-1)*8+dist)*59+Math.sin(i*.42)*7+Math.sin(i*.145)*14+rand()*8)]);
 for(let l=0;l<4;l++){
  const path=curve(161,338+l*67,l*1.6),fg=['#28657a','#173b59','#102c42','#061522'][l];
  let d="M0 830 L"+path.map(t=>t.join(' ')).join(' L')+" L1540 830Z";
  if(l>=2)for(const [x,y] of path){
   const h=rand()*(l===3?174:70)+8;
   if(l===3&&x>560&&x<1000)continue;
   d+=' M'+x+' '+(y-h)+'l'+h*.105+' '+h*.44+' -'+h*.065+' -5 '+h*.12+' '+h*.36+' -'+h*.08+' -6 '+h*.13+' '+h*.45+' h-'+h*.42+' l'+h*.14+' -'+h*.44+' -'+h*.09+' 10 '+h*.12+' -'+h*.37+' -'+h*.06+' 4Z'
  }
  html+='<svg class="l8-mtn" style="--d:'+(l+1)+'" viewBox="0 0 1540 800" preserveAspectRatio="none" aria-hidden="true"><path fill="'+fg+'" d="'+d+'"/>'+(l<2?'<path fill="#a9efdd" opacity=".24" d="'+path.slice(0,-1).map(([x,y],i)=>'M'+x+' '+y+' L'+path[i+1].join(' ')+' l'+(23+Math.sin(i*.3)*24)+' '+(rand()*68+5)+'Z').join("")+'"/>':'')+'</svg>';
 }
 return html+'<div class="l8-time"><time>22:00</time><input type="range" min="0" max="10" value="4" aria-label="Giờ quan sát cực quang"><span>04:00</span></div></div>'
}
function skyMotion8(el,reduce){
 const slider=el.querySelector("input");
 slider.oninput=()=>{let n=+slider.value;el.querySelector('time').textContent=String((n+18)%24).padStart(2,"0")+":00";el.style.setProperty('--light',Math.abs(n-5)/5);el.style.setProperty('--moon',15+n*6+"%");el.style.setProperty('--hue',n*18-72+"deg")};
 if(reduce)return;
 let raf,active=false;
 function read(){if(!active||raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=el.getBoundingClientRect();el.style.setProperty("--sy",Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight))*19+"px")})}
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;read()});io.observe(el);
 el.onpointermove=e=>{const r=el.getBoundingClientRect();el.style.setProperty('--sx',(.5-(e.clientX-r.left)/r.width)*4+'%')};
 el.onpointerleave=()=>el.style.setProperty('--sx','0%');
 window.addEventListener("scroll",read,{passive:true});return ()=>{io.disconnect();cancelAnimationFrame(raf);window.removeEventListener("scroll",read)}
}
