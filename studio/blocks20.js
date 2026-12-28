// Fine engraved lines between the two edges of each wing of the VietBlock mark.
// All three strokes use the same 100 × 100 design space as the nav logo.
function wire19(steps=14){
 const line=(a,b,t)=>a.map((v,i)=>+(v+(b[i]-v)*t).toFixed(2)).join(" ");
 let d="";
 for(let i=0;i<=steps;i++){
  const t=i/steps;
  d+="M1 16Q"+line([11,36,27,67],[19,15,27,24],t)+"Q"+line([32,77,38,78],[40,39,53,55],t);
  d+="M22 85C"+line([34,81,42,69,50,56],[29,90,51,97,61,76],t)+"L"+line([68,26],[83,32],t)+"Q"+line([71,21,79,21],[87,29,92,25],t)+"L99 21";
 }
 for(let i=0;i<=steps*.64;i++){
  const t=i/Math.floor(steps*.64);
  d+="M24 7Q"+line([38,28,54,48],[39,6,47,16],t)+"L"+line([54,48],[63,36],t)
 }
 return '<path fill="none" stroke="currentColor" stroke-width="'+(steps>10 ? .38 : .8)+'" stroke-linejoin="round" d="'+d+'"/>'
}

// Centres, side lengths, resting clearance, yaw, camera elevation, roll, ink.
const solids20=[
 [  9,57,151,39,29,-15,0,"tile"],
 [ 85,85,77, 28,23,-11,0,"vent"],
 [178,72,21, 36,26, -6,1,"tile"],
 [256,54, 0, 33,24,  0,1,"line"],
 [339,68, 8, 30,26,  2,2,"tile"],
 [442,99,29, 30,22,  5,2,"vent"],
 [178,25,172,29,28, 13,1,"plain"],
 [295,31,110,37,23,-12,2,"plain"],
 [367,46,154,39,26, -4,2,"line"],
 [601,174,0, 27,20,  0,3,"logo"]
];
const plane20=302;
const ink20=[
 ["#ffa15b","#ff5b28","#ff5d27","#ed2909","#de2508","#970d02"],
 ["#ffb857","#ff8a31","#ff8036","#f53906","#f03a0e","#ac1500"],
 ["#ffda81","#ffa53e","#ff9d39","#fc5511","#f44c0a","#bf1901"],
 ["#ffefa4","#ffbc51","#ffca55","#ff8423","#ff7123","#d73202"]
];
const f20=n=>+n.toFixed(3);

