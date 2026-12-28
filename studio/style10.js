const kits10=[
 ["Bản in","#f8f4e8","#231c18","#a33418","VSerif","VB",0],
 ["Cobalt","#f4f6fd","#151c3b","#2041cf","VB","VB",10],
 ["Dạ quang","#101113","#f3f2eb","#c4f972","VB","VB",99],
 ["Đất nung","#2d1718","#fff1dd","#ffa77c","Georgia","Arial",10]
];
function targetInk(bg){return contrast10(bg,"#ffffff")>contrast10(bg,"#111111")?"#ffffff":"#111111"}
function useTokens(x,q=p){
 if(!q.theme10||!q.palette)return;
 if(x.type==="title"&&q.headingFont)x.font=q.headingFont;
 if(["button","input","text"].includes(x.type)&&q.copyFont)x.font=q.copyFont;
 if(x.type==="button"&&Number.isFinite(q.radius10))x.radius=q.radius10;
 if(x.type==="button"&&x.bg&&x.material==="none"&&!x.action){
  x.bg=q.palette[2];x.fg=targetInk(x.bg)
 }
 if(["title","text"].includes(x.type)&&!x.bg){
  const layer=x.band&&q.items.find(o=>o.backdrop&&o.band===x.band),bg=layer?.bg||q.sections[x.zone].bg;
  x.fg=solidInk(bg)&&contrast10(q.palette[1],bg)<3?targetInk(bg):q.palette[1]
 }
}
function designOptions(){
 const colors=p.palette||basePalette;
 show("Kiểu trang",'<div class="v10-scroll"><div id="kitChips">'+kits10.map(([n,b,f,a],i)=>'<button data-kit10="'+i+'" style="--sheet:'+b+';--type:'+f+';--accent:'+a+'"><i>Aa</i>'+n+'</button>').join("")+'</div>'+
 '<div id="kitSample"><b></b><span>Thiết kế cho màn hình nhỏ và lớn.</span><i>Khám phá ↗</i></div><p class="note" id="kitNote"></p>'+
 '<form class="kit" id="kitForm">'+
 '<label>Phạm vi<select id="apply10">'+options({current:"Trang đang sửa",all:"Tất cả trang trong dự án"},"current")+'</select></label>'+
 '<label>Bố cục<select id="autoMode">'+options({flow:"Tự giãn nội dung",free:"Tọa độ tự do"},p.auto?"flow":"free")+'</select></label>'+
 '<div id="ink10">'+colors.map((c,i)=>'<label>'+["Nền","Chữ","Nhấn"][i]+'<input data-col="'+i+'" type="color" value="'+c+'"></label>').join("")+'</div>'+
 '<label>Tiêu đề<select id="headingFont">'+options({"":"Giữ nguyên",VB:"Be Vietnam Pro",VSerif:"Noto Serif",Georgia:"Georgia",monospace:"Mono"},p.headingFont)+'</select></label>'+
 '<label>Nội dung<select id="copyFont">'+options({"":"Giữ nguyên",VB:"Be Vietnam Pro",VSerif:"Noto Serif",Arial:"Arial"},p.copyFont)+'</select></label>'+
 '<label>Bo góc nút<select id="round">'+options({"":"Giữ nguyên",0:"Vuông",10:"Bo nhẹ",99:"Viên thuốc"},p.radius10??"")+'</select></label>'+
 '<label>Chuyển động<select id="motionStyle">'+options({"":"Theo từng lớp",off:"Tắt toàn trang",rise:"Nhẹ nhàng",wipe:"Quét ngang"},p.quiet?"off":"")+'</select></label>'+
 '<label>Đồng bộ chữ và nút thường<input type="checkbox" id="sync10" '+(p.theme10?'checked':'')+'></label>'+
 '<p class="note">Màu trùng bảng màu sẽ được thay. Đồng bộ áp dụng cho chữ, nút thường, lớp mới và nền đơn của trang tự dựng. Giữ nguyên ảnh và đồ họa trong cảnh.</p></form></div><footer><button data-do="dismiss">Hủy</button><button id="useDesign" class="primary" form="kitForm">Áp dụng</button></footer>');
 modal.className="tools10 compact10";
 const swatches=$$("#kitForm [data-col]"),v=()=>swatches.map(e=>e.value),f=$("#kitForm");
 function preview(){
   const [b,t,a]=v(),sample=$("#kitSample"),score=contrast10(b,t);
   Object.assign(sample.style,{background:b,color:t,fontFamily:$("#copyFont").value||"VB"});
   sample.firstChild.textContent=p.title.slice(0,27);sample.firstChild.style.fontFamily=$("#headingFont").value||"VB";
   Object.assign(sample.lastChild.style,{background:a,color:targetInk(a),borderRadius:($("#round").value||0)+"px"});
   $("#kitNote").textContent="Tương phản chữ và nền · "+score.toFixed(1)+":1"+(score<4.5?" · Chữ nhỏ có thể khó đọc":"");
 }
 preview();f.oninput=preview;
 for(const btn of $$("#kitChips button"))btn.onclick=()=>{
  const kit=kits10[+btn.dataset.kit10];swatches.forEach((el,i)=>el.value=kit[i+1]);
  $("#headingFont").value=kit[4];$("#copyFont").value=kit[5];$("#round").value=kit[6];$("#sync10").checked=true;preview()
 };
 f.onsubmit=e=>{
  e.preventDefault();const group=$("#apply10").value==="all"?[p,...p.pages||[]]:[p];
  commit(()=>{
   for(const q of group){
    q.auto=$("#autoMode").value==="flow";
    const sync=$("#sync10").checked;
    const plain=sync&&!q.palette;
    recolor(q,q.palette||basePalette,v());
    if(plain)for(const s of q.sections)if(solidInk(s.bg))s.bg=q.palette[0];
    const mode=$("#motionStyle").value;q.quiet=mode==="off";
    q.headingFont=$("#headingFont").value;q.copyFont=$("#copyFont").value;
    q.theme10=sync;
    if($("#round").value!=="")q.radius10=+$("#round").value;else delete q.radius10;
    for(const x of q.items){
      if(x.band)x.auto=q.auto;
      if(q.headingFont&&x.type==="title")x.font=q.headingFont;
      if(q.copyFont&&["text","button","input"].includes(x.type))x.font=q.copyFont;
      if(q.radius10!=null&&x.type==="button")x.radius=q.radius10;
      if(mode&&!q.quiet&&x.reveal&&x.reveal!=="none")x.reveal=mode;
      useTokens(x,q)
    }
   }
  });modal.close();toast("Đã cập nhật "+group.length+" trang · Ctrl + Z để hoàn tác")
 }
}
