// Only localize a catalogue name when we know its template ID.
// Project data, original page copy, file names and permalinks are independent.
// Build once, on the first query, for both the static and offline galleries.
let index19;
function searchable19(){
 if(index19)return index19;
 const titles=new Map(),groups=new Map(),tokens=new Map();
 const all=k=>dictionary16.get(k)||[k];
 for(const row of sites){
  const [k,n,group,sub,,,style]=row;
  const aliases=names19[k]||[];
  for(const name of [n,...aliases])titles.set(norm(name),k);
  for(const label of all(group))groups.set(norm(label),group);
  const words=[...row,...aliases,...[group,sub,style].flatMap(all)].join(" ");
  tokens.set(k,norm(words).split(/[ ,.®]+/))
 }
 return index19={titles,groups,tokens}
}
function siteName19(k,source){
 const list=Object.hasOwn(names19,k)&&names19[k];
 return list?.[Object.keys(languages16).indexOf(lang16)-1]||source
}
function projectLabel19(q){
 if(q.slug&&sites.some(([k,n])=>q.slug===k&&n===q.title))return siteName19(q.slug,q.title);
 return q.title
}
function catalogText19(el,attr,s){
 if(lang16==="vi")return s;
 if(!attr){
  if(el.dataset?.name19)return siteName19(el.dataset.name19,s);
  if(el.tagName==="OPTION"&&["edgeSite","pickSite","source8","pageKind"].includes(el.parentElement?.id)&&el.value)
   return siteName19(el.value,s);
  if(el.dataset?.explore19){
   const title=siteName19(el.dataset.explore19,s);
   return {en:"Explore "+title,ja:title+"の見どころ",ko:title+" 살펴보기",zh:"探索"+title}[lang16]
  }
 }else if(attr==="title"||attr==="aria-label"||attr==="alt"){
  const k=el.dataset?.cover19||el.closest("article[data-key]")?.dataset.key;
  if(k&&Object.hasOwn(names19,k)){
   const name=siteName19(k,s);
   if(attr==="alt")return name+" · "+tr16("Xem thử");
   const action=el.classList.contains("poster")?"Xem thử":({fav:"Lưu",edit:"Dùng mẫu",zip:"Tải HTML của"})[el.dataset.g];
   if(action)return tr16(action)+" · "+name
  }
 }
 return tr16(s)
}
function catalogTitle19(original){
 if(lang16==="vi")return original;
 const detail=document.querySelector(".rowweb h1[data-name19]");
 if(detail)return siteName19(detail.dataset.name19,detail.textContent)+" · "+tr16("Mẫu web")+" · VietBlock";
 if(document.querySelector("#topics13")&&!document.querySelector("#bar"))return tr16("Mẫu web")+" · VietBlock";
 return tr16(original)
}
