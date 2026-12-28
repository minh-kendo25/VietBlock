// Vân Hà — each station is a seeded triangle mesh. Coordinates are in scene units, water at y=0.
function buildValley(n,compact){
 const {sin,cos,PI,abs,hypot}=Math, tau=PI*2, B=n===1,C=n===2;
 let seed=(n+4)*971, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const out=[];
 function triangle(a,b,d,c,shade=1){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],ex=d[0]-a[0],ey=d[1]-a[1],ez=d[2]-a[2];
  const x=dy*ez-dz*ey,y=dz*ex-dx*ez,z=dx*ey-dy*ex;
  const norm=hypot(x,y,z)||1,l=abs((x*.8+y*.8-z*.2)/norm);
  const t=shade<0?-shade:shade*(.73+.28*l);
  // Signed channels mark bird, waterfall and lantern vertices in the GPU buffer.
  const r=(c>>>16)*t/255*(!compact&&c===0x1c3441?-1:1);
  const g=(c>>8&255)*t/255*(!compact&&(c===0x9cd1ce||c===0xcfefe0)?-1:1);
  const h=(c&255)*t/255*(!compact&&c===0xffb440?-1:1);
  out.push(...a,r,g,h,...b,r,g,h,...d,r,g,h)
 }
 const quad=(a,b,d,e,c,t)=>{triangle(a,b,d,c,t);triangle(a,d,e,c,t)};
 function post(x,y,z,rad,h,c,top=rad,sides=6,drift=0){
  const p=[x+drift,y+h,z];let a=[x+rad,y,z],b=[x+top+drift,y+h,z];
  for(let k=1;k<=sides;k++){
   const r=k*tau/sides,s=sin(r),u=cos(r),d=[x+rad*u,y,z+s*rad],e=[p[0]+top*u,p[1],z+s*top];
   triangle(a,d,b,c);
   if(top){triangle(d,e,b,c);triangle(b,e,p,c,1.15)}
   a=d;b=e
  }
 }
 function box(x,y,z,w,h,l,c){
  let lo=x-w/2,hi=x+w/2,f=z+l/2,b=z-l/2,t=y+h;
  const a=[lo,y,f],d=[hi,y,f],e=[hi,y,b],s=[lo,y,b],A=[lo,t,f],D=[hi,t,f],E=[hi,t,b],S=[lo,t,b];
  quad(a,d,D,A,c,.99);quad(d,e,E,D,c,1.22);quad(e,s,S,E,c,.71);quad(s,a,A,S,c,.79);quad(A,D,E,S,c,1.18)
 }
 function cable(a,b,r,c){
  const move=(p,i)=>p.map((v,j)=>j===i?v+r:v);
  quad(a,b,move(b,1),move(a,1),c);quad(a,b,move(b,2),move(a,2),c)
 }
 function mound(x,y,z,w,h,d,c,k=7){
  let a=[x+w,y,z],peak=[x+w*.15,y+h,z];
  for(let i=1;i<=k;i++){
   let s=i*tau/k,b=[x+w*cos(s),y,z+d*sin(s)];
   triangle(a,b,peak,c,.85+.28*rand());a=b
  }
 }
 const pines=B?[0x3e7453,0x60934b,0x265c48,0x93ac4c,0x215143]:C?[0x21414b,0x457362,0x345348]:[0x12474b,0x306950,0x528552,0x245552,0x184147];
 function tree(x,y,z,h,near){
  const c=pines[Math.floor(rand()*pines.length)],r=h*(B?.27:.23);
  if(near||B)post(x,y-.5,z,h*.039,h*.83+.5,0x4a4432,.035,4);
  let t=B?.32:.15;
  if(B){
   for(let i=0;i<(near?4:1);i++){
    const u=x+(i?cos(2.1*i)*r*.83:0),v=z+(i?sin(2.1*i)*r*.83:0);
    const g=y+h*(i?.58+rand()*.19:.79),R=r*(i?.67:1);
    post(u,g-R*.73,v,R*.2,R*.73,c,R,5);
    post(u,g,v,R,R*.8,i===2?0x9db84b:c,R*.37,5,.03)
   }
  }else{
   const count=near?4:1;
   for(let i=0;i<count;i++){
    const v=i/count;post(x,y+(near?t+v*.62:-.09)*h,z,r*(1-v*.69),h*(near?.48-v*.22:1),c,0,near?6:4)
   }
  }
 }
 // Distant overlapping ridges, gradually losing contrast towards the horizon.
 for(let j=0;j<4;j++){
  const dist=125-j*26,k=compact?46:112;
  let prev;
  for(let i=0;i<=k;i++){
   const ang=tau*i/k,dd=dist+rand()*5;
   const h=(C?.21:B?.74:.79)*(j===3?9:30-j*6)*(1+.33*sin(ang*9+j)+.19*sin(ang*20+j)+.3*rand()-.35*cos(ang*4));
   const hi=[dd*sin(ang),h,-dd*cos(ang)],lo=[sin(ang)*(dd-14),-.6,-cos(ang)*(dd-14)];
   if(prev)quad(prev[0],prev[1],lo,hi,(B?[0x618585,0x326466,0x205044,0x134238]:C?[0x9f6285,0x90657d,0x844d78,0x64426a]:[0x607996,0x426879,0x294d5e,0x1a4952])[j]);
   prev=[hi,lo]
  }
 }
 // Meandering river banks and the trees rooted on them.
 function bank(s,z,q){
   const w=(B?7:C?24:12)+sin(.33*z+s)*1.55+(B?2:4)*cos(.17*z+s*3.1);
   return [s*(w+q*24)+sin(.27*z)*2,q*(C?1.8+sin(z*.18):6+2*sin(z*.18))+q*q*(C?0:12+6*sin(z*.32))+q*sin(z)*(C?.3:1.2)-.23,z]
 }
 for(const s of [-1,1]){
  let prev;
  const N=compact?36:72;
  for(let k=0;k<=N;k++){
   let z=-54+k*84/N,strip=[];
   for(let j=0;j<=6;j++){
    let p=bank(s,z,j*j/36);
    if(j>0)p[1]+=rand()*j*(C?.035:.22);
    strip.push(p);
    if(prev&&j>0)quad(prev[j-1],prev[j],p,strip[j-1],j===1?0xdcb77f:B?0x68824a:C?0xb97163:0x467853,.8+rand()*.36)
   }
   prev=strip;
   if(C)continue;
   for(let j=0;j<(compact?2:B?5:11);j++){
    const p=bank(s,z+rand()*1.4,.03+rand()*.86);
    if(B&&((Math.abs(p[2])<2.1&&Math.abs(p[0])<10)||(p[2]>0&&p[2]<23&&Math.abs(p[0])<11)))continue;
    tree(...p,(B?2.5:1.5)+rand()*(B?4.8:3.5),!compact&&j<(B?3:2)&&z>-20&&z<15)
   }
  }
 }
 // Thin islands and sand bars.
 for(let i=0;i<(B?6:12);i++){
   const x=(i%2?-1:1)*(rand()*(C?18:B?2:8)+(B?1:C?4:2)),z=-10-rand()*27;
   mound(x,-.22,z,C?3:5,.6+rand()*(C?.5:2.6),4,C?0x62405e:0x274e44);
   if(!C)for(let k=0;k<8;k++)tree(x+rand()*5-2,0,z+rand()*2,1+rand()*3,false)
 }
 const wood=0x835235,black=0x222633,snow=0xffecd4,verm=0xd64924;
 const lantern=(x,y,z)=>{box(x,y,z,.44,.66,.1,0xffcc62);box(x,y+.34,z+.06,.47,.04,.06,wood)};
 function pier(x,z,len){
  for(let k=0;k<len;k++){
   box(x,.48,z+k*.38,1.4,.12,.35,k%2?0x9e6238:0xb77647);
   if(k%4===0)for(const d of [-1,1])post(x+d*.63,-.2,z+k*.38,.087,1.04,wood)
  }
 }
 function boat(x,z,scale,sail){
  post(x,0,z,.34*scale,.33*scale,0x553039,.5*scale,6);
  function y(v){return v*scale}
  for(const d of [-1,1]){
   const tip=[x+y(d*1.65),y(.58),z];
   for(const j of [-1,1])quad([x,0,z+y(j*.29)],[x,y(.39),z+y(j*.54)],tip,[x+y(d*1.15),.01,z],j===-1?snow:0xeb602a);
   triangle([x,y(.39),z+y(.54)],[x,y(.39),z-y(.54)],tip,0x483438)
  }
  if(sail){
   post(x,.26,z,.033,y(3.95),black);
   triangle([x+.05,y(.61),z],[x+.05,y(4),z],[x+y(1.54),y(.62),z-.25],snow,-1.05);
   triangle([x-.05,y(.72),z],[x-.05,y(3.38),z],[x-y(1.29),y(.72),z-.2],0xffbf69,-1.02)
  }
 }
 if(B){
   // Cable-stayed boardwalk and yellow observation pavilion.
   const deck=x=>.85+x*x*.026;
   for(let i=0;i<52;i++){
    const x=-7.8+i*.3,h=deck(x);
    box(x,h,0,.28,.12,1.25,i%2?0xc28349:0xe7a655);
    for(const d of [-.63,.63]){
      if(i%3===0)post(x,h, d,.052,1.1,0x743923,.052,4);
      for(const dy of [.1,.62,1.13])cable([x,h+dy,d],[x+.31,deck(x+.31)+dy,d],.047,dy===1.13?0xeb6632:0x412628)
    }
   }
   for(const x of [-6.1,6.1])for(const z of [-.78,.78])post(x,-.4,z,.16,5.1,wood);
   const x=3.15,z=-2.8;
   for(const i of [-1,1])for(const j of [-1,1])box(x+i*.93,0,z+j*.93,.19,6.9,.19,wood);
   for(let h of [1.2,3.65,5.35])box(x,h,z,2.65,.17,2.65,0xeca957);
   for(let d of [-1,1]){
    cable([x-d*.91,1.4,z+.95],[x+d*.91,3.75,z+.95],.11,wood);
    box(x+d*1.2,5.64,z,.09,.38,2.48,verm);
    box(x,5.64,z+d*1.2,2.4,.38,.09,verm)
   }
   post(x,6.79,z,2.3,1.3,0xffb11e,.12,8);post(x,8,z,.05,1.15,wood);
   quad([x,9.1,z],[x+1.25,8.95,z+.1],[x+1.14,8.52,z+.1],[x,8.62,z],0xf45219);
   for(const d of [-1,1]){
     mound(d*8.5,-.25,0,3.6,3.36,3.31,0x667438);
     for(let k=0;k<13;k++){
       const X=d*(5+rand()*2.1),Z=rand()*3+2.25;
       mound(X,-.2,Z,1.2,1.12,.9,0x4d6b3a);
       tree(X,.43,Z,.53+rand()*1.26,true)
     }
     for(let k=0;k<7;k++)mound(d*(6+rand()*2.2),-.18,6+rand()*8,1.4,.74,1.3,0x233b2b)
   }
   for(let k=0;k<24;k++){
    let x=-5.2+k*.28,y=3+rand()*.83;
    box(x,0,-13.5,.34,y,1,0x516548);
    if(k>5&&k<20)box(x,0,-12.83,.295,y+.09,.47,k%3===0?0x9cd1ce:0xcfefe0)
   }
   for(let x of [-3.8,-3,4.5,5.4])for(let i=0;i<6;i++)mound(x+rand(),-.12,4+rand()*6,rand()*.57,.33,rand()*.73,0x394c39);
 }else{
   const x=C?1.4:1.25,z=-1.8;
   mound(x,-.5,z,6.2,2,4.6,C?0x5a353a:0x6c7147,14);
   for(let i=0;i<59;i++){
    let a=rand()*tau,s=.5+rand()*.45;
    mound(x+cos(a)*5.5*s,-.18,z+sin(a)*3.62*s,.6+rand(),.48+rand()*.9,1.4,C?0x67443f:0x4e5842)
   }
   if(C){
    // Beacon lens, red masonry bands, gallery rail and service house.
    for(let i=0;i<6;i++)post(x,.85+i*1.02,z,1.19-i*.083,1.025,i===2||i===4?0xd6342c:snow,1.19-(i+1)*.083,16);
    post(x,6.93,z,1.11,.22,black,1.14,16);post(x,7.12,z,.65,1.02,0xffb440,.65,12);
    post(x,8.12,z,.89,.66,0xae2c22,.11,12);post(x,8.76,z,.055,.73,black);
    for(let i=0;i<16;i++){
      const a=i*tau/16,b=(i+1)*tau/16;
      post(x+sin(a),7.13,z+cos(a),.03,.48,black,.025,4);
      cable([x+sin(a),7.61,z+cos(a)],[x+sin(b),7.61,z+cos(b)],.055,black);
      if(i%2===0)post(x+sin(a)*.68,7.12,z+cos(a)*.68,.046,1.04,black)
    }
    for(let k=0;k<3;k++)box(x,2+k*1.72,z+1.14-k*.137,.26,.51,.15,black);
    box(x+2,.56,z,2.23,1.52,1.84,snow);box(x+2,2,z,2.44,.3,2,verm);box(x+2,.75,z+.96,.46,1.1,.1,black);
    boat(-7,-1,.82,true);boat(-11,-8,.78,true);boat(6,3,.48,true);
   }else{
    for(let i=0;i<17;i++)tree(x-4+rand()*8,.65,z-1-rand()*2,2+rand()*4,true);
    for(let d of [-1,1])for(let i=0;i<3;i++)tree(x+d*(2.1+rand()*1.67),.74,z+rand()*2,2.2+rand()*2.7,true);
    box(x,1.15,z,2.67,1.92,3.4,0xa45f39);
    for(let d of [-1,1]){
     const e=x+2.52*d;
     triangle([x,5.8,z+1.74],[e,1.2,z+1.74],[x,1.2,z+1.74],0x8b3824);
     quad([x,5.95,z-2],[x,5.95,z+2],[e,1.1,z+2],[e,1.1,z-2],d>0?0xe5431e:0xff6838);
     cable([x,5.88,z+2],[e,1.1,z+2],.12,snow);
     for(let i=0;i<4;i++)lantern(x+d*(.34+i*.49),1.52,z+1.82);
     for(let i=0;i<2;i++)lantern(x+d*(.34+i*.49),2.46,z+1.82);
     lantern(x+d*.31,3.42,z+1.82)
    }
    box(x+1.11,3.51,z-.82,.4,1.69,.5,black);box(x+1.11,5.19,z-.82,.55,.16,.63,0x573029);
    box(x,1,z+2,4.8,.29,1.54,wood);
    for(let d of [-1,1]){
      box(x+d*1.53,1.72,z+2.71,1.6,.065,.075,0xde9453);
      for(let i=0;i<=5;i++)post(x+d*(.75+i*.313),.07,z+2.71,.039,1.69,0x552d20,.039,4)
    }
    for(let i=0;i<4;i++)box(x,1.04-.14*i,z+2.86+i*.26,1.4,.14,.28,0xaa703d);
    pier(x-.05,z+3.75,10);boat(x+2,z+6,.88,false)
   }
 }
 // Birds above the river.
 for(let i=0;i<10;i++){
  const x=rand()*23-13,y=6+rand()*3,z=-14+rand()*10;
  for(let d of [-1,1])triangle([x,y,z],[x+.58*d,y+.26,z],[x+.14*d,y+.17,z+.13],0x1c3441)
 }
 return new Float32Array(out)
}

