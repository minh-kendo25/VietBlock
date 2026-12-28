// The studio supplies the complete registry. Standalone exports inject only referenced entries.
const db14=/*records14*/{};
for(const [key,d] of Object.entries(db14))exNotes['ex'+key]=d.hint+'. '+d.body;
function control14(k){
 if('lamp lensx wing chain pin solar tree silver steps grain ice windx launch tape rest cases keysx mix'.split(' ').includes(k))return 'slide'
 if('pool eggs tomato tea crate amber fruit dice bag pearl ferry watchx paws onigiri'.split(' ').includes(k))return 'step'
 if('rice city snow jazz carve sprint mars port route'.split(' ').includes(k))return 'timeline'
 if('capsule seats locker notes court tower reef swim'.split(' ').includes(k))return 'point'
 return 'pick'
}
function frame14(x,p){
 const k=x.panel.slice(2),d=record21(k),{l,h,t,hint,p:[b,f,a]}=d;
 const src=x.src?p.files[x.src]:null;
 const pic=src?'<img alt="'+d.t+'" draggable="false" src="'+esc(src)+'">':draw14(k,d,0,[5]);
 const spread=src&&l===11,mode=control14(k);
 const alt=mode==="slide"?'<input class="level14" type="range" aria-label="'+hint+'" min="0" max="2" step="1" value="0" aria-valuetext="'+d.o[0]+'">':mode==='step'?'<div class="wheel14"><button type="button" data-jump="-1" aria-label="'+text21('Lùi một lựa chọn')+'">−</button><b>'+d.o[0]+'</b><button type="button" data-jump="1" aria-label="'+text21('Tiến một lựa chọn')+'">+</button></div>':'';

 return '<div class="s14 layout'+l+' ctrl-'+mode+' item-'+k+(src?' photo14':'')+'" data-state="0" style="--b:'+b+';--f:'+f+';--a:'+a+';background:'+b+';color:'+f+'"><div class="art14">'+(spread?['0','1','2'].map(n=>'<div>'+pic+'</div>').join(''):pic)+'</div><header><small>'+t+'</small><strong>'+h+'</strong></header><aside><span>'+hint+'</span>'+alt+'<nav>'+d.o.map((name,j)=>'<button type="button" data-select14="'+j+'" aria-pressed="'+(j===0)+'">'+name+'</button>').join('')+'</nav><output aria-live="polite">'+esc((x.rows9?.[0]?.[0]||d.r[0])+(k==='dice'?' · 5'+text21(' điểm'):''))+'</output></aside></div>'
}
function mount14(face,x,reduce,edit){
 const root=face.firstChild,k=x.panel.slice(2),d=record21(k),art=root.querySelector('.art14'),out=root.querySelector('output'),btn=[...root.querySelectorAll('[data-select14]')];
 if(reduce||edit)root.classList.add('still14');
 if(edit)return;

 let active=0, observer;
 const fx=reduce||!art.animate?null:motion15(root,k,art,d);
 if(fx){
  if(typeof IntersectionObserver!=='undefined'){
   let played=false;
   observer=new IntersectionObserver(([e])=>{
    if(e.isIntersecting){
     if(!played){fx.play(active,active,true);played=true}
    }else if(played)fx.destroy()
   },{threshold:.05});
   observer.observe(art)
  }else fx.play(0,0,true)
 }

 const range=root.querySelector('.level14'),name=root.querySelector('.wheel14 b');
 const update=i=>{
 if(!Number.isInteger(i)||i<0||i>2)return;
 const prev=active; active=i;
 if(range){range.value=i;range.setAttribute('aria-valuetext',d.o[i])}
 if(name)name.textContent=d.o[i];
 root.dataset.state=i;
 const roll=Array.from({length:i+1},()=>Math.floor(Math.random()*6)+1);
 if(!x.src)art.innerHTML=draw14(k,d,i,roll);
 if(k==="dice")out.setAttribute('aria-label',text21('Kết quả gieo'));
 btn.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 out.textContent=(x.rows9?.[i]?.[0]||d.r[i])+(k==='dice'?' · '+roll.reduce((sum,v)=>sum+v,0)+text21(' điểm'):'');
 fx?.play(i,prev);
 };
 if(range)range.oninput=()=>update(Number(range.value));
 root.onclick=e=>{
  const el=e.target.closest("button");
  if(el?.dataset.jump)return update((active+3+Number(el.dataset.jump))%3);
  if(el)return update(Number(el.dataset.select14));
  if(!art.contains(e.target))return;
  if(control14(k)==='point'){
   const svg=art.querySelector('svg'),xy=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   const pts={seats:[[80,153],[237,297],[520,441]],capsule:[[536,136],[471,242],[403,345]],locker:[[407,154],[513,301],[292,301]],notes:[[52,326],[216,326],[380,326]],court:[[250,166],[80,83],[293,466]],tower:[[417,300],[171,429],[171,171]],reef:[[300,44],[556,300],[44,300]],swim:[[243,279],[403,279],[163,279]]}[k];
   const dist=pts.map(([x,y])=>Math.hypot(x-xy.x,y-xy.y));return update(dist.indexOf(Math.min(...dist)))
  }
  update((active+1)%3)
 };
 return ()=>{observer?.disconnect();fx?.destroy();root.onclick=null;if(range)range.oninput=null}
}
