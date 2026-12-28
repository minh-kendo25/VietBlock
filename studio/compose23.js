// The mixer creates ordinary project layers. Nothing from this panel ships with the exported runtime.
const inks23=[
 ["#f4efdd","#202522","#fa6337"],["#121325","#fff4d7","#ef9e72"],["#e9edff","#161651","#4959d9"],
 ["#102f29","#fcf6d8","#c3f085"],["#fcd4e0","#351732","#b52652"],["#211e1a","#f7e3ba","#ffbd37"]
];
const tips23=[
 "Đổi giờ để ngắm mặt hồ từ bình minh đến khi sao lên.",
 "Chọn một ga để xem thời gian đến nơi.",
 "Tô từng ô vuông để vẽ biểu tượng của riêng bạn.",
 "Thử ba tông màu cho bộ tai nghe của bạn.",
 "Chọn ghế cạnh nhau và xem tổng tiền vé.",
 "Chọn ngày và khung giờ bạn muốn ghé.",
 "Chạm vào một cây nến để so sánh giá mở và đóng phiên.",
 "Nhìn mặt chữ, đoán nghĩa rồi lật thẻ để kiểm tra.",
 "Chọn tốc độ giao rồi kéo để đổi khối lượng kiện hàng.",
 "Kéo đường chia để xem ngôi nhà bước ra từ bản vẽ."
];
const recipes23=[
 ["sun23","SOL / 17","nav23","weave23",1,0],["compare23","ATELIER","chapters","vcard23",0,1],
 ["seats23","NOIR","edition","badge23",4,2],["line23","METRO","route23","directory",0,2],
 ["sound23","FREQ.","status","contact",5,1],["pixels23","DOT CLUB","folio","weave23",2,0],
 ["dates23","AGENDA","zones","mail23",3,2],["bars23","INDEX","read23","legal",3,0],
 ["cards23","KOTOBA","crumb","return",2,1],["fee23","POST / 7","bell23","studio",0,0]
];
function launcher23(){
 return `<button class="launch23" data-act22="compose">${icon("WandSparkles")}<span>Ghép nhanh</span><i aria-hidden="true"></i>${icon("ArrowRight")}</button>`
}
function project23([top,mid,end],title,scheme,variant){
 const q=empty(),[paper,ink,accent]=inks23[scheme],mirror=variant===1,center=variant===2;
 const get=k=>parts22.find(a=>a.widget22===k);
 const name=title.trim()||"Studio 09",block=get(mid);
 q.title=name;
 const W=widths;
 const rect=(x,y,w,h,size=16)=>({x,y,w,h,size});
 const put=(a,z,box)=>{
  const x=create(a,z,0,0);x.box=box[0];x.over={1:box[1],2:box[2]};q.items.push(x);return x
 };
 const shape=(z,bg,boxes,radius=0)=>put({type:"shape",name:tr16("Hình khối"),bg,radius},z,boxes);
 const type=(z,t,boxes,props={})=>put({type:"text",name:t,text:t,fg:ink,align:"left",weight:600,...props},z,boxes);
 const widget=(k,z,frames)=>put(get(k),z,frames.map(([cx,cy,limit,hmax])=>{
   const a=get(k),scale=Math.min(limit/a.w,hmax/a.h);
   const w=Math.round(a.w*scale),h=Math.round(a.h*scale);
   return rect(Math.round(cx-w/2),Math.round(cy-h/2),w,h)
 }));
 const ruled=z=>shape(z,ink,W.map(w=>rect(0,0,w,1)));
 q.sections[0].heights=[118,100,142];
 q.sections[1].heights=center?[702,612,540]:[570,466,548];
 q.sections[2].heights=[192,166,195];
 for(const s of q.sections)s.bg=paper;
 const c=document.createElement("canvas").getContext("2d");
 const fit=(family,b)=>{
  c.font="800 100px "+family+",sans-serif";
  return b.map(r=>({...r,size:Math.max(9,Math.min(r.size,Math.floor(95*r.w/Math.max(1,c.measureText(name).width))))}))
 };
 const font=mirror?"VSerif":"VB";
 const word=type(0,name,fit("VB",[rect(105,32,400,54,28),rect(78,22,240,56,23),rect(47,8,220,30,17)]),{weight:800,href:"#header"});
 word.name=tr16("Thương hiệu");
 for(let i=0;i<3;i++)shape(0,i===1?accent:ink,[rect(51+i*11,41+(i===1?0:7),9,27),rect(32+i*9,35+(i===1?0:6),7,23),rect(18+i*6,14+(i===1?0:4),5,14)],2);
 widget(top,0,[[920,59,460,88],[555,50,362,78],[195,87,354,90]]);
 ruled(1);
 const serial=String(parts22.filter(a=>a.area===1).indexOf(block)+1).padStart(2,"0");
 const stamp="№ "+serial+"    /    "+block.name;
 const hint=tips23[Number(serial)-1];
 const label=mirror?[rect(660,104,500,40,18),rect(406,72,344,32,15)]:[rect(56,110,468,40,18),rect(32,68,316,32,15)];
 const headings=mirror?[rect(650,155,505,148,111),rect(400,115,344,122,75)]:[rect(46,146,510,155,124),rect(26,115,326,106,79)];
 const action=mirror?[rect(660,355,222,62,17),rect(404,288,175,52,15)]:[rect(54,366,218,60,17),rect(32,282,170,50,15)];
 const labelBox=center?[rect(80,22,1040,35,17),rect(24,18,720,31,14),rect(12,13,366,30,12)]:[...label,rect(22,13,346,32,12)];
 type(1,stamp,labelBox,{original21:stamp,copy23:true,template21:true,font:"monospace",align:center?"center":"left"});
 const headingBox=center?[rect(80,54,1040,137,115),rect(30,44,708,105,88),rect(15,44,360,77,59)]:[...headings,rect(18,46,354,74,58)];
 type(1,name,fit(font,headingBox),{type:"title",weight:800,font,align:center?"center":"left",reveal:mirror?"curtain":center?"iris":"rise"});
 const frames=center?[[600,404,650,371],[384,335,486,326],[195,279,334,260]]:mirror?
  [[322,285,513,428],[202,230,346,348],[195,269,336,255]]:[[877,285,514,421],[565,231,344,333],[195,269,336,255]];
 // A single editable disc, rail or pair of bookends forms the backdrop.
 if(center){
  shape(1,accent,[rect(0,270,1200,261),rect(0,236,768,190),rect(0,204,390,151)]);
 }else if(mirror){
  shape(1,accent,[rect(32,36,552,491),rect(20,52,362,362),rect(14,131,362,280)],300);
 }else{
  shape(1,accent,[rect(655,59,484,452),rect(417,61,300,350),rect(36,132,318,280)],18)
 }
 widget(mid,1,frames).reveal=mirror?"pan":center?"rise":"swing";
 if(hint&&!center){
  const copy=type(1,hint,mirror?[rect(660,269,466,74,20),rect(406,210,330,72,16),rect(20,418,350,49,14)]:[rect(54,285,467,74,20),rect(32,211,306,66,16),rect(20,418,350,49,14)],{weight:400,original21:hint,template21:true,copy23:true});
  copy.name=tr16("Nội dung")
 }
 const buttonBoxes=center?[rect(485,613,230,59,17),rect(284,525,200,54,16),rect(94,448,202,50,15)]:[...action,rect(20,477,196,51,16)];
 const cta=(["vcard23","contact","mail23"].includes(end)?"Liên hệ":get(end).name)+"   ↘";
 type(1,cta,buttonBoxes,{copy23:true,original21:cta,template21:true,type:"button",href:"#footer",bg:ink,fg:paper,align:"center",hover:"lift",press:"ripple",radius:mirror?5:48});
 ruled(2);
 type(2,"© "+new Date().getFullYear()+"   /   "+name,[rect(52,56,505,82,19),rect(30,46,282,74,14),rect(19,8,350,28,12)],{font:"monospace",weight:400});
 widget(end,2,[[919,96,453,143],[553,83,366,129],[195,113,350,135]]);
 return q
}
function compose23(){
 const hasPage=!!(p.items.length||p.pages||p.sections.some(a=>a.bg!=="#ffffff")||Object.keys(p.files).length||p.title!=="Trang mới");
 let scheme=1,kind=0,design,stop,idx=0,device=0;
 const field=(s,control)=>`<label><span>${s}</span>${control}</label>`;
 const pick=zones.map((v,z)=>`<div class="pins23">${field(v,`<select id="unit23-${z}">${parts22.filter(a=>a.area===z).map(a=>`<option data-original value="${a.widget22}">${esc(tr16(a.name))}</option>`).join("")}</select>`)}<button data-hold23="${z}" aria-pressed="false" aria-label="${esc(tr16("Giữ khi trộn"))} · ${v}" title="Giữ khi trộn">${icon("LockKeyholeOpen")}</button></div>`).join("");
 const names=["Bìa tạp chí","Áp phích","Đối xứng"];
 show("Ghép nhanh",`<div class="work23">
 <div class="mock23"><div class="stage23"><div class="web" data-original></div></div><div class="views23">${["Monitor","Tablet","Smartphone"].map((iconName,i)=>`<button data-device23="${i}" aria-label="${widths[i]} px">${icon(iconName)}</button>`).join("")}<button data-expand23 aria-pressed="false" aria-label="Phóng to bản xem" title="Phóng to bản xem">${icon("Maximize")}</button></div></div>
 <div class="params23">
 ${field("Phối sẵn",`<select id="recipe23"><option value="" disabled>Tự phối</option>${recipes23.map((a,i)=>`<option data-original value="${i}">${a[1]}</option>`).join("")}</select>`)}
 ${field("Tên hiển thị",'<input maxlength="24" autocomplete="off" id="title23" placeholder="Studio 09">')}
 <div class="choose23"><span>Chọn bố cục</span><div>${names.map((v,i)=>`<button data-layout23="${i}" title="${v}" aria-label="${v}"><i></i><i></i></button>`).join("")}</div></div>
 <div class="choose23"><span>Chọn bảng màu</span><div>${inks23.map(([a,b,c],i)=>`<button data-ink23="${i}" aria-label="${i+1}" style="background:linear-gradient(120deg,${a} 45%,${b} 45% 69%,${c} 69%)"></button>`).join("")}</div></div>
 ${pick}
 <button class="mix23">${icon("RotateCw")} <span>Trộn khối</span></button>
 </div></div><div class="bottom23"><small>${hasPage?"Thêm thành trang mới":"Mỗi khối là một lớp có thể chỉnh sửa."}</small><button id="apply23" class="primary"><span>${hasPage?"Thêm trang và mở":"Mở trong Studio"}</span>${icon("ArrowRight")}</button></div>`);
 modal.className="wide22 builder23";
 const host=$(".stage23 .web"),stage=host.parentElement,frame=stage.parentElement,title=$("#title23"),dropdowns=$$(".pins23 select"),recipe=$("#recipe23"),held=new Set();
 const size=()=>{
  if(!design||!frame.clientWidth)return;
  const h=design.sections.reduce((s,z)=>s+z.heights[device],0),k=Math.min((frame.clientWidth-28)/widths[device],(frame.clientHeight-64)/h);
  stage.style.width=widths[device]*k+"px";stage.style.height=h*k+"px";host.style.transform="scale("+k+")"
 };
 function update(){
  stop?.();
  design=project23(dropdowns.map(v=>v.value),title.value,scheme,kind);
  host.style.width=widths[device]+"px";
  stop=mount(host,show21(design),{b:device,eco:true,still:true});
  for(const b of $$("[data-device23]"))b.setAttribute("aria-pressed",+b.dataset.device23===device);
  for(const s of host.children)s.removeAttribute("id");
  for(const b of $$("[data-layout23]"))b.setAttribute("aria-pressed",+b.dataset.layout23===kind);
  for(const b of $$("[data-ink23]"))b.setAttribute("aria-pressed",+b.dataset.ink23===scheme);
  size()
 }
 const preset=(index)=>{
  const [body,text,h,f,palette,layout]=recipes23[index];recipe.value=index;
  if(!title.value||title.value===recipes23[idx][1])title.value=text;
  dropdowns.forEach((el,i)=>el.value=[h,body,f][i]);idx=index;scheme=palette;kind=layout;update()
 };
 host.addEventListener("click",e=>{
  if(e.target.closest("a"))e.preventDefault()
 });
 $(".views23").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.hasAttribute("data-expand23")){b.setAttribute("aria-pressed",modal.classList.toggle("zoom23"));return}
  device=+b.dataset.device23;update()};
 preset(0);
 const ro=new ResizeObserver(size);ro.observe(frame);
 modal.addEventListener("close",()=>{stop?.();ro.disconnect()},{once:true});
 title.oninput=update;
 recipe.onchange=()=>preset(+recipe.value);
 for(const el of dropdowns)el.onchange=()=>{recipe.value="";update()};
 $(".params23").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.hasAttribute("data-hold23")){
   const k=+b.dataset.hold23;
   if(held.has(k))held.delete(k);else held.add(k);
   b.setAttribute("aria-pressed",held.has(k));b.innerHTML=icon(held.has(k)?"LockKeyhole":"LockKeyholeOpen");
   $(".mix23").disabled=held.size===3;return
  }
  recipe.value="";
  if(b.hasAttribute("data-layout23"))kind=+b.dataset.layout23;
  else if(b.hasAttribute("data-ink23"))scheme=+b.dataset.ink23;
  else dropdowns.forEach((el,i)=>{
   if(held.has(i))return;
   const n=el.options.length;el.selectedIndex=(el.selectedIndex+1+Math.floor(Math.random()*(n-1)))%n
  });
  update()
 };
 $("#apply23").onclick=()=>{
  if((p.pages?.length||0)>=79||bookSize(p)+bookSize(design)>32*1024*1024)return alert(tr16("Dự án quá lớn. Hãy giảm tài nguyên trước khi thêm."));
  validate(design);
  commit(()=>{
   if(hasPage){
    const homeId=p.homeId||p.pageId||id(),{pages,homeId:old,...page}=p;
    page.pageId??=homeId;
    p={...design,pageId:id(),homeId,pages:[page,...pages||[]]}
   }else p=design;
   zone=1;zoom=0;sel=[]
  });
  modal.close();chooseTab(1);$("#desk").scrollTop=0;document.body.classList.remove("drawer")
 }
}
