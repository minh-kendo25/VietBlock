const gallery=$("#gallery");
const pref=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('vb4-'+key))??fallback}catch{return fallback}};
function remember(k,v){try{localStorage.setItem("vb4-"+k,JSON.stringify(v))}catch{}}
let currentSite,scrollTopSaved=0,genre="Tất cả",term="",savedOnly=false,stylePick="",dark=pref("dark",true),faves=new Set(pref("stars",[])),previewKey="";
function skin(){
 document.body.classList.toggle("night",dark);
 remember("dark",dark);
}
skin();
function toStudio(next){stopHint13();stopPoster();if(!currentSite&&gallery.open)scrollTopSaved=gallery.scrollTop;previewKey="";
 $("#page").style.display="";
 if(next&&!switchProject(next)){$("#page").style.display="none";return false}
 releaseRibbon19?.();gallery.close();gallery.replaceChildren();invite17.check();currentSite=null;
 if(!next)draw();
 if(typeof playEntrance==="function")playEntrance();
 requestAnimationFrame(()=>fit());return true
}
const gb=(key,i,caption="",name=caption)=>`<button data-g="${key}" title="${name}" aria-label="${name}">${icon(i)}${caption?'<span>'+caption+'</span>':""}</button>`;
function displayOrder(){
 const order="orbit stylex rail care jet bun stop parcel folio minh core paper dial opal mart cine dive mode lion coach loom moon earth iris bay fold pixel lift nord poster mai grid metro air nau set may loop film drift bep tram bao phone chu lo type moc mono mica peak an tide".split(" ");
 const featured='pool tower pleat rest capsule tomato prism city keysx solar ice jazz'.split(" ");
 const rank=k=>featured.includes(k)?featured.indexOf(k):order.includes(k)?1000+order.indexOf(k):100+edition14.findIndex(s=>s[0]===k);
 return sites.slice().sort((a,b)=>rank(a[0])-rank(b[0]))
}
function openGallery(){
 stopHint13();
 $("#page").style.display="none";currentSite=null;
 gallery.innerHTML=`<div class="gh"><strong>${$(".brand svg").outerHTML.replaceAll("wing","navWing").replaceAll("flight","navFlight")}VietBlock</strong>
 <nav>${gb("reset","LayoutTemplate","Mẫu web")}${gb("headers","PanelTop","Header")}${gb("sections","Layers3","Body")}${gb("footers","PanelBottom","Footer")}${gb("parts","Shapes","Vật liệu")}${gb("motion","Sparkles","Hiệu ứng")}</nav>
 <div class="gap"></div><button data-g="about" aria-haspopup="dialog" aria-label="Giới thiệu" title="Giới thiệu">${glyph17("book")}<span>Giới thiệu</span></button><a class="repo" target="_blank" rel="noopener noreferrer" href="https://github.com/minh-kendo25/VietBlock" aria-label="Tặng sao trên GitHub" title="Tặng sao trên GitHub"><span>GitHub</span>${glyph17("star")}<b data-vb-stars></b></a>${picker16()}
 ${gb("light",dark?"Sun":"Moon","","Đổi giao diện")}${gb("resume","Pencil",p.items.length?"Tiếp tục sửa":"Studio")}</div>
 <div class="shelf">${top13()}<div class="intro"><label>${icon("Search")}<input type="search" placeholder="Tìm mẫu, chủ đề, hiệu ứng…" aria-label="Tìm mẫu"><kbd>/</kbd></label>
 <div class="extras"><select id="gs" aria-label="Phong cách">${options({"":"Phong cách","Tối giản":"Tối giản","Tạp chí":"Tạp chí","Đồ họa":"Đồ họa"},stylePick)}</select>
 ${gb("library","Bookmark","","Chỉ hiện mẫu đã lưu")}${gb("mine10","FolderOpen","Dự án","Thư viện của tôi")}${gb("new","Plus","Trang trắng")}</div></div>
 <div class="filters"><div class="genres13"><div class="genres" id="topics13"> ${["Tất cả",...new Set(sites.map(s=>s[2]))].map((v,i)=>'<button aria-pressed="'+(v===genre)+'" data-genre="'+v+'">'+icon(["Grid2x2","ShoppingBag","MapPin","Aperture","Globe","Zap","Command","Utensils","Heart","GraduationCap","Newspaper","PanelTop","Smartphone","Leaf","TrainFront","Camera","Trophy","Wrench","Shirt","UserRound","Gem","ShoppingBag","Clapperboard","Orbit","Plane","Store","Package"][i]||"Grid2x2")+v+' <small>'+(!i?sites.length:sites.filter(x=>x[2]===v).length)+'</small></button>').join("")}</div>
<button class="more13" aria-expanded="false" aria-controls="topics13">Tất cả chủ đề ${icon("ChevronDown")}</button></div></div>
 <div class="covers" id="templates13" data-order="${genre==="Tất cả"?"random":"fixed"}">${ordered16(displayOrder(),genre).map(([k,n,g,sub,,colors])=>`<article data-key="${k}">
 <button class="poster" data-g="view" aria-label="Xem ${n}"><img loading="lazy" src="${cover21(k)||''}" alt="Mẫu ${n} · ${sub}"><span>${icon("Play")} Xem thử</span></button>
 <div class="meta"><div><b data-name19="${k}">${n}</b><small>${g} <i>${colors.map(c=>'<em style="background:'+c+'"></em>').join("")}</i> ${sub}</small></div>
 ${gb("fav","Bookmark","","Lưu "+n)}${gb("zip","Download","","Tải HTML của "+n)}${gb("edit","Pencil","Sửa","Dùng mẫu "+n)}</div>
 </article>`).join("")}</div>
 <p id="noHits">Chưa có mẫu phù hợp. <button data-g="reset">Xem tất cả</button></p>
 ${tail13()}</div>`;
 gallery.querySelector("[data-g=resume]").id="studio13";
 controls13();localize16(gallery);attachPosters();
 const search=gallery.querySelector("input");
 search.value=term;search.oninput=()=>{term=search.value;filterSites()};
 $("#gs").onchange=e=>{stylePick=e.target.value;filterSites()};
 filterSites();
 if(!gallery.open){gallery.showModal();gallery.focus({preventScroll:true})}
 if(previewKey)gallery.querySelector('[data-key="'+previewKey+'"] .poster')?.focus({preventScroll:true});
 gallery.scrollTop=scrollTopSaved;previewKey="";
}
function filterSites(){stopPoster();sortGrid16(gallery,genre);
 let n=0;
 const synonyms={store:"shop",sale:"shop",book:"phong",camp:"trekking",travel:"du lich",personal:"portfolio",studio:"studio",cv:"portfolio",spa:"nghi"};
 // A language change should not invalidate an existing search.
 const query=norm(term.trim()),parts=query.split(/\s+/),index=query&&searchable19();
 const exactName=query&&index.titles.get(query);
 const categoryQuery=!exactName&&query&&index.groups.get(query);
 for(let site of sites){
 const words=query&&!categoryQuery&&!exactName?index.tokens.get(site[0]):null;
 const visible=(!exactName||site[0]===exactName)&&(!categoryQuery||site[2]===categoryQuery)&&(!savedOnly||faves.has(site[0]))&&(!stylePick||site[6]===stylePick)&&(genre==="Tất cả"||genre===site[2])&&(!words||parts.every(word=>words.some(w=>w.includes(word)||w===synonyms[word]||word.length>4&&word.split("").every((c,i)=>i===0?w.startsWith(c):w.includes(c))&&Math.abs(w.length-word.length)<2)));
 const card=gallery.querySelector('[data-key="'+site[0]+'"]');
 card.hidden=!visible;card.querySelector("[data-g=fav]").setAttribute("aria-pressed",faves.has(site[0]));
 if(visible)n++
 }
 gallery.querySelector("[data-g=library]").setAttribute("aria-pressed",savedOnly);
 $("#noHits").hidden=!!n;
}
function viewSite(k){stopHint13();stopPoster();releaseRibbon19?.();
 scrollTopSaved=gallery.scrollTop;previewKey=k;
 currentSite=makeSite(k);
 gallery.innerHTML=`<div class="gh live">${gb("back","ArrowUp","Kho mẫu")}<strong data-name19="${k}">${currentSite.title}</strong>
 <div class="gap"></div>${gb("desktop","Monitor","","Máy tính")}${gb("tablet","Tablet","","Máy tính bảng")}${gb("width","Smartphone","","Điện thoại")}
 ${gb("expand","Maximize","","Xem toàn màn hình")}${gb("zip","Download","","Tải website")}${gb("edit","Pencil","Dùng mẫu")}</div>
 <div class="liveStage"><iframe sandbox="allow-scripts allow-downloads" title="Xem thử website"></iframe>${gb("shrink","X","","Quay về khung xem thử")}</div>`;
 invite17.check();gallery.querySelector("iframe").srcdoc=website(currentSite);
 gallery.querySelector("button").focus();gallery.scrollTop=0;
}
gallery.oncancel=e=>{e.preventDefault();if(gallery.querySelector(".immersive"))return collapseStage();currentSite?openGallery():gallery.querySelector("[data-g=resume]")?.click()};
function collapseStage(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 gallery.querySelector('.gh.live').inert=false;
 gallery.querySelector(".liveStage")?.classList.remove("immersive");
 gallery.querySelector('[data-g=expand]')?.focus()
}
gallery.onkeydown=e=>{if(e.key==="/"&&!e.target.matches("input")&&!currentSite){e.preventDefault();gallery.querySelector("input").focus()}};
gallery.onclick=async e=>{
 const a=e.target.closest("button");if(!a)return;
 e.stopPropagation();
 const k=a.closest("article")?.dataset.key;
 if(a.dataset.genre){
 genre=a.dataset.genre;gallery.querySelectorAll("[data-genre]").forEach(b=>b.setAttribute("aria-pressed",b===a));filterSites();return
 }
 const action13=a.dataset.g||a.dataset.f13;
 if (DATA.covers21===null && ["view","zip","edit","new","mine10","resume","motion","parts","headers","sections","footers"].includes(action13)) {
   const preview = action13==="view" || action13==="zip";
   if(!await studioMedia(preview ? k : null) || !a.isConnected) return;
 }
 if(Object.hasOwn(guide13,action13)){
 const [title,...paras]=guide13[action13];return show(title,paras.map(v=>'<p>'+v+'</p>').join(''))
 }
 if(action13==="top"){gallery.querySelector("h1").focus({preventScroll:true});gallery.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return}
 switch(action13){
 case "browse13":stopHint13();return browseTemplates13(e.detail===0);
 case "hint13":return hintStudio13(a,e.detail===0);
 case "about":return about16();
 case "headers":case "sections":case "footers":return edgeShelf(["headers","sections","footers"].indexOf(action13));
 case "motion":case "parts":{
  scrollTopSaved=gallery.scrollTop;toStudio();zone=1;chooseTab({sections:2,motion:3,parts:0}[a.dataset.g]);return}
 case "library":savedOnly=!savedOnly;return filterSites();
 case "fav":faves.has(k)?faves.delete(k):faves.add(k);remember("stars",[...faves]);return filterSites();
 case "light":dark=!dark;skin();a.innerHTML=icon(dark?"Sun":"Moon");return;
 case "view":return viewSite(k);
 case "expand":{
   const stage=gallery.querySelector('.liveStage');
   const expand=()=>{stage.classList.add("immersive");stage.previousElementSibling.inert=true};
   if(!stage.requestFullscreen){expand();return}
   stage.requestFullscreen().then(()=>{
     expand();
     document.addEventListener("fullscreenchange",function restore(){
       if(document.fullscreenElement)return;
       document.removeEventListener("fullscreenchange",restore);
       if(stage.isConnected)collapseStage()
     })
   }).catch(expand);
   return
 }
 case "shrink":return collapseStage();
 case "back":return openGallery();
 case "reset":term="";genre="Tất cả";stylePick="";savedOnly=false;scrollTopSaved=0;return openGallery();
 case "width":case "tablet":case "desktop":{
 const fr=gallery.querySelector("iframe");fr.style.maxWidth=({width:"390px",tablet:"768px",desktop:"100%"})[a.dataset.g];
 gallery.querySelectorAll(".gh button").forEach(el=>el.setAttribute("aria-pressed",el===a));return}
 case "zip":{
 const q=currentSite||makeSite(k);
 saveZip({"index.html":website(q),"LICENSES.txt":DATA.licenses},"VietBlock-"+q.title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("Đ","D").replaceAll("đ","d").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"")+".zip");break}
 case "edit":return toStudio(currentSite||makeSite(k));
 case "new":return toStudio(empty());
 case "mine10":toStudio();return vault();
 case "resume":return toStudio();
 }
}
let hoverTimer,posterPreview;
function stopPoster(){clearTimeout(hoverTimer);hoverTimer=0;posterPreview?.remove();posterPreview=null}
function attachPosters(){
 const interactive21=matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
 for(const el of gallery.querySelectorAll(".poster")){
   el.onpointerenter=()=>{
    stopPoster();if(!interactive21.matches)return;
    hoverTimer=setTimeout(()=>{
      if(!interactive21.matches||!el.isConnected||!el.matches(":hover"))return;
      const q=makeSite(el.closest("article").dataset.key);
      for(const x of q.items)if(x.type==="model"){x.type="image";x.src=x.render||x.id;q.files[x.src]=(x.render&&q.files[x.render])||q.poster||DATA.renders[x.sculpt]||DATA.poster;x.sculpt=null;x.motion="float"}
      const iframe=document.createElement("iframe");
      iframe.title=tr16("Xem thử")+" · "+projectLabel19(q);iframe.tabIndex=-1;iframe.setAttribute("aria-hidden","true");iframe.setAttribute("sandbox","allow-scripts");
      iframe.srcdoc=website(q).replace("</body>",()=>"<script>("+previewReel15.toString()+")()</script></body>");
      iframe.style.setProperty("--factor",el.clientWidth/1200);
      el.prepend(iframe);posterPreview=iframe;
    },430)
   };
   el.onpointerleave=stopPoster
 }
 gallery.onscroll=()=>{if(posterPreview||hoverTimer)stopPoster()}
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopPoster()})

function previewReel15(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const hero=document.querySelector('.s14'),keys=hero?.querySelectorAll('[data-select14]');
 const cue=(ms,i)=>setTimeout(()=>keys[i]?.click(),ms);
 let t,delay=500,travel=6400;
 if(hero){
  const is=s=>hero.classList.contains('ctrl-'+s);
  if(is('timeline')){cue(1550,1);cue(2890,2);delay=4380;travel=7500}
  else if(is('slide')){cue(1490,1);cue(3150,2);delay=4710;travel=5340}
  else if(is('point')){cue(1360,2);delay=2740;travel=4700}
  else if(is('step')){cue(1940,1);delay=3580;travel=5600}
  else {cue(1510,1);delay=3010}
 }
 function frame(now){
  t??=now;
  const ratio=Math.min(1,(now-t)/travel);
  scrollTo({top:Math.min(1820,document.documentElement.scrollHeight-innerHeight)*(.5-.5*Math.cos(Math.PI*ratio)),behavior:"instant"});
  if(ratio<1)requestAnimationFrame(frame)
 }
 setTimeout(()=>requestAnimationFrame(frame),delay)
}
