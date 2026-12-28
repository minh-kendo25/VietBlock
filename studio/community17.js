const repo17="https://github.com/minh-kendo25/VietBlock";
const profile17="https://github.com/minh-kendo25";
const creator17="data:image/jpeg;base64,__PORTRAIT__";
const snapshot17=__SNAPSHOT__;
const uiWords17=`
VietBlock là kho website mẫu mã nguồn mở. Dùng cả trang hoặc ghép từng phần theo ý bạn.|VietBlock is an open-source template library. Use a full page or combine sections from different designs.|VietBlock はオープンソースのサイト集です。ページ全体を使うことも、必要なパーツだけを選んで組み合わせることもできます。|VietBlock은 오픈 소스 웹사이트 템플릿 모음입니다. 페이지 전체를 쓰거나 필요한 섹션만 골라 조합해 보세요.|VietBlock 是一个开源网站模板库。你可以使用整个页面，也可以挑选喜欢的版块自由组合。
Chỉnh chữ, màu và hiệu ứng trong Studio, rồi tải HTML, React hoặc sao chép prompt cho AI.|Edit text, colors and motion in Studio. Download HTML or React, or copy an AI prompt.|画面サイズを変えてプレビューし、Studio で文字・色・動きを調整。HTML や React のダウンロード、AI プロンプトのコピーもできます。|다양한 화면 크기로 미리 보고 Studio에서 글자와 색상, 움직임을 조정하세요. HTML이나 React로 다운로드하거나 AI 프롬프트를 복사할 수 있어요.|预览各种屏幕尺寸，在 Studio 调整文字、颜色和动效，然后下载 HTML 或 React 项目，或复制 AI 提示词。
Block gốc|Source blocks|元ブロック|원본 블록|原始区块
Tác giả và người duy trì|Creator & maintainer|制作者・メンテナー|제작 및 유지 관리|作者与维护者
Hồ sơ GitHub|GitHub profile|GitHub プロフィール|GitHub 프로필|GitHub 个人主页
Bạn thích VietBlock chứ?|Enjoying VietBlock?|VietBlock はいかがですか？|VietBlock이 마음에 드세요?|喜欢 VietBlock 吗？
Nếu tìm được mẫu ưng ý, bạn tặng mình một sao trên GitHub nhé!|If you found a template you like, a star on GitHub would mean a lot to me.|気に入ったテンプレートがあれば、GitHub でスターを付けていただけるとうれしいです。|마음에 드는 템플릿을 찾으셨다면 GitHub에서 스타를 눌러 주세요!|如果找到了喜欢的模板，欢迎在 GitHub 上点个星支持我！
Để sau|Maybe later|あとで|다음에|稍后再说
Mở GitHub|Open GitHub|GitHub を開く|GitHub 열기|打开 GitHub
Số sao đã lưu|Saved star count|保存済みのスター数|저장된 스타 수|已保存的星标数
`;
for(const line of uiWords17.trim().split(/\r?\n/)){const values=line.split("|");dictionary16.set(values[0],values)}
function glyph17(name){
 const paths={
  book:"M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  arrow:"M5.5 18.5 18.5 5.5M6 5.5h12.5V18",
  code:"m6 7-5 5 5 5m12-10 5 5-5 5M14.5 4l-5 16",
  star:"m12 2 3 6.5 7.2 1-5.2 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5.2-5 7.2-1Z",
  world:"M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0m0 0h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
  close:"m6 6 12 12M6 18 18 6",
  language:"M2 5h12M8 2v3M4 8c1 3 4 6 7 7M12 5c-1 5-5 9-9 11m9 6 5-12 5 12m-8-4h6"
 };
 return '<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
}
const counts17=(()=>{
 const key="vb.github.VietBlock.v1",local=location.protocol==="file:";
 let current=snapshot17,pending=false,checked=0;
 function accept(v){return v&&Number.isSafeInteger(v.stars)&&v.stars>=0&&Number.isSafeInteger(v.at)&&v.at>0&&v.at<=Date.now()+60000}
 function paint(){
  document.querySelectorAll("[data-vb-stars]").forEach(el=>{
   const label=current.stars.toLocaleString(lang16);
   if(el.textContent!==label)el.textContent=label;
   el.title=(local||Date.now()-current.at>900000)?tr16("Số sao đã lưu")+" · "+new Date(current.at).toLocaleString(lang16):"GitHub";
  })
 }
 async function sync(){
  if(local||document.hidden||pending||!document.querySelector(".gh .repo"))return;
  try{const cached=JSON.parse(localStorage.getItem(key));if(accept(cached)&&cached.at>=current.at){current=cached;paint();if(Date.now()-current.at<900000)return}}catch{}
  if(Date.now()-checked<300000)return;
  pending=true;checked=Date.now();
  const controller=new AbortController(),t=setTimeout(()=>controller.abort(),5500);
  try{
   const res=await fetch("https://api.github.com/repos/minh-kendo25/VietBlock",{credentials:"omit",referrerPolicy:"no-referrer",signal:controller.signal});
   if(!res.ok)return;
   const info=await res.json(),entry={stars:info.stargazers_count,at:Date.now()};
   if(info.full_name!=="minh-kendo25/VietBlock"||info.private!==false||!accept(entry))return;
   current=entry;paint();try{localStorage.setItem(key,JSON.stringify(entry))}catch{}
  }catch{}finally{clearTimeout(t);pending=false}
 }
 if(!local)window.addEventListener("focus",sync);
 return {paint,sync}
})();
function profileArt17(){
 const deck=Array.from({length:63},(_,i)=>{
  const u=i/62,x=-28+480*u,y=70+30*Math.sin(6.25*u-.9),angle=-42+128*u+23*Math.sin(6.28*u);
  return '<rect transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+angle.toFixed(1)+')" x="-51" y="-73" width="102" height="146" rx="7" fill="hsl('+(8+24*u*u)+' 100% '+(52+16*u)+'%)" stroke="#54210d" stroke-width="1.1"/>'
 }).join("");
 return '<div class="art17" aria-hidden="true"><svg viewBox="0 0 410 155" preserveAspectRatio="xMidYMid slice"><g>'+deck+'</g></svg></div>'
}
function about16(){
 const d=document.createElement("dialog");d.className="about16";d.setAttribute("aria-labelledby","about-title16");
 const logo=(document.querySelector(".gh strong svg")?.outerHTML||"").replace(/>\s+</g,"><").replaceAll("navWing","aboutWing").replaceAll("navFlight","aboutFlight");
 const count=new Set(sites.map(v=>v[2])).size;
 const link=(href,icon,label)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${glyph17(icon)}<span>${label}</span>${glyph17("arrow")}</a>`;
 d.innerHTML=`<button class="close16" aria-label="Đóng" autofocus>${glyph17("close")}</button>
 <div class="aboutGrid16"><section class="story16"><h2 id="about-title16">${logo}<span>Về VietBlock</span></h2>
 <p>VietBlock là kho website mẫu mã nguồn mở. Dùng cả trang hoặc ghép từng phần theo ý bạn.</p>
 <p>Chỉnh chữ, màu và hiệu ứng trong Studio, rồi tải HTML, React hoặc sao chép prompt cho AI.</p>
 <dl><div><dt>${sites.length}</dt><dd>Mẫu web</dd></div><div><dt>${blockTotal17}</dt><dd>Block gốc</dd></div><div><dt>${count}</dt><dd>Chủ đề</dd></div></dl>
 <a class="star16" aria-label="Tặng sao trên GitHub" href="${repo17}" target="_blank" rel="noopener noreferrer">${glyph17('star')}VietBlock · <b data-vb-stars></b>${glyph17('arrow')}</a></section>
 <section class="author17">${profileArt17()}<div class="bio17"><img width="94" height="94" src="${creator17}" alt="">
 <small>Tác giả và người duy trì</small><h3>Pham Hoang Bao Minh</h3><a href="${profile17}" target="_blank" rel="noopener noreferrer">@minh-kendo25</a>
 <div class="links17">${link("https://theoceandev.com/","world","The Ocean Dev")}${link(profile17,"code","Hồ sơ GitHub")}</div></div></section></div>`;
 d.querySelector("button").onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=()=>{d.remove();invite17.check()};document.body.append(d);localize16(d);counts17.paint();d.showModal()
}
function jewel17(){
 const points="32,3 41,21 61,24 46,39 50,60 32,50 14,60 18,39 3,24 23,21".split(" ");
 const colors=["#ff9626","#ffe28c","#ff7b13","#dc4106","#ffb13b","#fff1a9","#f76105","#ffbc3d","#fff6cc","#ffd668"];
 return `<svg class="starGem" viewBox="0 0 64 68" aria-hidden="true"><polygon points="${points.join(" ")}" transform="translate(0,4)" fill="#b33b04" stroke="#b33b04" stroke-width="3" stroke-linejoin="round"/><polygon points="${points.join(" ")}" fill="#ffbb35" stroke="#ffcd6a" stroke-width="3" stroke-linejoin="round"/>${points.map((pt,i)=>'<polygon points="'+pt+' '+points[(i+1)%10]+' 32,33" fill="'+colors[i]+'"/>').join("")}</svg>`
}
