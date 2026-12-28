// Lightweight, self-contained interactions. No per-frame rendering loops.
function picture23(key){
 if(key==="sun23")return `<div class="sky23" aria-hidden="true">
  <svg viewBox="0 0 364 162" preserveAspectRatio="none"><g class="stars23">${Array.from({length:33},(_,i)=>`<circle fill="#fff4d6" cx="${(i*97+17)%360}" cy="${(43*i*i+9)%85}" r="${i%3*.4+.45}"/>`).join("")}</g>
  <circle class="sun23" cx="217" cy="46" r="21" fill="#fff3b0"/>
  <path fill="#a57974" d="M0 58L32 65 93 27 115 54 127 48 187 87 247 52 263 55 294 28 364 59V139H0Z"/>
  <path fill="#ffd4ac" d="M62 47L93 27 108 46 91 37 81 46 84 39ZM269 51L294 28 314 37 295 36 283 47 283 39Z"/>
  <path fill="#6e555e" d="M0 46L64 74 98 61 184 103 222 77 275 85 364 40V140H0Z"/>
  <path fill="#493a55" d="M0 75L41 85 72 77 163 114 254 109 364 74V138H0Z"/>
  <path fill="#d39374" d="M0 115H364V162H0Z"/>
  <g fill="#ffdd9c" class="glow23">${Array.from({length:12},(_,i)=>`<rect x="${211-i*1.2+Math.cos(i*5)*6}" y="${117+i*3.7}" width="${15+i*2}" height="1.4"/>`).join("")}</g>
  <path fill="#1e2736" d="M0 89L146 128H0ZM364 95L243 135H364Z"/>
  <path fill="#172638" d="M0 130L110 162H0ZM364 119L228 162H364Z"/>
  ${Array.from({length:33},(_,i)=>`<path fill="#172638" transform="translate(${i%2?364-i*2.9:i*3} ${133+i*.86}) scale(${1.1-i*.025+Math.sin(i)*.2})" d="M0 -58L-7 -34H-3L-11 -17H-7L-15 0H15L7 -17H11L3 -34H7Z"/>`).join("")}
  </svg></div>`;
 if(key==="compare23"){
  const house=`<svg viewBox="0 0 350 145" preserveAspectRatio="none">
   <path fill="#d9c2a4" d="M0 0H350V145H0Z"/>
   <circle cx="266" cy="34" r="23" fill="#f8e4af"/>
   <path fill="#838772" d="M0 51L80 26 150 76 248 80 350 34V145H0Z"/>
   <path fill="#5c644a" d="M0 94L116 80 245 99 350 72V145H0Z"/>
   <path fill="#342d28" d="M48 70H301V118H48Z"/>
   <path fill="#c66941" d="M61 69H143V118H61ZM229 66H291V118H229Z"/>
   <path fill="#f5e9d0" d="M78 64L122 20H238L271 65Z"/>
   <path fill="#a24220" d="M46 71L120 18H243L305 71H285L239 31H123L74 71Z"/>
   <path fill="#493426" d="M126 46H235V118H126Z"/>
   ${Array.from({length:7},(_,i)=>`<path fill="${i%3?"#ffc06a":"#ffe09e"}" d="M${130+i*15} 54h11v59h-11Z"/>`).join("")}
   <path fill="#ede1cd" d="M38 116H304V121H38ZM139 121H216L245 145H96Z"/>
   <g stroke="#532f23" stroke-width="2">${Array.from({length:12},(_,i)=>`<path d="M${i<6?68+i*10:238+(i-6)*9} 72v44"/>`).join("")}</g>
   </svg>`;
  return `<div class="scene23" aria-hidden="true">${house}<div class="blue23">${house}</div><div class="divider23">↔</div></div>`
 }
}
const market23=[[36,54],[54,46],[46,68],[68,62],[62,80],[80,65],[65,57],[57,68],[68,82],[82,70],[70,85],[85,94]];
const pixel23=["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"].join("");
function waveMark23(mode){
 let paths="";
 for(let i=0;i<21;i++){
  const y=2+i*2.7,h=mode===1?57-y:y;
  const d=mode===2?`M0 ${y} q47 -26 91 0t91 0t91 0t91 0`:
   `M0 ${h} C90 ${74-y} 102 ${y-8} 172 ${30+(i-10)*.75} S268 ${h-12} 350 ${55-y}`;
  paths+=`<path d="${d}"/>`
 }
 return `<svg viewBox="0 0 350 60" fill="none" stroke="currentColor" stroke-width="1.25" preserveAspectRatio="none">${paths}</svg>`
}
function block23(x,addr){
 const l=x.text.split("\n"),t=i=>esc(l[i]||"—"),key=x.widget22;
 const btn=(i,content,pressed,attr="")=>`<button type="button" data-b23="${i}" ${pressed==null?"":`aria-pressed="${pressed}"`} ${attr}>${content}</button>`;
 const rail=(items,n=0)=>'<div class="rail22">'+items.map((v,i)=>btn(i,t(v),i===n)).join("")+'</div>';
 const row=s=>'<div class="line22">'+s+'</div>',bar=(a,b)=>row(`<b>${t(a)}</b>${b}`);
 const wrap=(k,html)=>`<div class="unit22 v23" data-unit22="${key}"><div class="canvas22 ${k}" style="font-size:min(${1600/x.uw22}cqw,${1600/x.uh22}cqh);width:${x.uw22/16}em;height:${x.uh22/16}em">${html}</div></div>`;
 const arrows=btn("back","←")+btn("next","→");
 switch(key){
 case "route23":return wrap("flight23",row(`<big>${t(0)}</big><i>✈</i><big data-change>${t(1)}</big><output>${t(3)}</output>${btn("next","↻",null,`aria-label="${t(5)}"`)}`));
 case "read23":return wrap("read23",row(`<b>${t(0)}</b><small>${t(1)}</small><output>36%</output><a href="${addr(2,"header")}" aria-label="↑">↑</a>`)+'<div class="linebar22"><ins style="width:36%"></ins></div>');
 case "nav23":return wrap("isle23",row(["header","body","footer"].map((k,i)=>`<a href="${addr(i,k)}" ${!i?'aria-current="location"':""}>${["◈","◫","✳"][i]} ${t(i)}</a>`).join("")));
 case "bell23":return wrap("bell23",row(`<i>✦</i><div><small>${t(0)}</small><b>${t(1)}</b></div>${btn("ack","3  ✓")}`));
 case "sun23":return wrap("hour23",picture23(key)+row(`<b>${t(0)}</b><output>17:00</output>`)+`<input aria-label="${t(1)}" type="range" min="0" max="23" value="17">`);
 case "line23":return wrap("metro23",row(`<big>${t(0)}</big><output>16 ${t(5)}</output>`)+`<div class="route23"><div class="railmap23"><i>▣</i></div>${[1,2,3,4].map((v,i)=>btn(i,`<ins></ins><small>${t(v)}</small>`,i===2)).join("")}</div>`);
 case "pixels23":return wrap("pixel23",row(`<div class="pixelGrid23">${[...pixel23].map((v,i)=>btn(i,"",v==="1",`aria-label="${i%8+1}, ${Math.floor(i/8)+1}"${i?' tabindex="-1"':""}`)).join("")}</div><div class="pixelTools23"><b>${t(0)}</b><small>08 × 08</small>${btn("clear",t(1))}${btn("reset",t(2))}</div>`));
 case "sound23":return wrap("headset23",bar(0,`<small>●　<output>${t(1)}</output></small>`)+`<div class="phones23" aria-hidden="true"><div></div><ins></ins><ins></ins></div><div class="tones23">${[1,2,3].map((v,i)=>btn(i,"",!i,`aria-label="${t(v)}"`)).join("")}</div>`);
 case "seats23":return wrap("seats23",bar(0,`<small>${t(1)}</small>`)+`<div class="screen23"></div><div class="seatGrid23">${Array.from({length:24},(_,i)=>btn(i,"",i===9||i===10,`aria-label="${"ABC"[i>>3]}${i%8+1}" ${[0,3,5,13,16,19].includes(i)?"disabled":""}`)).join("")}</div>`+row(`<b>${t(2)} × <span>2</span></b><strong><output>${2*Math.max(0,Math.min(+l[3]||0,1000000))}</output> ${t(4)}</strong>`));
 case "dates23":return wrap("week23",bar(0,`<output>01 / 01</output>${arrows}`)+`<div class="days23">${Array.from({length:7},(_,i)=>btn(i,String(i+1).padStart(2,"0"),!i)).join("")}</div>`+rail([1,2,3]));
 case "bars23":return wrap("bars23",bar(0,`<small>${t(1)} <em>85</em> · ${t(2)} <output>94</output></small>`)+`<div class="candles23">${market23.map(([a,b],i)=>btn(i,`<i style="bottom:${Math.min(a,b)-22}%;height:${Math.abs(a-b)}%;background:${a<b?"#7befc6":"#ff846a"}"></i>`,i===11,`aria-label="${i+1} · ${a} → ${b}"`)).join("")}</div>`);
 case "cards23":return wrap("word23",bar(0,"<small>01 / 03</small>")+btn("flip",`<strong>${t(1)}</strong>`,false,`title="${t(7)}"`)+row(`<span>${t(7)} ↻</span>${arrows}`));
 case "fee23":return wrap("fee23",bar(0,rail([1,2]))+row(`<big><output>4</output> kg</big><strong><span>${4*Math.max(0,Math.min(+l[3]||0,1000000))}</span> ${t(5)}</strong>`)+`<input type="range" min="1" max="20" value="4" aria-label="kg">`);
 case "compare23":return wrap("arch23",bar(0,`<small>${t(1)} / ${t(2)}</small>`)+picture23(key)+`<input type="range" min="0" max="100" value="44" aria-label="${t(0)}">`);
 case "mail23":return wrap("mail23",bar(0,`<small>${t(1)}</small>`)+row(`<input maxlength="100" placeholder="${t(2)}" aria-label="${t(2)}"><a href="${mailLink23(l[1],"")}">${t(3)} ↗</a>`));
 case "vcard23":return wrap("vcard23",row(`<i>${esc(Array.from(l[0]||"V")[0])}</i><div><b>${t(0)}</b><small>${t(1)}</small></div>${btn("save","↓",null,`aria-label="${t(2)}" title="${t(2)}"`)}`));
 case "badge23":return wrap("seal23",row(`<div><b>${t(0)}</b><small>${t(1)} · <output>001</output></small></div>${btn("mark",`✳ ${t(2)}`,null,`aria-label="${t(3)}"`)}`));
 case "weave23":return wrap("weave23",`<div class="rope23" aria-hidden="true">${waveMark23(0)}</div>`+bar(0,btn("wave",t(1)+" ↻")));
 }
}
function mailLink23(mail,sub){
 return "mailto:"+encodeURIComponent(mail||"").replaceAll("%40","@")+"?subject="+encodeURIComponent(sub)
}