// Project the three visible planes of a rotating solid. The shadow and floor
// contact follow the lowest projected vertex, including during the roll.
function project20(edge,yaw,tilt,roll){
 const rad=Math.PI/180, c=Math.cos(yaw*rad),s=Math.sin(yaw*rad),u=Math.cos(tilt*rad),v=Math.sin(tilt*rad);
 const a=Math.cos(roll*rad),b=Math.sin(roll*rad);
 function axis(x,y){return [(a*x-b*y)*edge/100,(b*x+a*y)*edge/100]}
 const X=axis(c,-s*v),Y=axis(0,u),Z=axis(s,c*v);
 function matrix(x,y,z){
  return "matrix("+[...x,...y,z[0]*50,z[1]*50].map(n=>+n.toFixed(5)).join(" ")+")"
 }
 return {
  bottom:50*(Math.abs(X[1])+Math.abs(Y[1])+Math.abs(Z[1])),
  faces:[matrix(Z,Y,[-X[0],-X[1]]),matrix(X,Z,[-Y[0],-Y[1]]),matrix(X,Y,Z)]
 }
}
function gradients20(){
 const gradient=(id,from,to,x,y)=>`<linearGradient id="${id}" x1="${1-x}" y1="${1-y}" x2="${x}" y2="${y}"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
 return ink20.map(([t1,t2,f1,f2,s1,s2],i)=>gradient("top20"+i,t1,t2,.78,1)+gradient("face20"+i,f1,f2,.76,1)+gradient("flank20"+i,s1,s2,0,.95)).join("")
}
function etching20(){
 const slit=Array.from({length:6},(_,i)=>`<rect x="${-34+i*12}" y="-29" width="5.4" height="58" rx="2.7"/>`).join("");
 const pins=Array.from({length:16},(_,i)=>`<circle cx="${-24+i%4*16}" cy="${-24+Math.floor(i/4)*16}" r="4"/>`).join("");
 return `<defs>
 ${gradients20()}
 <radialGradient id="pool20"><stop stop-color="#230500" stop-opacity=".78"/><stop offset="1" stop-color="#230500" stop-opacity="0"/></radialGradient>

 <linearGradient id="edge20" x2=".23" y2="1"><stop stop-color="#fffada" stop-opacity=".97"/><stop offset=".34" stop-color="#ffeb9b" stop-opacity=".36"/><stop offset="1" stop-color="#a92504" stop-opacity=".21"/></linearGradient>
 <linearGradient id="gloss20" x2="1" y2=".62"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".44" stop-color="#fff" stop-opacity="0"/><stop offset=".96" stop-color="#ffd67e" stop-opacity=".19"/></linearGradient>
 <g id="dots20">${pins}</g><g id="slots20">${slit}</g>
 <g id="stud20"><use href="#dots20" y="1.3" fill="#ffefb9" opacity=".58"/><use href="#dots20" fill="#711900" opacity=".68"/></g>
 <g id="vent20"><use href="#slots20" y="1.2" fill="#ffb853" opacity=".75"/><use href="#slots20" fill="#781400" opacity=".8"/></g>
 <g id="logo20" transform="translate(-35 -34) scale(.7)" color="#922c00">${wire19(12)}</g>
 <g id="line20" fill="#7e1900"><path d="M-28 -23H-11L-24 23H-41ZM-4 -23H13L0 23H-17ZM20 -23H37L24 23H7Z"/></g>
 <g id="tile20" stroke-width="1.35"><path stroke="#ffd474" d="M-48 1H48M1 -48V48"/><path stroke="#7d1900" d="M-48 -1H48M-1 -48V48"/></g>
 </defs>`
}
function blockFace20(i,face,transform){
 const [,,,,,,color,kind]=solids20[i],logo=kind==="logo";
 const fill=["flank20","top20","face20"][face]+color;
 let art="";
 if(logo&&face===2)art=`<rect x="-41" y="-41" width="82" height="82" rx="5" stroke="#9a3606" stroke-opacity=".37" stroke-width=".68"/><use href="#logo20"/><path fill="#8e2803" d="M-34 34h12v1.4h-12zm59 0h9v1.4h-9z"/><text y="36" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="5" letter-spacing=".9" fill="#792305">VIETBLOCK</text>`;
 else if(logo&&face===0)art=`<use href="#vent20" transform="translate(0 20) scale(.76 .55)"/><path d="M-28 -26H-14M-9 -26H-3" stroke="#ffb668" stroke-width="3.5" stroke-linecap="round"/>`;
 else if(logo)art=`<g transform="translate(-27 -29) scale(.38 .28)"><use href="#line20" opacity=".68"/></g><path d="M-36 31H36M-36 35H36" stroke="#ce4f06" opacity=".47" stroke-width=".9"/>`;
 else if(kind==="tile")art='<use href="#tile20" opacity=".45"/>';
 else if(kind==="line"&&face===2)art='<use href="#line20" opacity=".76"/>';
 else if(kind==="vent"&&face!==1)art='<use href="#'+(face===2?'stud20':'vent20')+'"/>';
 return `<g transform="${transform}"><rect width="100" height="100" x="-50" y="-50" rx="4" fill="url(#${fill})"/>
 <rect width="98.4" height="98.4" x="-49.2" y="-49.2" rx="3.7" stroke="url(#edge20)" stroke-width="1.4"/>
 <path d="M-45 -47H45Q47 -47 47 -43V-25L-47 16V-44Q-47 -47 -45 -47" fill="url(#gloss20)" opacity=".36"/>${art}</g>`
}
function foldArt13(){
 let shadows="",blocks="";
 solids20.forEach(([x,w,lift,yaw,tilt,roll],i)=>{
  const geom=project20(w,yaw,tilt,roll),cy=plane20-lift-geom.bottom;
  shadows+=`<ellipse cx="${x}" cy="${plane20}" rx="${w*.96}" ry="${w*.1}" opacity="${f20(Math.exp(-lift/55))}"/>`;
  blocks+=`<g transform="translate(${x} ${f20(cy)})">
    <circle r="${w*.45}" fill="${ink20[solids20[i][6]][2]}"/>
    ${geom.faces.map((m,j)=>blockFace20(i,j,m)).join("")}</g>`
 });
 return `<div class="fold13" role="button" tabindex="0" aria-label="Phát lại chuyển động khối"><svg aria-hidden="true" viewBox="-55 -20 808 364" fill="none">${etching20()}
 <g class="floor20" fill="url(#pool20)">${shadows}</g><g class="ribbon13">${blocks}</g></svg></div>`
}
