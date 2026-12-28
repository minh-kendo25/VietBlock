// Draw the print registration marks, then unfold the paper into the actual workspace.
function playEntrance(){
 document.querySelector(".vb-entry")?.remove();
 if(still||p.quiet||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const stage=document.createElement("div");
 stage.className="vb-entry";stage.setAttribute("aria-hidden","true");
 stage.innerHTML='<div class="ve-panes">'+Array.from({length:8},(_,i)=>'<i style="--i:'+i+'"></i>').join("")+'</div><div class="ve-label"><strong>'+document.querySelector('.brand svg').outerHTML+'Studio<span>.</span></strong></div><div class="ve-paper"><i></i><i></i><i></i><i></i></div><canvas></canvas>';
 document.body.append(stage);
 const center=stage.querySelector(".ve-label"),paper=stage.querySelector(".ve-paper"),cv=stage.querySelector("canvas"),g=cv.getContext("2d");
 const x=innerWidth/2,y=innerHeight/2,rect=document.getElementById("desk").getBoundingClientRect();
 const d=Math.min(1.6,devicePixelRatio);cv.width=innerWidth*d;cv.height=innerHeight*d;g.scale(d,d);
 const out="cubic-bezier(.14,.82,.21,1)";
 const to=[rect.left+rect.width/2-x,rect.top+rect.height/2-y];
 const dots=Array.from({length:108},(_,i)=>[i*2.39996,Math.random()*.46+.54,1+Math.random()*5]);
 const start=performance.now();
 function frame(t){
   if(!stage.isConnected)return;
   const s=Math.max(0,(t-start-115)/790);
   if(s>1){cv.remove();return}
   g.clearRect(0,0,innerWidth,innerHeight);
   g.globalAlpha=Math.max(0,Math.sin(s*Math.PI));
   for(const [a,r,w] of dots){
    const dist=45+Math.min(innerWidth*.64,570)*r*(1-(1-s)**3);
    g.save();g.translate(x+Math.cos(a)*dist,y+Math.sin(a)*dist*.64);
    g.rotate(a+s*.52);g.fillStyle=w>4?"#ff5621":w>2.5?"#ffbf72":"#fff9e8";g.fillRect(0,0,w*(4-3*s),w*.78);g.restore()
   }
   requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame);
 center.animate([{opacity:0,transform:"scale(.62) translateY(15px)"},{offset:.29,opacity:1,transform:"scale(1.04)"},{offset:.7,opacity:1,transform:"scale(1)"},{transform:"scale(.94) translateY(-42px)",opacity:0}],{duration:810,easing:"linear",fill:"both"});
 paper.animate([{opacity:0,transform:"rotate(-14deg) scale(.02)"},{opacity:1,offset:.23,transform:"rotate(-3deg) scale(.32)"},{opacity:.95,offset:.54,transform:"rotate(0deg) scale(.42)"},{opacity:0,transform:"translate("+to[0]+"px,"+to[1]+"px) scale(1)"}],{duration:1060,easing:"ease-in-out",fill:"both"});
 for(const [i,v] of [...stage.querySelectorAll(".ve-panes i")].entries())v.animate([{transform:"none"},{transform:"translateY("+(i%2?105:-105)+"%)"}],{duration:535,delay:565+Math.abs(i-3.5)*36,easing:out,fill:"both"});
 stage.animate([{opacity:1},{opacity:1}],{duration:1250}).onfinish=()=>stage.remove();
 setTimeout(()=>stage.remove(),1480);
}
