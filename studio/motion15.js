// Kinetic illustrations. All distances inside an SVG are in its 600-unit drawing space.
// Keep animations local to one scene, including a cancelled mid-flight interaction.
function motion15(root,k,art,d){
 const running=new Set(),extras=new Set(),[bg,ink,accent]=d.p;
 const ease='cubic-bezier(.18,.74,.22,1)',smooth='cubic-bezier(.44,0,.18,1)',spring='cubic-bezier(.19,1.46,.35,1)';
 function clear(){
  for(const a of running)a.cancel();running.clear();
  for(const n of extras)n.remove();extras.clear()
 }
 function run(node,frames,ms,delay=0,easing=ease,temporary=false){
  if(!node)return;
  const a=node.animate(frames,{duration:ms,delay,easing,fill:'backwards'});
  running.add(a);
  a.onfinish=()=>{running.delete(a);if(temporary){extras.delete(node);node.remove()}};
  return a
 }
 function play(i,prev,entry=false){
  clear();
  const svg=art.querySelector('svg'),imgs=[...art.querySelectorAll('img')],dir=prev>i?-1:1;
  const all=sel=>[...svg.querySelectorAll(':scope > '+sel)],many=(n,f)=>{for(let j=0;j<n;j++)f(j)};
  const vec=(x,y)=>x+'px '+y+'px',ang=v=>v+'deg';
  const pivot=(node,pos='center',abs=false)=>{
    node.style.transformBox=abs?'view-box':'fill-box';node.style.transformOrigin=pos;return node
  };
  const group=nodes=>{
   const wrap=document.createElementNS(svg.namespaceURI,'g');nodes[0].before(wrap);wrap.append(...nodes);return wrap
  };
  const hub=(nodes,x=300,y=300)=>pivot(group(nodes),vec(x,y),true);
  function trace(path,time,delay=0){
   const len=path.getTotalLength()+2;
   run(path,[{strokeDasharray:len+'px',strokeDashoffset:len+'px'},{strokeDasharray:len+'px',strokeDashoffset:'0px'}],time,delay,smooth)
  }
  function ring(x,y,r,delay=0,c=accent){
   const n=document.createElementNS(svg.namespaceURI,'circle');
   for(const [key,v] of Object.entries({cx:x,cy:y,r,fill:'none',stroke:c,'stroke-width':4}))n.setAttribute(key,v);
   svg.append(n);extras.add(n);
   run(pivot(n),{scale:[.1,1.28],opacity:[1,0]},720,delay,ease,true)
  }
  function fx(style,frames,time,delay=0,curve=smooth){
   const e=document.createElement('i');e.setAttribute('aria-hidden','true');e.className='fx15';e.style.cssText=style;
   art.append(e);extras.add(e);run(e,frames,time,delay,curve,true)
  }
  if(imgs.length){
   const sheet='inset:0;',shine='background:linear-gradient(108deg,transparent 31%,#fff1 39%,#fff9 46%,#fff3 50%,transparent 56%);mix-blend-mode:screen;';
   const beam=(color,x,y)=>'background:radial-gradient(ellipse at '+x+'% '+y+'%,'+color+',transparent 63%);';
   const blink=(x,y,size,t,angle=0)=>fx('left:'+x+'%;top:'+y+'%;width:'+size+'%;aspect-ratio:1;background:white;translate:-50% -50%;clip-path:polygon(50% 0,55% 44%,100% 50%,56% 55%,50% 100%,45% 56%,0 50%,44% 45%)',{scale:[0,1,0],rotate:[ang(angle),ang(angle+76)]},650,t);
   const drift=(n,width,color,wind,fall,ms)=>many(n,j=>{
    let s=1+(j*5%7);
    fx('left:'+((j*37+i*9)%101)+'%;top:'+((j*17)%102)+'%;border-radius:50%;background:'+color+';width:'+(.08+s*width)+'%;aspect-ratio:'+fall+';',{translate:[vec(0,-s*12),vec(wind,115+s*21)],opacity:[0,.82,.55,0]},ms+j*7,j*13,'linear')
   });
   const image=imgs[0];
   switch(k){
    case 'pool':
     many(4,j=>fx('left:'+(61+i*7)+'%;top:84%;translate:-50% -50%;border:2px solid #ecffff;box-shadow:0 0 12px #8bf5ff;border-radius:50%;width:35%;aspect-ratio:4',{scale:[.04,1.1],opacity:[0,.85,.45,0]},1240,j*150,ease));break;
    case 'city':
     drift(30,.003,'#f6f9ffcc',-18,.032,540);
     fx(sheet+'background:linear-gradient(transparent 69%,#f8752522 72%,#ffc07355 73%,transparent 78%)',{translate:['-100% 0','95% -7%'],opacity:[0,1,0]},940,80);break;
    case 'jazz':
     [-1,1].forEach(side=>fx('width:85%;height:135%;top:-8%;left:'+(side===1?38:-22)+'%;transform-origin:50% 0%;clip-path:polygon(47% 0,53% 0,100% 100%,0 100%);background:linear-gradient(#fff8d6b5,transparent);mix-blend-mode:screen',{rotate:[ang(-side*38),ang(side*(18+i*6)),ang(side*9)],opacity:[0,.8,.48,0]},1690,side===1?180:0));break;
    case 'sprint':
     many(13,j=>fx('height:'+(1+j%4)+'px;left:100%;top:'+(j*37%96)+'%;width:'+(8+j*5%40)+'%;transform:skewY(-6deg);background:linear-gradient(90deg,#fff,transparent)',{translate:['0 0','-160cqw 15cqw']},450-i*64,j*34,'linear'));break;
    case 'tomato':
     many(7+i*3,j=>fx('top:54%;left:65%;background:#ffe890;border-radius:70% 30%;width:.55%;aspect-ratio:.66',{translate:['0 0',vec(Math.sin(j*4)*114,-120-j*8),vec(Math.sin(j*4)*208,290)],rotate:['0deg','340deg'],opacity:[0,1,1,0]},840,j*24));break;
    case 'snow':drift(36,.125,'white',-42-i*42,1,1300);break;
    case 'rice':
     imgs.forEach((im,j)=>run(im,{clipPath:['inset(100% 0 0)','inset(0% 0 0)']},840,(3+j-i)%3*110));break;
    case 'chain':
     fx(sheet+shine,{translate:['-87% 15%','96% -15%']},980);
     many(5,j=>blink(16+j*16,76-j*j*3,7,170+j*125));break;
    case 'amber':
     many(3,j=>fx('bottom:-16%;left:'+(6+j*17)+'%;width:58%;height:88%;border-radius:50%;border:1px solid #fff4;'+beam(['#ffefad77','#ff8a4a66','#ad443f55'][i],50,70),{translate:['0 20%',(j-1)*25+'% -75%'],scale:[.24,1.2],opacity:[0,1,0]},1530,j*160));break;
    case 'lamp':
     fx(sheet+beam('#ffca7599',54,43)+'mix-blend-mode:screen',{opacity:[0,.38,.24,1,0],scale:[.25,.58,1.45]},1220-i*105);
     break;
    case 'pleat':
     many(11,j=>fx('left:'+(j*9.1)+'%;top:0;width:9.2%;height:100%;background:linear-gradient(to right,#1009058a,#fff4);transform-origin:left',{scale:['0 1','1 1','0 1']},660,Math.abs(5-j)*65));break;
    case 'denim':
     [4,96].forEach((y,j)=>fx('top:'+y+'%;height:.4%;width:100%;background:repeating-linear-gradient(to right,#ffefc2 0 2%,transparent 2% 3.5%);transform-origin:'+(j?'right':'left'),{scale:['0 1','1 1','1 1'],opacity:[1,1,0]},1310,0,'steps(32)'));break;
    case 'tent':
     many(17,j=>fx('left:'+(j*43%94)+'%;bottom:'+(j*31%64)+'%;background:#ffe697;width:.8%;aspect-ratio:1;border-radius:100%;box-shadow:0 0 12px 4px #ffce4866',{translate:['0 0',vec(25,-38),vec(-13,-82)],opacity:[0,1,.35,.75,0]},1370,j*41));break;
    case 'inn':
     [-1,1].forEach(j=>fx('height:100%;width:51%;top:0;'+(j===1?'right':'left')+':0;background:repeating-linear-gradient(90deg,#211406 0 5%,#382317 5% 9%)',{translate:['0 0',j*104+'% 0']},920,0,ease));break;
    case 'puff':
     many(26,j=>fx('left:'+(j*31%98)+'%;top:-3%;width:'+(j%3+.6)*.5+'%;aspect-ratio:1;border-radius:40%;background:#fff8dd',{translate:['0 0',vec(29*Math.cos(j),175+7*j)],rotate:['-80deg','312deg'],opacity:[0,1,0]},900,j*19));break;
    case 'tea':
     many(4,j=>fx('left:'+(27+j*13)+'%;bottom:44%;width:14%;height:33%;border-radius:100%;border-left:3px solid #fffb;'+beam('#fff6',20,50),{translate:['0 22%','25% -33%','-16% -89%'],rotate:['-16deg','15deg','-18deg'],opacity:[0,.83,0]},1300,j*140));break;
    case 'bag':
     run(pivot(art,'50% 6%'),{rotate:[ang(dir*12),ang(-dir*6),ang(dir*2),ang(-dir),ang(0)]},1140,0,'ease-in-out');break;
    case 'pearl':
     (i===0?[29,71]:[i===1?29:71]).forEach((x,j)=>{
      fx(sheet+beam('#fffde5aa',x,56),{opacity:[0,.9,0]},910,150*j);blink(x,57,19,150+j*120)
     });break;
    case 'emerald':
     many(8,j=>fx(sheet+'background:conic-gradient(from '+45*j+'deg at 50% 50%,#c1ffcc88,transparent 33deg);mix-blend-mode:screen',{rotate:['-24deg','24deg'],opacity:[0,.93,0]},465,j*66));blink(54,43,24,390,21);break;
    case 'fruit':
     run(art,{rotate:['0deg','-9deg','4deg','0deg']},650);
     many(10,j=>fx('left:50%;top:50%;width:4%;aspect-ratio:.55;border-radius:100% 0;background:#bbeb67',{translate:['0 0',vec(280*Math.sin(j*3.77),265*Math.cos(j*3.77))],rotate:['0deg',ang(j*67)],opacity:[0,1,0]},740,j*25,ease));break;
    case 'concrete':
     fx(sheet+'background:repeating-linear-gradient(-36deg,#10131780 0 7%,transparent 7% 11%)',{translate:['-42% -34%','0 0','30% 22%'],opacity:[0,1,0]},1670);break;
    case 'silver':
     fx(sheet+'background:linear-gradient(to top,#331508ef,#c47528af,transparent 87%);mix-blend-mode:color',{translate:['0 -95%','0 0','0 100%']},1190);break;
    case 'carve':
     many(9,j=>fx('left:0;top:'+j*11+'%;height:11.5%;width:100%;background:repeating-linear-gradient(28deg,'+ink+' 0 3px,'+bg+' 3px 6px);transform-origin:'+(j%2?'right':'left'),{scale:['1 1','0 1']},510,j*50,ease));break;
    case 'cans':
     many(14,j=>fx('bottom:5%;width:3.5%;left:'+(12+5.6*j)+'%;height:32%;background:linear-gradient(transparent,#fff);transform-origin:bottom',{scale:['1 0','1 '+(.45+j%4*.18),'1 .1','1 .65','1 0']},745,j*37));break;
    case 'camera':
     imgs.forEach((im,j)=>run(im,{translate:['0 -103%','0 4%','0 0']},610,j*72));
     fx(sheet+'background:white',{opacity:[0,.63,0]},325,500);break;
    case 'wing':
     fx(sheet+beam(['#ffdfa4ba','#ff6d2499','#8385ffa3'][i],53,61),{translate:['-48% 32%','36% -19%'],opacity:[0,.98,0]},1420);
     many(3,j=>fx('width:117%;height:1px;background:linear-gradient(90deg,transparent,#fff);left:-120%;top:'+(17+j*3)+'%;rotate:-9deg',{translate:['0 0','210% -24cqw']},1220,j*55,'linear'));break;
    case 'onigiri':
     run(image,{clipPath:['polygon(0 100%,50% 0,50% 0,100% 100%)','polygon(0 100%,0 0,100% 0,100% 100%)']},740);
     run(art,{translate:['0 -17%','0 0','0 -4%','0 0']},820,0,'ease-in-out');break;
    case 'noir':
     many(2,j=>fx('width:100%;height:50%;top:'+(j*50)+'%;background:#101010',{translate:['0 0','0 '+(j?1:-1)*104+'%']},730,100));break;
   }
   return
  }
  if(!svg)return;
  const parts=[...svg.children],gs=all('g'),rs=all('rect'),circles=all('circle'),paths=all('path'),texts=all('text');
  const spin=(node,angle,ms,delay=0,curve=smooth)=>run(node,{rotate:[ang(angle),'0deg']},ms,delay,curve);
  const drop=(node,h,t,bounce=12)=>run(node,{translate:[vec(0,-h),vec(0,0),vec(0,-bounce),vec(0,0)],offset:[0,.61,.78,1]},620,t,'cubic-bezier(.4,0,.74,1)');
  const needle=(angles,full)=>{let delta=entry?-146:angles[prev]-angles[i];if(full||!delta)delta=(delta+360)%360-360;return delta};
  switch(k){
   case 'capsule':{
    let n=[7,14,21][i];
    gs.forEach((el,j)=>{
     const t=35*(j%8+Math.floor(j/8));
     run(el.children[3],{fill:[ink,accent,j===n?bg:ink]},384,t);
     if(j===n)run(pivot(el.children[1],'center top'),{scale:['1 1','1 .08','1 1']},830,t)
    });break}
   case 'locker':{
    const door=gs[[3,9,7][i]],flap=group([...door.children].slice(1));
    run(pivot(flap,'left'),{transform:['perspective(400px) rotateY(-86deg)','perspective(400px) rotateY(7deg)','perspective(400px) rotateY(0deg)']},900,0);
    run(door.lastChild.lastChild,{fill:[ink,accent,bg]},490,490);break}
   case 'seats':{
    const seat=gs[[6,20,35][i]],y=[153,297,441][i],x=[80,237,520][i];
    const spot=document.createElementNS(svg.namespaceURI,'circle');
    spot.setAttribute('r',11);spot.setAttribute('fill',accent);svg.append(spot);extras.add(spot);
    run(spot,{translate:[vec(300,18),vec(300,y),vec(x,y)],offset:[0,.62,1]},805,0,smooth,true);
    run(pivot(group([seat])),{scale:[.73,1.13,1]},410,710);ring(x,y,54,760);break}
   case 'reef':
    spin(hub([gs.at(-1)]),needle([0,90,270]),1010,0,spring);
    gs.slice(0,21).forEach((g,j)=>run(g.firstChild,{strokeWidth:[2,6,2]},530,j*28));break;
   case 'trace':
    paths.forEach((p,j)=>trace(p,850,j*22));ring(307,310,60,397);break;
   case 'windx':
    paths.forEach((p,j)=>run(p,{translate:[vec(-dir*93,0),vec(16,9),vec(0,0)],opacity:[.18,1,1]},940,j*19));break;
   case 'vaultx':
    gs.forEach((g,j)=>run(g,{translate:[vec((j%2?1:-1)*300,-70),vec(0,0)]},560,j*90,spring));break;
   case 'steps':
    rs.forEach((el,j)=>run(pivot(el,'bottom'),{scale:['1 .04','1 1']},575,(dir<0?17-j:j)*34,spring));break;
   case 'rest':
    spin(hub([gs.at(-1)]),entry?-270:(prev===i||prev*i?-360:prev===0?-180:180),1050);
    spin(hub([gs.at(-2)]),entry?-80:16*(prev-i),1010);
    run(circles.at(-1),{translate:[vec(-25,15),vec(0,0)]},1330);break;
   case 'lensx':
    texts.forEach((t,j)=>run(t,{fill:[bg,accent,j===4?accent:ink]},470,104*j));
    fx('left:3%;top:0;height:2px;width:94%;background:'+accent,{top:['5%','94%'],opacity:[0,1,1,0]},1080,0,'linear');break;
   case 'atom':
    gs.slice(-1-i).forEach((el,j)=>spin(hub([el]),j===2?300:-360,1290+j*120,0,ease));
    run(hub(gs.slice(90,95)),{scale:[.36,1.2,1],rotate:['-138deg','0deg']},770);break;
   case 'notes':{
    const x=52+164*i;
    run(group([rs[i*2],circles[i*2]]),{translate:['0 0','0 32px','0 0']},525,0,'ease-in-out');
    [0,173,346].forEach(t=>ring(x,434,58,t,ink));break}
   case 'kana':
    run(pivot(texts[0]),{transform:['perspective(850px) rotateY(95deg)','perspective(850px) rotateY(-6deg)','perspective(850px) rotateY(0deg)']},800);
    spin(pivot(group([circles[0],texts[1]])),130,655,180,spring);break;
   case 'cutbar':
    gs.forEach((g,j)=>run(hub([g]),{rotate:[0,-14-i*10,4,-15-i*10,0].map(v=>ang((j?-1:1)*v))},979,0,'ease-in-out'));
    fx('top:29%;left:12%;width:76%;height:1px;border-top:2px dashed '+accent,{clipPath:['inset(0 0 0 0)','inset(0 50% 0 50%)']},350,124);break;
   case 'laundry':
    spin(hub(gs.slice(1),300,340),-636-i*98,1650,100,smooth);
    spin(hub([gs[0]],461,84),entry?-80:(prev-i)*60,435,0,spring);break;
   case 'printx':
    [...gs[0].children].forEach((g,j)=>run(g,{translate:[vec((i===1||j?1:-1)*386,0),vec(0,0)]},665,j*250,spring));break;
   case 'paws':{
    const head=gs[0];
    [2,3].forEach(j=>run(pivot(head.children[j]),{scale:['1 1','1 .06','1 1']},198,451));
    run(pivot(group([head]),'50% 82%'),{rotate:['0deg','9deg','-13deg','6deg','0deg']},1060,0,'ease-in-out');
    run(pivot(head.firstChild,'top'),{scale:['1 1','1.07 .86','.93 1.04','1 1']},990);break}
   case 'keysx':
    [...gs[0].children].forEach((g,j)=>{
     const last=group([...g.children].slice(1));
     run(last,{translate:['0 0','0 8px','0 0'],opacity:[1,.54,1]},320,(j%7+Math.floor(j/7))*54)
    });break;
   case 'watchx':
    [...gs[0].children].forEach((g,j)=>run(g,{opacity:[.08,1]},204,j*14));
    run(texts[0],{clipPath:['inset(100% 0 0)','inset(0% 0 0)'],translate:[vec(0,42),vec(0,0)]},520);break;
   case 'tree':
    paths.forEach((el,j)=>trace(el,815,j*26));break;
   case 'busx':
    run(pivot(texts[0]),{transform:['perspective(800px) rotateX(-94deg)','perspective(800px) rotateX(14deg)','perspective(800px) rotateX(0deg)']},644,0);
    rs.slice(1).forEach((r,j)=>run(r,{fill:[bg,accent,ink]},325,j*34));break;
   case 'tape':
    run(pivot(group(rs.slice(1)),'left'),{scale:['.01 1','1 1']},860,0,spring);
    run(texts[0],{translate:[vec(-dir*220,0),vec(0,0)],opacity:[0,1]},630,0,ease);break;
   case 'bike':
    gs.slice(0,2).forEach(g=>spin(hub([...g.children],148,382),-422,1260,0,ease));
    spin(hub([gs[2]],295,386),-285,1260,0,ease);
    run(svg,{translate:['-52% 0','0% 0']},1260);break;
   case 'ferry':
    paths.slice(0,6).forEach((el,j)=>run(el,{translate:[vec(-33,0),vec(19,-9),vec(0,0)]},960,j*68));
    run(pivot(group(parts.slice(6)),'bottom'),{rotate:['-4deg','3deg','-1deg','0deg'],translate:['-15% 0','0% 0']},1400,0,'ease-in-out');break;
   case 'port':
    rs.slice(5).forEach((el,j)=>drop(el,390,Math.floor(j/6)*110+j%6*44,6));break;
   case 'pin':
    spin(hub(gs),-94,604);
    run(pivot(circles[0]),{scale:[(140-prev*51)/(140-i*51),.03,1]},760,0,'ease-in-out');break;
   case 'court':{
    const ball=circles.at(-1),x=300-Number(ball.getAttribute('cx')),y=110-Number(ball.getAttribute('cy'));
    const arc=Array.from({length:19},(_,n)=>{let t=n/18;return {translate:vec(x*t,y*t-260*t*(1-t)),scale:1+.44*Math.sin(t*Math.PI),offset:t*.73}});
    run(pivot(ball),[...arc,{translate:vec(x,y),scale:.23,opacity:0,offset:.82},{translate:vec(0,0),scale:.8,opacity:0,offset:.83},{translate:vec(0,0),scale:1,opacity:1}],1150,0,'linear');
    ring(300,110,57,822,ink);break}
   case 'swim':{
    const lane=gs[[2,4,1][i]],x=[243,403,163][i];
    run(group([...lane.children].slice(-2)),{translate:['0 293px','0 156px','0 136px','0 0']},1170,0,'ease-in-out');
    many(4,j=>ring(x,538-j*54,32,204+j*220));break}
   case 'palettex':
    gs.forEach((g,j)=>spin(hub([g],300,472),43-14*j,690,j*58,spring));break;
   case 'curve':
    trace(paths[0],730);
    run(circles.at(-1),{offsetDistance:['0%','100%']},1190,0,['linear','ease-in-out',spring][i]);break;
   case 'mailx':{
    const env=gs[0];
    run(pivot(env.children[1],'top'),{scale:['1 -.55','1 1']},560);
    run(pivot(group([...env.children].slice(3,5))),{scale:[2.5,.83,1],rotate:['35deg','0deg'],opacity:[0,1,1]},380,444);break}
   case 'devx':
    run(pivot(texts[0]),{clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)']},521,0,'steps(8)');
    rs.slice(2).forEach((el,j)=>run(pivot(el,'left'),{scale:['0 1','1 1']},240,510+j*56));break;
   case 'prism':{
    const n=gs.length/2;
    gs.slice(0,n).forEach((el,j)=>spin(hub([el]),-360*(j+.5)/n,865,j*18));
    spin(hub(gs.slice(n)),190,1200);break}
   case 'eggs':
    [...gs[0].children].slice(1).forEach((g,j)=>{if(g.children.length>1)drop(group([...g.children].slice(1)),200+j*22,j*64,4)});break;
   case 'grain':
    run(group(circles),{clipPath:['inset(98% 0 0)','inset(0% 0 0)']},1060,0,'linear');
    many(12,j=>fx('top:21%;left:'+(35+j*71%30)+'%;background:'+ink+';border-radius:50%;width:1.7%;aspect-ratio:1',{top:['21%',(79-i*12)+'%'],opacity:[0,1,1,0]},501,j*46,'ease-in'));break;
   case 'ice':
    gs.forEach((g,j)=>{drop(g,425,j*90,21);spin(pivot(g.firstChild),-117,675,j*90)});
    run(pivot(rs[2],'bottom'),{scale:['1 .48','1 1']},800,360,spring);break;
   case 'dice':
    gs.forEach((g,j)=>{drop(g,400,72*j,68);spin(pivot(group([...g.children])),j%2?247:-311,731,j*72,ease)});break;
   case 'mix':
    gs.forEach((g,j)=>run(pivot(g,'bottom'),{scale:['1 .17','1 1','1 .36','1 .85','1 .2','1 1']},120000/[72,112,144][i],(j*47)%187,'ease-in-out'));break;
   case 'circus':
    gs.slice(12).forEach((g,j)=>spin(hub([g]),-360,1290-j*86,j*86));
    spin(pivot(texts[0]),144,944,124,spring);break;
   case 'puzzle':
    parts.forEach((el,j)=>run(pivot(el),{translate:[vec([284,-233,22,-83][j],[-80,96,-191,251][j]),vec(0,0)],rotate:[ang(j%2?90:-90),'0deg']},680,j*130,spring));break;
   case 'solar':
    run(circles.at(-1),{translate:[vec(entry?-330:(prev-i)*140,0),vec(0,0)]},1550,0,smooth);
    run(pivot(group(gs)),{scale:[.68,1.1,1]},1600);break;
   case 'stars':
    trace(paths[0],1290);
    circles.slice(76).forEach((el,j)=>run(pivot(el),{scale:[0,1.5,1]},480,Math.floor(j/2)*140));break;
   case 'launch':{
    const rocket=gs.at(-1),shift=entry?177:116*(i-prev);
    run(rocket,{translate:[vec(0,shift),vec(-2,shift+3),vec(2,shift),vec(0,0)],offset:[0,.1,.17,1]},1180,0,smooth);
    if(i)run(pivot(rocket.lastChild,'top'),{scale:['1 .1','1 1','1 .62','1 1.1','1 .85','1 1']},1190);
    many(6,j=>ring(300+(j%2?-1:1)*(17+12*j),560,27+j*8,j*61,ink));break}
   case 'mars':
    paths.forEach((p,j)=>run(p,{translate:[vec(dir*(15+j*9),21+j*3),vec(0,0)]},1210-j*43,0));
    drop(group(parts.slice(-2)),209,405);break;
   case 'tower':
    spin(hub([gs.at(-1)]),needle([90,225,315],true),1150);
    run(pivot(gs.at(-1).lastChild),{scale:[1,2,.7,1]},555,900);break;
   case 'cases':
    run(group(rs.slice(0,2)),{translate:['0 132px','0 0']},449,0,spring);
    run(group(rs.slice(4)),{translate:[vec(0,entry?34:(i-prev)*44),vec(0,0)]},560,0);
    run(hub([gs[0]],326,260),{rotate:['-48deg','20deg','-13deg','5deg','0deg']},1220,0,'ease-in-out');break;
   case 'fastpay':
    run(rs.at(-1),{translate:[vec(0,-91*i),vec(0,194-i*91),vec(0,0)]},892,0,'ease-in-out');
    run(texts[0],{opacity:[0,1]},188,511);break;
   case 'crate':{
    const [box,side,lid,tape,label]=gs[0].children;
    run(pivot(side,'right'),{scale:['0 1','1 1']},380);
    run(pivot(lid,'top'),{scale:['1 -.3','1 1']},485,190);
    trace(tape,488,599);run(pivot(label),{scale:[2.1,1],opacity:[0,1]},216,815);break}
   case 'route':{
    const path=paths[0],marker=circles[i+1];
    const dist=[158,531,911],length=path.getTotalLength();
    const v=marker.cloneNode();v.setAttribute('cx','0');v.setAttribute('cy','0');
    v.setAttribute('r',14);v.setAttribute('fill',ink);v.style.offsetPath="path('"+path.getAttribute('d')+"')";
    svg.append(v);extras.add(v);
    const at=j=>dist[j]/length*100+'%';
    run(v,{offsetDistance:[entry||i===prev?'0%':at(prev),at(i)]},1100,0,'ease-in-out',true);
    run(pivot(marker),{scale:[.28,1],opacity:[.06,1]},460,940,spring);break}
  }
 }
 return {play,destroy:clear}
}
