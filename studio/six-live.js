const exNotes={
 exdive:"Thủy cung tương tác. Kéo thước lặn để đổi độ sâu, ánh sáng và sắc sứa. Bấm vào nước để tạo sóng.",
 exmode:"Chọn một trong ba ảnh thời trang để mở rộng, dùng phím trái và phải để lật ảnh. Mỗi khung dùng một ảnh dọc tỉ lệ 2:3. Có thể thay riêng từng ảnh trong Studio.",
 exlion:"Đầu lân vẽ bằng đường cong đối xứng, chớp mắt và nhảy khi gõ trống. Đổi màu mặt nạ. Hiệu ứng hình ảnh không phát âm thanh.",
 excoach:"Sân bóng chiến thuật. Chọn một bài phối hợp, chạy hoặc kéo từng bước để xem đường chuyền và chuyển động của cầu thủ.",
 exloom:"Bấm ô trên máy dệt để đổi hoa văn lặp, chọn mực, đảo sợi và xuất mẫu vải PNG.",
 exmoon:"Lịch trăng minh họa chu kỳ 30 đêm giả lập. Chọn đêm để thay đổi ánh sáng và xem chủ đề ghi chép. Không phải lịch thiên văn."
};
function exMark(x,q){
 if(Object.hasOwn(db14,x.panel.slice(2)))return frame14(x,q);
 if(Object.hasOwn(text13,x.panel))return mark13(x,q);
 if(/^ex(folio|minh|core|paper|dial|opal|mart|cine)$/.test(x.panel))return mark12(x,q);
 const k=x.panel,wrap=h=>'<div class="ex11 '+k+'">'+h+'</div>';
 const btn=(a,s,active=false)=>'<button type="button" data-ex="'+a+'"'+(/^(look|play|cell|day)/.test(a)?' aria-pressed="'+active+'"':'')+'>'+s+'</button>';
 const rng=(n,v,name)=>'<input aria-label="'+name+'" type="range" min="0" max="'+n+'" value="'+v+'">';
 if(k==="exdive")return wrap('<canvas aria-label="Đàn sứa phát sáng"></canvas><div class="diveInfo"><small>01 / 03   +   PELAGIA</small><b>Tầng<br>lặng.</b></div><div class="diveBar"><span>ĐỘ SÂU</span><output>85 m</output>'+rng(800,85,"Độ sâu")+'</div><div class="diveRule"></div><small class="diveClick">CHẠM ĐỂ TẠO SÓNG</small>');
 if(k==="exmode")return wrap('<div class="film11" style="--photo:url('+q.files[x.src]+')">'+['Đen mực','Đỏ son','Trắng ngà'].map((s,i)=>btn('look'+i,'<i></i><span>0'+(i+1)+'　 '+s+'</span>',i===1)).join('')+'</div>');
 if(k==="exlion")return wrap('<div class="lanText"><b>LÂN</b><b>HỘI</b></div><div class="lanMask">'+lion11()+'</div><div class="lanBtns">'+btn("paint","Đổi sắc")+btn("beat","Gõ trống　✳")+'</div><output aria-live="polite">00</output>');
 if(k==="excoach")return wrap('<div class="match11"><small>PHÒNG CHIẾN THUẬT</small><b>90′</b><div>'+["Bật tường","Đổi cánh","Chọc khe"].map((n,i)=>btn("play"+i,"0"+(i+1)+"　"+n,i===0)).join("")+'</div></div><div class="field11">'+pitch11()+'<div>'+btn("run","Chạy ▶")+rng(1000,260,"Tiến trình đường bóng")+'<output>02.6 s</output></div></div>');
 if(k==="exloom")return wrap('<canvas aria-label="Vải dệt lặp theo lưới bên cạnh"></canvas><div class=" loomBox"><b>Ô dệt</b><div class="loomCells">'+Array.from({length:36},(_,i)=>btn("cell"+i,"<span>"+(1+Math.floor(i/6))+" · "+(1+i%6)+"</span>")).join("")+'</div><div>'+btn("swap","Đảo sợi")+btn("tint","Đổi mực")+'</div>'+btn("save","Tải vải PNG ↓")+'</div>');
 if(k==="exmoon")return wrap('<div class="moonSheet"><small>NHẬT KÝ   /   30 ĐÊM</small><output aria-live="polite">Đêm 10</output><canvas aria-label="Trăng khuyết giả lập"></canvas><em></em></div><div class="moonGrid">'+Array.from({length:30},(_,i)=>btn("day"+i,'<i></i>'+String(i+1).padStart(2,"0"),i===9)).join("")+'</div>');
 return ""
}
function startEx(face,x,reduce,edit,eco){
 if(face.firstChild?.classList.contains("s14"))return mount14(face,x,reduce,edit);
 if(face.firstChild?.classList.contains("scene13"))return boot13(face,x,reduce,edit);
 if(face.firstChild?.classList.contains("ed12"))return boot12(face,x,reduce,edit,eco);
 const el=face.firstChild,sel=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)],cv=sel("canvas"),slider=sel("input"),out=sel("output");
 const set=(prefix,i)=>all('[data-ex^="'+prefix+'"]').forEach((e,j)=>e.setAttribute("aria-pressed",i===j));
 const key=e=>e.target.closest("button")?.dataset.ex||"";
 if(reduce||edit)el.classList.add("exStill");
 if(x.panel==="exdive")return ocean11(el,cv,slider,reduce,edit,eco);
 if(x.panel==="exmode"){
  let n=1;
  function pick(i){n=i;set("look",i)}
  el.onclick=e=>{if(!edit&&key(e))pick(+key(e).slice(4))};
  el.onkeydown=e=>{if(edit||!["ArrowLeft","ArrowRight"].includes(e.key))return;
   e.preventDefault();pick((n+(e.key==="ArrowLeft"?2:1))%3);all("button")[n].focus()
  };return
 }
 if(x.panel==="exlion"){
  let n=0,c=0,anim;
  el.onclick=e=>{
    if(edit)return;
    if(key(e)==="paint"){el.style.setProperty("--lac",["#d52012","#0d6656","#4336af"][++c%3]);return}
    if(key(e)!=="beat"&&!e.target.closest(".lanMask"))return;
    out.textContent=String(++n).padStart(2,"0");if(reduce)return;
    anim?.cancel();const r=n%2?1:-1;
    anim=sel(".lanMask").animate([{transform:"translateY(0)"},{transform:"translateY(6%) scale(1.09,.86)",offset:.16},{transform:"translateY(-12%) rotate("+r*10+"deg)",offset:.52},{transform:"translateY(1%) scale(1.04,.96)",offset:.86},{transform:"none"}],{duration:550,easing:"ease-out"});
    sel(".jaw11").animate([{transform:"translateY(0)"},{transform:"translateY(37px)"},{transform:"translateY(0)"}],420);
    const pos=sel(".lanMask");for(let j=0;j<18;j++){
      const flake=document.createElement("i");pos.append(flake);const t=Math.PI*2*j/18;
      flake.animate([{opacity:1,transform:"scale(.3)"},{opacity:1,offset:.65},{opacity:0,transform:"translate("+Math.cos(t)*42+"cqh,"+Math.sin(t)*42+"cqh) rotate("+j*79+"deg)"}],{duration:490+(j%4)*84,easing:"ease-out"}).onfinish=()=>flake.remove()
    }
  };return ()=>anim?.cancel()
 }
 if(x.panel==="excoach")return match11(el,slider,out,reduce,edit);
 if(x.panel==="exloom"){
   let palette=0,cells="001100011110110011100001001100010010".split("").map(Number);
   const rows=all('[data-ex^="cell"]'),ctx=cv.getContext("2d");cv.width=cv.height=960;
   function weave(){
    const [paper,ink,red]=[["#f7cfde","#282594","#ec4a23"],["#182c32","#b8f694","#78cbbd"],["#fff2c9","#491832","#d39327"]][palette];
    for(const [k,c] of Object.entries({paper,ink,red}))el.style.setProperty("--"+k,c);
    rows.forEach((e,i)=>e.setAttribute("aria-pressed",!!cells[i]));
    for(let i=0;i<48;i++)for(let j=0;j<48;j++){
      const u=i%12<6?i%6:5-i%6,v=j%12<6?j%6:5-j%6;
      const on=cells[u+v*6],color=on?((u+v)%4===0?red:ink):paper;
      ctx.fillStyle=color;ctx.fillRect(i*20,j*20,20,20);
      for(let a=0;a<20;a+=4){
       ctx.fillStyle=a%8?"#0002":"#fff3";
       if(on)ctx.fillRect(i*20+a,j*20,1,20);else ctx.fillRect(i*20,j*20+a,20,1)
      }
      ctx.fillStyle="#0002";ctx.fillRect(i*20,j*20,19,1)
    }
   }
   weave();el.onclick=e=>{
    const k=key(e);if(!k||edit)return;
    if(k==="save"){const a=document.createElement("a");a.download="soi.png";a.href=cv.toDataURL();a.click();return}
    if(k==="tint")palette=(palette+1)%3;else if(k==="swap")cells=cells.map(c=>1-c);else {const i=+k.slice(4);cells[i]=1-cells[i]}
    weave();if(!reduce)cv.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],{duration:270,easing:"ease-out"})
   };return
 }
 if(x.panel==="exmoon"){
   const paint=moon11(cv),buttons=all("button");let day=9;
   function selectDay(i){
    const old=day;day=i;set("day",i);out.textContent="Đêm "+String(i+1).padStart(2,"0");
    sel("em").textContent=["Điều muốn bắt đầu","Một câu chưa nói","Một góc phố cũ","Tiếng mưa đầu mùa","Ký ức màu lam","Điều làm mình cười","Mùi của căn nhà","Lần đầu đi xa","Một người thầy","Những thay đổi nhỏ","Thư cho ngày mai","Một bữa cơm muộn","Chiếc bóng trên tường","Một lời cảm ơn","Ngày dài nhất","Điều vừa sáng tỏ","Một giấc mơ lặp lại","Tên một người bạn","Căn phòng đã rời","Đoạn đường về","Những gì còn lại","Điều đáng chờ đợi","Âm thanh trước bình minh","Chuyện muốn kể lại","Một lần đổi ý","Tấm ảnh chưa in","Một ngày đi chậm","Điều mình muốn buông","Khoảng lặng dễ chịu","Lời hẹn tháng sau"][i];
    paint(i);if(!reduce&&old!==i)cv.animate([{opacity:.3,transform:"rotate(-8deg) scale(.93)"},{opacity:1,transform:"none"}],{duration:350,easing:"ease-out"})
   }
   buttons.forEach((bt,i)=>{const v=Math.cos(i*Math.PI/15);bt.style.setProperty("--side",i<=15?1:-1);bt.style.setProperty("--disc",Math.abs(v));bt.style.setProperty("--shade",v>0?"#32293c":"#ffdfab")});
   selectDay(day);
   el.onclick=e=>{if(!edit&&key(e))selectDay(+key(e).slice(3))};
   el.onkeydown=e=>{let d=({ArrowRight:1,ArrowLeft:-1,ArrowUp:-6,ArrowDown:6})[e.key];if(!edit&&d){e.preventDefault();selectDay((day+d+30)%30);buttons[day].focus()}}
 }
}
