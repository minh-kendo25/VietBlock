function lion11(){
 const side=flip=>'<g transform="scale('+flip+' 1)">'+
 '<path d="M16 -74Q38 -148 129 -157Q162 -110 125 -54L177 -72Q206 -23 158 0L189 3Q194 47 159 61L174 93L124 114L91 153L0 149" fill="#ffd870"/>'+
 '<path d="M68 -77 Q80 -135 121 -137L104 -71 M92 -34L159 -47Q157 -12 94 -2L154 23Q137 74 91 76" fill="var(--lac)"/>'+
 '<path d="M128 -100Q199 -127 186 -23Q185 -63 148 -57Q170 -8 117 23L109 -50Z" fill="#191612"/>'+
 '<path d="M0 -91L90 -66Q150 -35 143 25Q138 108 35 89L0 73Z" fill="var(--lac)"/>'+
 '<path d="M134 14Q165 48 132 71Q119 115 76 122Q117 84 94 63L107 16" fill="#197565"/>'+
 '<g class="eye11">'+[ [65,3,60,"#171310"],[65,3,50,"#fff0ce"],[65,3,41,"#ef9d16"],[62,4,33,"#181317"],[55,-6,14,"#fffbe3"],[74,17,5,"#ffe9be"] ].map(([x,y,r,f])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="none"/>').join("")+'</g>'+
 '<path d="M-2 -35 Q25 -106 106 -69Q129 -64 159 -92Q161 -42 114 -32Q72 -62 9 -23Z" fill="#fff2ce"/>'+
 '<path d="M15 -45Q48 -80 96 -59T151 -75" fill="none" stroke="var(--lac)"/>'+
 '<path d="M3 -84Q1 -136 64 -156Q55 -117 32 -91" fill="#f8b419"/>'+
 '<path d="M0 46 Q58 90 105 43 Q83 105 0 86" fill="#f9cc47"/>'+
 Array.from({length:10},(_,i)=>'<path d="M'+(18+i*10)+' '+(96-i*2)+'l'+(i*3-14)+' '+(64-i*3+Math.sin(i)*11)+'" stroke="#201514" stroke-width="10"/>').join("")+'</g>';
 return '<svg viewBox="-213 -195 426 415" aria-hidden="true" stroke="#191314" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+
 '<circle r="173" fill="#ef9d16" stroke-width="2"/>'+side(1)+side(-1)+
 '<g class="jaw11"><path d="M-115 66 Q0 163 115 66Q126 168 0 176T-115 66" fill="#151214"/><path d="M-108 96Q0 218 108 96Q90 180 0 181Q-90 180 -108 96" fill="var(--lac)"/><path d="M-81 96 Q0 130 81 96Q0 177 -81 96" fill="#fff3cd"/><path d="M0 111V133M34 108L32 127M-34 108L-32 127"/></g>'+
 '<path d="M-121 68Q-59 69 0 35Q59 69 121 68Q80 135 0 97Q-80 135 -121 68" fill="#ffecbd"/><path d="M-47 49C-47 5 47 5 47 49Q47 69 0 80Q-47 69 -47 49" fill="#16755a"/><path d="M-25 49L-12 57 M25 49L12 57" stroke-width="12"/>'+
 '<circle cy="-90" r="35" fill="var(--lac)"/><circle cy="-90" r="23" fill="#ffda5e"/><path d="M-15 -90L0 -105L15 -90L0 -75Z" fill="#222"/></svg>'
}
function pitch11(){
 return '<svg viewBox="0 0 720 466" aria-label="Sơ đồ chiến thuật"><rect width="720" height="466" fill="#106344"/>'+
 Array.from({length:6},(_,i)=>'<rect width="55" height="410" x="'+(30+i*110)+'" y="28" fill="#083c32" opacity=".17"/>').join("")+
 '<g stroke="#f5f0cd" fill="none" stroke-width="2" opacity=".82"><path d="M30 28H690V438H30ZM360 28V438 M30 108H135V358H30 M690 108H585V358H690 M30 176H67V290H30 M690 176H653V290H690 M30 202H12V264H30 M690 202H708V264H690 M135 187Q186 233 135 279 M585 187Q534 233 585 279"/><circle cx="360" cy="233" r="62"/><circle cx="360" cy="233" r="3"/></g>'+
 '<path class="pass11" fill="none" stroke="#fff396" stroke-width="4" stroke-dasharray="7 8"/>'+
 Array.from({length:10},(_,i)=>'<g class="player11"><circle r="21" cy="4" fill="#102a20" opacity=".55"/><circle r="20" stroke="'+(i<5?"#1c2418":"#ffcdb5")+'" stroke-width="2" fill="'+(i<5?"#e9fd5b":"#da5229")+'"/><text text-anchor="middle" y="6" font-size="17" font-weight="800" fill="'+(i<5?"#0f311f":"#fff")+'">'+[5,8,7,10,9,2,6,3,4,1][i]+'</text></g>').join("")+
 '<circle class="ball11" r="11" fill="#fff" stroke="#171714" stroke-width="3"/></svg>'
}
function match11(el,slider,out,reduce,edit){
 const players=[...el.querySelectorAll(".player11")],run=el.querySelector('[data-ex="run"]'),bt=[...el.querySelectorAll('[data-ex^="play"]')];
 const plays=[[[149,300],[323,158],[235,342],[455,224],[648,253]],[[143,75],[279,115],[475,387],[591,327],[651,222]],[[160,220],[331,330],[396,223],[551,163],[672,251]]];
 let mode=0,frame,t0;const set=(node,x,y)=>node.setAttribute("transform","translate("+x+" "+y+")");
 function paint(){
  const v=slider.value/1000,pts=plays[mode],idx=Math.min(3,Math.floor(v*4)),f=v*4-idx;
  el.querySelector(".pass11").setAttribute("d","M"+pts.map(a=>a.join(" ")).join("L"));
  players.forEach((node,i)=>{
   let [x,y]=i<5?pts[i]:[[235,206],[392,95],[418,386],[521,262],[678,218]][i-5];
   if(i<5){x-=22+Math.max(0,i/4-v)*129;y+=8*Math.sin(v*6)*Math.abs(i/4-v)}
   else{x+=Math.sin(v*4+i)*25;y+=Math.cos(v*5+i)*32}
   set(node,x,y)
  });
  const [x,y]=pts[idx],[u,w]=pts[idx+1];set(el.querySelector(".ball11"),x+(u-x)*f,y+(w-y)*f);
  out.textContent=(v*10).toFixed(1)+" s"
 }
 function stop(){cancelAnimationFrame(frame);frame=0;run.textContent=reduce?"Bước tiếp →":"Chạy ▶"}
 function play(now){slider.value=Math.min(1000,(now-t0)/10);paint();if(+slider.value<1000)frame=requestAnimationFrame(play);else stop()}
 paint();if(edit)return;
 if(reduce)stop();
 bt.forEach((btn,i)=>btn.onclick=()=>{stop();mode=i;slider.value=0;bt.forEach(b=>b.setAttribute('aria-pressed',b===btn));paint()});
 slider.oninput=()=>{stop();paint()};
 run.onclick=()=>{
  if(reduce){slider.value=+slider.value>=1000?0:(Math.floor(+slider.value/250)+1)*250;paint();return}
  if(frame)return stop();if(+slider.value>=1000)slider.value=0;t0=performance.now()-slider.value*10;run.textContent="Tạm dừng";frame=requestAnimationFrame(play)
 };
 return stop
}