// A single interleaved vertex buffer and three draw calls: atmosphere, reflection, terrain.
function atlasRenderer(canvas,palette) {
 const gl=canvas.getContext("webgl",{antialias:true,alpha:false,powerPreference:"low-power"});
 if(!gl)return atlasRaster(canvas,palette);
 const program=gl.createProgram();
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);gl.deleteShader(s)
 }
 const shared='precision highp float;\nuniform vec3 eye,side,up,ahead,haze,sky,river,light;\nuniform float zoom,ratio,time,pass;\nvarying vec3 color,pos;\n';
 shader(gl.VERTEX_SHADER,shared+
 'attribute vec3 point,tint;\n'+
 'void main(){ color=tint;pos=point;\n'+
 ' if(pass< -1.5){gl_Position=vec4(point.xy,0.,1.);return;}\n'+
 ' if(tint.r<0.){ pos.x+=2.4*sin(time*.34+point.z*.31); pos.y+=.32*sin(time*.82+point.z*.7)+.25*sin(time*4.7+point.z*3.)*cos(point.y*5.);color=abs(tint); }\n'+
 ' vec3 d=vec3(pos.x,pos.y*pass,pos.z)-eye;float z=dot(d,ahead);\n'+
 ' gl_Position=vec4(dot(d,side)*zoom/ratio,dot(d,up)*zoom,z-.34,z);\n'+
 '\n'+
 ' if(pass<.5)gl_Position.x+=.018*sin(time+point.z*13.)*min(2.,abs(point.y));\n'+
 '}');
 shader(gl.FRAGMENT_SHADER,shared+
 'void main(){\n'+
 ' vec3 ray=normalize(ahead+side*pos.x*(ratio/zoom)+up*pos.y/zoom);\n'+
 ' vec3 sunDir=normalize(vec3(-.49,.24,-1.));\n'+
 ' vec3 ink;\n'+
 ' if(pass< -1.5 && ray.y>0.){ float disk=distance(ray,sunDir); float glow=exp(-4.*disk);\n'+
 '   ink=mix(haze,sky,smoothstep(0.,.52,ray.y))+glow*vec3(.38,.28,.12);\n'+
 '   ink=mix(ink,vec3(1.,.99,.81),1.-smoothstep(.065,.069,disk));\n'+
 ' }else if(pass>.5){\n'+
 '   if(pos.y<0.)discard;\n'+
 '   float fog=1.-exp(-max(0.,distance(pos,eye)-18.)*.0165);\n'+
 '   ink=mix(abs(color),haze,fog);\n'+
 '   if(color.g<0.)ink+=.17*smoothstep(.55,.87,sin(pos.y*7.+pos.x*3.+time*9.));\n'+
 '   if(color.b<0.)ink+=.05+vec3(.5,.47,.32)*pow(.5+.5*cos(time*1.64+pos.x*2.),6.);\n'+
 ' }else{\n'+
 '   if(pass> -1.5 && pos.y<0.)discard;\n'+
 '   vec3 d=pass< -1.5?ray:normalize(vec3(pos.x,-pos.y,pos.z)-eye);\n'+
 '   vec3 w=eye-d*(eye.y/min(-.001,d.y));\n'+
 '   float line=sin(w.x*3.13+w.z*19.3+time)*sin(w.z*6.1+time*.65+sin(w.x*1.5));\n'+
 '   float ripple=sin(13.*w.z+time+3.*sin(w.x*.72+time*.4)+3.*line);\n'+
 '   float glow=pow(max(0.,dot(normalize(d.xz),normalize(sunDir.xz))),34.);\n'+
 '   vec3 mirror=pass< -1.5?mix(haze,sky,clamp(-d.y*2.,0.,1.)):mix(abs(color),haze,smoothstep(12.,115.,distance(pos,eye)));\n'+
 '   ink=mix(river,mirror,clamp(.75+d.y*.87+.07*ripple,.18,.79));\n'+
 '   ink+=light*((.025+.47*glow)*smoothstep(.45,.88,line)+.09*glow+.11*smoothstep(.79,.997,ripple)*smoothstep(.2,.78,line));\n'+
 '   ink=mix(ink,haze,.65*smoothstep(52.,145.,distance(w,eye)));\n'+
 ' }\n'+
 ' float grain=fract(sin(dot(mod(gl_FragCoord.xy,173.),vec2(12.91,7.21)))*3276.);\n'+
 ' gl_FragColor=vec4(ink+.026*(grain-.5),1.);\n'+
 '}');
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const at={},buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 for(const [key,off] of [["point",0],["tint",12]]){
  let id=gl.getAttribLocation(program,key);
  gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,off)
 }
 let count=0;
 return {
  load(n){
   const data=buildValley(n,false),raw=new Float32Array(data.length+18);
   raw.set([-1,-1,0,0,0,0,3,-1,0,0,0,0,-1,3,0,0,0,0]);raw.set(data,18);
   gl.bufferData(gl.ARRAY_BUFFER,raw,gl.STATIC_DRAW);count=data.length/6
  },
  paint(params){
   gl.viewport(0,0,canvas.width,canvas.height);
   function set(key,x){
    const p=at[key]??(at[key]=gl.getUniformLocation(program,key));
    if(Array.isArray(x))gl.uniform3fv(p,x);else gl.uniform1f(p,x)
   }
   for(let k in params)set(k,params[k]);
   gl.disable(gl.DEPTH_TEST);set("pass",-2);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.DEPTH_TEST);
   for(let pass of [-1,1]){
    gl.clear(gl.DEPTH_BUFFER_BIT);set("pass",pass);gl.drawArrays(gl.TRIANGLES,3,count)
   }
  },
  release(){gl.deleteBuffer(buf);gl.deleteProgram(program);gl.getExtension("WEBGL_lose_context")?.loseContext()}
 }
}
// Software projection of the same meshes for devices with disabled WebGL.
function atlasRaster(canvas){
 const ctx=canvas.getContext("2d",{willReadFrequently:true});
 let verts;
 const css=v=>"rgb("+v.map(t=>Math.round(t*255)).join(",")+")";
 return {
  basic:true,
  load(i){verts=buildValley(i,true)},
  paint({eye,side,up,ahead,zoom,river,haze,sky}){
   const W=canvas.width,H=canvas.height,f=H*zoom*.5,mid=H*.5+f*ahead[1]/up[1];
   const horizon=Math.max(0,mid/H);
   const g=ctx.createLinearGradient(0,0,0,H);
   g.addColorStop(0,css(sky));g.addColorStop(Math.max(.01,horizon),css(haze));
   g.addColorStop(horizon+.017,css(river.map((x,i)=>x*.45+haze[i]*.55)));g.addColorStop(1,css(river));
   ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
   const sx=side[0]*(-.49)-side[2],sy=up[0]*(-.49)+up[1]*.24-up[2],sz=ahead[0]*(-.49)+ahead[1]*.24-ahead[2];
   if(sz>0){
    ctx.fillStyle="#fffcbe";ctx.beginPath();ctx.arc(W*.5+f*sx/sz,H*.5-f*sy/sz,f*.06,0,Math.PI*2);ctx.fill()
   }
   // Depth test in reciprocal camera space keeps details like windows and railings visible.
   const pixels=ctx.getImageData(0,0,W,H),data=pixels.data,depth=new Float32Array(W*H),p=new Float32Array(12);
   for(let i=0;i<verts.length;i+=18){
    let k=0;
    for(let j=i;j<i+18;j+=6){
     let x=verts[j]-eye[0],y=verts[j+1]-eye[1],z=verts[j+2]-eye[2];
     const d=x*ahead[0]+y*ahead[1]+z*ahead[2];if(d<=.15)break;
     p[k++]=W*.5+f*(x*side[0]+z*side[2])/d;p[k++]=H*.5-f*(x*up[0]+y*up[1]+z*up[2])/d;p[k++]=1/d;p[k++]=verts[j+1]/d
    }
    if(k!==12)continue;
    const ax=p[4]-p[0],ay=p[5]-p[1],bx=p[8]-p[0],by=p[9]-p[1];
    const x0=Math.max(0,Math.ceil(Math.min(p[0],p[4],p[8]))),x1=Math.min(W-1,Math.max(p[0],p[4],p[8]));
    const y0=Math.max(0,Math.ceil(Math.min(p[1],p[5],p[9]))),y1=Math.min(H-1,Math.max(p[1],p[5],p[9]));
    const area=ax*by-ay*bx;if(x0>x1||y0>y1||Math.abs(area)<.03)continue;
    const fog=Math.exp(-Math.max(0,3/(p[2]+p[6]+p[10])-17)*.016),rgb=haze.map((x,j)=>255*(x*(1-fog)+verts[i+3+j]*fog));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const s=((x-p[0])*by-(y-p[1])*bx)/area;if(s<0||s>1)continue;
      const t=((y-p[1])*ax-(x-p[0])*ay)/area,u=1-s-t;if(t<0||u<0||p[3]*u+p[7]*s+p[11]*t<0)continue;
      const z=p[2]*u+p[6]*s+p[10]*t,o=y*W+x;
      if(z<=depth[o])continue;
      depth[o]=z;data[o*4]=rgb[0];data[o*4+1]=rgb[1];data[o*4+2]=rgb[2]
    }
   }
   ctx.putImageData(pixels,0,0)
  },
  release(){verts=null}
 }
}



