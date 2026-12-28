import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export function sculpt(kind,tint){
 const g=new T.Group(),pi=Math.PI;
 function material(c,m=.04,r=.38){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m})}
 function add(geo,c,x=0,y=0,z=0){let obj=new T.Mesh(geo,c.isMaterial?c:material(c));obj.position.set(x,y,z);g.add(obj);return obj}
 const box=(w,h,d,r,c,...pos)=>add(new RoundedBoxGeometry(w,h,d,3,r),c,...pos);
 const cylinder=(r,h,c,...pos)=>add(new T.CylinderGeometry(r,r,h,80),c,...pos);
 function ink(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'));const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t}
 const gold=material(0xe5b763,.76,.23),chrome=material(0xb7c7db,.88,.18),black=material(0x151624,.36,.26);
 function ring(rad,width,mat,x,y,z){return add(new T.TorusGeometry(rad,width,18,96),mat,x,y,z)}
 const ball=(rad,c,...pos)=>add(new T.SphereGeometry(rad,36,24),c,...pos);
 if(kind==="nau"){
   const tex=ink(1024,1536,c=>{
     c.fillStyle='#a03112';c.fillRect(0,0,1024,1536);
     c.fillStyle='#ffecc4';c.fillRect(100,265,824,1010);
     c.fillStyle='#3f190e';c.textAlign='center';c.font='bold 42px Arial';c.fillText('C Ầ U   Đ Ấ T    /    1 5 5 0  M',512,375);
     c.font='bold 220px Georgia';c.fillText('Nâu',512,620);
     c.fillStyle='#e45522';c.beginPath();c.arc(512,872,165,0,pi*2);c.fill();
     c.strokeStyle='#552312';c.lineWidth=10;for(let j=0;j<10;j++){c.beginPath();c.moveTo(163,875+j*20);c.bezierCurveTo(460,598+j*29,520,1055+j*8,860,827+j*22);c.stroke()}
     c.fillStyle='#482617';c.font='bold 41px Arial';c.fillText('ARABICA      •      250 g',512,1190);
     for(let i=0;i<95000;i++){c.fillStyle=i%2?'#fff2':'#0002';c.fillRect((i*9973%10007)/10007*1024,(i*i*113%7993)/7993*1536,1.6,1.6)}
     for(let j=0;j<13;j++){c.fillStyle='#601502';c.fillRect(0,14+j*5,1024,2)}
   });
   for(let sign of [-1,1]){
    const geom=new T.PlaneGeometry(2,3,100,96),a=geom.attributes.position;
    for(let j=0;j<a.count;j++){
     const u=a.getX(j),v=a.getY(j)/3+.5,s=Math.min(1,(1-v)*5),w=Math.pow(1-u**8,.32);
     a.setXYZ(j,u*(1-.085*v+.02*Math.sin(7*v+2*u)),3*v-1.5+.02*u*u,sign*(.015+w*s*(.43-.15*v+.035*Math.sin(14*u+v*8)*v+.04*Math.sin(22*v+7*u)*u**4)+.006*Math.cos(v*470)*(v>.95)));
    }
    geom.computeVertexNormals();const mat=material(sign>0?0xffffff:0x8b260d,.12,.51);mat.side=T.DoubleSide;if(sign===1)mat.map=tex;add(geom,mat)
   }
   box(1.96,.09,.76,.04,0x812710,0,-1.47,0);
   for(let j=0;j<13;j++){let u=j*2.4,x=Math.cos(u)*(1.14+.33*Math.sin(j)),z=.67+Math.sin(u)*.44;let bean=ball(.106,0x492213,x,-1.44,z);bean.scale.set(1.38,.71,.85);bean.rotation.y=u;box(.22,.014,.019,.006,0x24120b,x,-1.369,z).rotation.y=u}
 }else if(kind==="phone"){
    const frame=material(0x8793a8,.76,.24);box(1.46,3,.17,.087,frame);g.change=n=>frame.color.setHex([0x8793a8,0xc28963,0x292d32][n]);
    box(1.43,2.97,.09,.05,black,0,0,.065);
    const mat=material(0xffffff,.08,.17);mat.map=ink(512,1050,c=>{c.fillStyle='#0c102a';c.fillRect(0,0,512,1050);for(let j=0;j<250;j++){c.strokeStyle='hsl('+(184+j*.32)+' 90% '+(42+27*Math.cos(j/29))+'%)';c.lineWidth=3;c.beginPath();c.moveTo(0,60+j*4);c.bezierCurveTo(600,350+j*4,-100,670-j*2,520,500+j*2);c.stroke()}});
    add(new T.PlaneGeometry(1.34,2.84),mat,0,0,.114);box(.41,.105,.02,.01,0x060610,0,1.28,.125);
    box(.78,.92,.085,.04,frame,.235,.91,-.113);
    for(const [x,y] of [[.398,1.115],[.398,.715],[.061,.915]])for(const [r,z,c] of [[.184,-.181,chrome],[.162,-.196,black],[.094,-.213,0x192243],[.055,-.222,0x080913]])cylinder(r,.03,c,x,y,z).rotation.x=pi/2;
    box(.038,.42,.08,.013,chrome,.733,.54,0)
 }else if(kind==='grid'||kind==='tram'){
    box(3,.13,2.7,.02,0x9a9687,0,-1,0);
    for(let j=0;j<3;j++){
     let y=-.86+.71*j,x=j%2?.19:-.13;
     box(2.52,.108,2.3,.016,0xf1ecde,x,y,0);
     box(2,.64,1.94,.015,j%2?0x40534f:0x293838,x,y+.35,0);
     for(let t=0;t<12;t++)box(.046,.67,.073,.004,0xb48957,x-.96+t*.127,y+.35,.99)
     box(.64,.65,2.05,.012,0xe5dfcd,x+.72,y+.36,0)
    }box(2.9,.13,2.4,.015,0xf1ecde,0,1.26,0)
 }else if(kind==='lo'){
    let pts=[[.01,-1.15],[.48,-1.15],[.66,-1.11],[.89,-.86],[1.03,-.3],[.98,.18],[.8,.54],[.49,.91],[.48,1.21],[.56,1.31],[.52,1.36],[.42,1.32],[.4,.89],[.85,.25],[.9,-.67],[0,-1]].map(v=>new T.Vector2(...v));
    add(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(95),100),material(0x657346,.07,.23));
    ring(.54,.02,gold,0,1.32,0).rotation.x=pi/2;ring(.47,.09,0xae512d,.94,.32,0).scale.y=1.28;
 }else if(kind==='air'){
    cylinder(1.48,.085,black).rotation.x=pi/2;
    for(let j=0;j<45;j++)ring(.52+j*.021,.004,material(0x342e3d,.54,.24),0,0,.045);
    cylinder(.51,.11,0xff713c).rotation.x=pi/2;ring(.36,.038,0xfff3c1,0,0,.06);cylinder(.06,.14,black).rotation.x=pi/2
 }else if(kind==='may'){
   for(let j of [-1,1]){let a=ring(.96,.113,gold,j*.43,0,0);a.rotation.x=.53*j;a.rotation.y=.46*j}
   add(new T.OctahedronGeometry(.32),chrome,.5,.89,.53)
 }else if(kind==='mai'){
   for(let j=0;j<12;j++){let u=j*pi/6;let petal=ball(.38,0xee4e23,1.05*Math.cos(u),1.05*Math.sin(u));petal.scale.x=1.34;petal.rotation.z=u}
   ball(.95,0xffbf32).scale.z=.63;
   for(let s of [-1,1])ball(.082,black,.24*s,.14,.578).scale.y=2;
   add(new T.TorusGeometry(.4,.035,12,45,pi*.79),black,0,.038,.556).rotation.z=pi*1.105
 }else if(kind==='type'||kind==='bao'){
   for(let j=0;j<4;j++){
    const a=new T.Group(),c=[0x18437c,0xf1743d,0xebb441,0x40315b][j];
    for(const v of [box(2.24,.32,1.65,.035,0xffecc9),box(2.32,.063,1.72,.019,c,0,.17),box(2.32,.063,1.72,.019,c,0,-.17),box(.085,.39,1.72,.03,c,-1.12,0)])a.add(v);
    a.position.y=j*.438;a.rotation.y=Math.sin(j*4)*.32;g.add(a)
   }
 }else if(kind==="moc"){
   for(let j=0;j<9;j++){let u=j*pi/4.5,a=ball(.45,material(0x81a481,.16,.29),Math.cos(u)*.86,.08,Math.sin(u)*.86);a.scale.set(1.35,.42,.72);a.rotation.y=-u}
   ball(.69,0xffd686,0,.44,0)
 }else if(kind==="earth"){
   const geo=new T.PlaneGeometry(3,2.6,86,80),a=geo.attributes.position,colors=[];
   for(let j=0;j<a.count;j++){let x=a.getX(j),y=a.getY(j),h=.46*Math.sin(3*x+2*y)+.32*Math.cos(5*y-x)+.19*Math.sin(x*10+y*4)+.06*Math.cos(y*30+x*11);a.setZ(j,Math.max(-.19,h*.56));colors.push(...new T.Color(h<-.32?0x398aab:h<-.23?0xe3cfa3:h<.18?0x60865b:h<.58?0x305449:0xbbb8ab).toArray())}
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();add(geo,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}));box(3,2.6,.22,.01,0x254437,0,0,-.322);
   const skirt=[];for(const indices of [Array.from({length:87},(_,n)=>n),Array.from({length:87},(_,n)=>87*80+n),Array.from({length:81},(_,n)=>87*n),Array.from({length:81},(_,n)=>87*n+86)]){
    for(let j=1;j<indices.length;j++){
     let p=indices[j-1],q=indices[j],u=[a.getX(p),a.getY(p),a.getZ(p)],v=[a.getX(q),a.getY(q),a.getZ(q)],m=[u[0],u[1],-.235],n=[v[0],v[1],-.235];
     skirt.push(...u,...v,...n,...n,...m,...u)
    }
   }
   const side=new T.BufferGeometry();side.setAttribute("position",new T.Float32BufferAttribute(skirt,3));side.computeVertexNormals();add(side,new T.MeshStandardMaterial({color:0x39584a,side:T.DoubleSide}))
 }else add(new T.TorusKnotGeometry(1,.26,216,32,2,3),material(kind==="loop"?0xd7fc56:0x8b90ff,.74,.18));
 return g
}
