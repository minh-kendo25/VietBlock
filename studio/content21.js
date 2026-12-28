// Render authored copy without rewriting saved projects or touching a user's edits.
const lexicon21=/*copy21*/{};
let active21=/*locale21*/"vi";
const key21=s=>s.trim().replace(/\s+/gu," ").normalize().toLowerCase();
function text21(s){
 if(active21==="vi"||typeof s!=="string"||!s.trim()||!/\p{L}/u.test(s))return s;
 const key=key21(s),v=Object.hasOwn(lexicon21,key)&&lexicon21[key];
 if(v){
  let t=typeof v==="string"?v:v[["en","ja","ko","zh"].indexOf(active21)];
  if(!t)return s;
  if(s===s.toUpperCase()&&s!==s.toLowerCase())t=t.toUpperCase();
  return s.replace(s.trim(),()=>t.trim());
 }
 const pre=s.match(/^(Trạm|Ghế|Bớt|Thêm) (.*[^↑↓↗↘])$/u);
 if(pre)return text21(pre[1])+" "+text21(pre[2]);
 const sold=s.match(/^([A-Z]\d+|×) (đã hết)$/iu);
 if(sold)return sold[1]+" "+text21(sold[2]);
 if(/\d\s*đ(?=\s|$)/u.test(s))return text21(s.replace(/(\d)\s*đ(?=\s|$)/gu,"$1 ₫"));
 const beat=s.match(/^Nhịp (\d+) trên (\d+)$/);
 if(beat)return text21("Chu kỳ")+" "+beat[1]+"/"+beat[2];
 if(/^\d+\s+TÚ XƯƠNG$/u.test(s))return s.replace("TÚ XƯƠNG",text21("TÚ XƯƠNG"));
 if(/^Tổng\s+\d/.test(s))return text21("Tổng")+" "+s.slice(4).trimStart();
 if(/\s\+\s/.test(s))return s.split(/\s\+\s/).map(text21).join(" + ");
 if(/^(Đi|Từ) [\p{L} ]+$/u.test(s))return text21(s.split(" ")[0])+" "+text21(s.slice(s.indexOf(" ")+1));
 if(s.endsWith("× Đã hết"))return text21(s.slice(0,-8))+"× "+text21("Đã hết");
 const ornaments=s.match(/^([\s✳◐◉◆▰✚▥◈✦→←↑↓↗↘]*)(.+?)([\s✳✈◐◆▰↗↘↑↓←→·:…®]*)$/su);
 if(ornaments&&(ornaments[1]||ornaments[3]))return ornaments[1]+text21(ornaments[2])+ornaments[3];
 if(/[\n|]/.test(s))return s.split('\n').map(row=>{
  const i=row.indexOf('|');return i<0?text21(row):text21(row.slice(0,i))+row.slice(i)
 }).join('\n');
 if(/\s+[·•/]\s+/.test(s))return s.split(/(\s+[·•/]\s+)/).map((a,i)=>i%2?a:text21(a)).join("");
 const counter=s.match(/^([^\p{L}]*)([\p{L}].*?)([\s:·/0-9.,%₫+–−-]*)$/u);
 if(counter&&(counter[1]||counter[3]))return counter[1]+text21(counter[2])+counter[3];
 return s
}
function record21(k){
 const d=db14[k];if(!d||d.mapped21||active21==="vi")return d;
 return {...d,n:text21(d.n),g:text21(d.g),h:text21(d.h),hint:text21(d.hint),t:text21(d.t),o:d.o.map(text21),r:d.r.map(text21),title:text21(d.title),body:text21(d.body)}
}
function widgetLabel22(x){
 if(!x.original21||active21==="vi")return x.text;
 const defaults=x.original21.split("\n");
 return x.text.split("\n").map((v,i)=>v===defaults[i]?(typeof tr16==="function"?tr16(v):text21(v)):v).join("\n")
}
function label21(x){
 if(x.copy23&&x.text===x.original21&&typeof tr16==="function"){
  const m=x.text.match(/^(№ \d+    \/    )?(.+?)(   ↘)?$/);
  if(m)return (m[1]||"")+tr16(m[2])+(m[3]||"")
 }
 if(x.widget22)return widgetLabel22(x);
 return x.original21&&x.text===x.original21?text21(x.text):x.text
}
function layer21(x){
 if(x.rows9&&x.rowSource21){
  const d=dataRows(x.panel);
  if(d)x={...x,rows9:x.rows9.map((row,i)=>row.map((v,j)=>x.rowSource21[i]?.[j]===v?d[i][j]:v))}
 }
 if(x.labels9?.length&&x.labelSource21)x={...x,labels9:x.labels9.map(([key,value],i)=>[text21(x.labelSource21[i]||key),value])};
 if(!x.template21||active21==="vi")return x;
 const text=label21(x),name=x.widget22&&typeof tr16==="function"?tr16(x.name):x.text&&x.text.startsWith(x.name)&&x.text===x.original21?text.slice(0,40):text21(x.name);
 if(x.text==="DRIFT 01"&&["ja","ko"].includes(active21)&&x.over?.[2]?.size===77)
  return {...x,text,name,over:{...x.over,2:{...x.over[2],size:60}}};
 return {...x,text,name}
}
function show21(q,exporting=false){
 const out={...q,items:q.items.map(x=>{
  const a=layer21(x);if(!exporting)return a;
  const {original21,template21,rowSource21,labelSource21,...item}=a;return item
 })};
 if(q.template21){
  if(q.title===q.template21.title)out.title=text21(q.title);
  if(q.description===q.template21.description){
   const d=record21(q.slug);
   out.description=d?d.hint+". "+d.body:text21(q.description)
  }
 }
 if(exporting)delete out.template21;
 if(q.pages)out.pages=q.pages.map(a=>show21(a,exporting));
 return out
}
// Localize just the built-in widget's captions and accessible labels, including later states.
function tree21(root,x={},watch=false){
 if(active21==='vi'||x.panel?.startsWith('ex')&&Object.hasOwn(db14,x.panel.slice(2)))return;
 const protectedValues=new Set([...(x.rows9||[]).flat(),...(x.labels9||[]).map(a=>a[1])]);
 const attrs=["aria-label","aria-valuetext","alt","title","placeholder"];
 const seen=new WeakMap();
 function apply(n){
  if(n.nodeType===3){
   if(n.data===seen.get(n)||protectedValues.has(n.data.trim())||n.parentElement?.closest("script,style,textarea,[contenteditable=true]"))return;
   const t=text21(n.data);
   if(t!==n.data){seen.set(n,t);n.data=t}
  }else if(n.nodeType===1){
   for(const k of attrs)if(n.hasAttribute(k)){
    const s=n.getAttribute(k),t=text21(s);if(s!==t)n.setAttribute(k,t)
   }
  }
 }
 function scan(node){
  apply(node);if(node.nodeType!==1)return;
  const w=document.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
  while(w.nextNode())apply(w.currentNode)
 }
 scan(root);
 if(!watch)return;
 const observer=new MutationObserver(rs=>{
  for(const r of rs)if(r.type==='childList'){for(const n of r.addedNodes)scan(n)}else apply(r.target)
 });
 observer.observe(root,{childList:true,subtree:true,characterData:true,attributeFilter:attrs});
 return ()=>observer.disconnect()
}