// Camera pivot, orbit and controls live only while a station is open.
function enterValley(host,n,quiet){
 let canvas=document.createElement("canvas"),view,dead=false,seen=true,raf=0,last=-1e4,t=0,playing=!quiet;
 const labels=["Hồ thượng · nhà gỗ và bến thuyền","Rừng đệm · cầu treo và tháp canh","Cửa sông · hải đăng và thuyền buồm"];
 const tones=[[0xfde2b1,0x77b7cd,0x116678,0xfff4a7],[0xfff8bf,0x81ccbd,0x175e57,0xc0ffce],[0xffbd87,0xc56d90,0x603d67,0xffbd69]][n];
 const [haze,sky,river,light]=tones.map(c=>[(c>>>16)/255,(c>>8&255)/255,(c&255)/255]);
 try{view=atlasRenderer(canvas)}catch{canvas=document.createElement("canvas");view=atlasRaster(canvas)}
 host.replaceChildren(canvas);canvas.tabIndex=0;
 canvas.setAttribute("aria-label",labels[n]+". Kéo hoặc dùng phím mũi tên để xoay, bấm Esc về bản đồ.");
 canvas.setAttribute("role","img");
 view.load(n);
 let angle=0,tilt=0,scale=1,drag=null,dirty=true,ratio=1;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const paint=()=>{
  const u=Math.min(1,t/1550),p=quiet||view.basic?0:1-u*u*(3-2*u);
  const elevation=[.19,.135,.135][n]+tilt,orientation=angle+[.37,-.22,.31][n];
  const az=orientation-p*.48,el=elevation+(1.39-elevation)*p;
  const cs=Math.cos(az),sn=Math.sin(az),C=Math.cos(el),S=Math.sin(el);
  const ahead=[-sn*C,-S,-cs*C],side=[cs,0,-sn],up=[-sn*S,C,-cs*S];
  const portrait=ratio<1.2;
  const center=[n===1?1.05:n===2?.1:.42,[2.67,2.95,4.08][n]-(portrait?1.48:0),-.9];
  const dist=([15.5,15,19][n]*(portrait?1.23:1))/scale+29*p;
  const eye=center.map((v,j)=>v-ahead[j]*dist);
  const zoom=Math.min(2.36,2.7/Math.min(1.46,ratio),ratio*3.4);
  view.paint({haze,sky,river,light,eye,ahead,up,side,zoom,ratio,time:t*.0011});
  dirty=false
 };
 function tick(now){
  raf=0;if(!seen||dead||document.hidden)return;
  if(dirty||now-last>=(t<1600?18:48)){
   if(playing&&!view.basic)t+=last<0?0:Math.min(125,now-last);
   last=now;paint()
  }
  if(playing&&!view.basic)schedule()
 }
 function schedule(){if(!raf&&seen&&!dead)raf=requestAnimationFrame(tick)}
 function update(){dirty=true;schedule()}
 function size(){
   const w=host.clientWidth,h=host.clientHeight;if(!w||!h||dead)return;
   const k=Math.min(1.6,Math.max(1,devicePixelRatio||1),Math.sqrt((view.basic?520000:1300000)/(w*h)));
   const W=Math.max(1,Math.round(w*k)),H=Math.max(1,Math.round(h*k));
   if(canvas.width===W&&canvas.height===H&&ratio===w/h)return;
   canvas.width=W;canvas.height=H;ratio=w/h;
   if(seen){paint();dirty=false}schedule()
 }
 const ro=new ResizeObserver(size),io=new IntersectionObserver(([e])=>{if(!seen&&e.isIntersecting)update();seen=e.isIntersecting;if(seen)schedule()});
 const resume=()=>{if(!document.hidden)update()};
 document.addEventListener("visibilitychange",resume);
 ro.observe(host);io.observe(host);size();
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  drag=[e.pointerId,e.clientX,e.clientY,angle,tilt];
  canvas.setPointerCapture(e.pointerId)
 };
 function orbit(x,y){angle=n===1?clamp(x,-.39,.76):n===0?clamp(x,-1.25,.6):x;tilt=clamp(y,-.09,.72);update()}
 canvas.onpointermove=e=>{if(drag&&drag[0]===e.pointerId)orbit(drag[3]-(e.clientX-drag[1])*.008,drag[4]+(e.clientY-drag[2])*.005)};
 canvas.onlostpointercapture=()=>drag=null;
 return {
  canvas,canPause:!quiet&&!view.basic,
  toggle(){playing=!playing;if(!playing)t=Math.max(1550,t);update();return playing},
  key(k){
   switch(k){
    case "in":scale=clamp(scale*1.18,.7,1.55);break;
    case "out":scale=clamp(scale/1.18,.7,1.55);break;
    case "home":angle=tilt=0;scale=1;break;
    case "ArrowLeft":orbit(angle+.18,tilt);break;
    case "ArrowRight":orbit(angle-.18,tilt);break;
    case "ArrowUp":orbit(angle,tilt+.12);break;
    case "ArrowDown":orbit(angle,tilt-.12);break;
   }
   update()
  },
  dispose(){
   dead=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",resume);view.release();canvas.remove()
  }
 }
}
