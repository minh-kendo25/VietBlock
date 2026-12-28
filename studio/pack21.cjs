const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').trim(),load=f=>JSON.parse(read(f)),key=v=>v.trim().replace(/\s+/g,' ').normalize().toLowerCase();
const names=new Function(read('names19.js')+';return names19')(), words=new Function(read('words16.js')+';return words16')();
const table=Object.create(null), put=(k,arr)=>{if(arr?.length===4&&arr.every(v=>typeof v==='string'&&v.length))table[key(k)]=arr};
for(const row of words.split(/\r?\n/)){const [k,...a]=row.split('|');put(k,a)}
for(const f of ['copy52-21','copyExtra-21','copyMotion-21','copy14-21','fix21'])if(fs.existsSync(f+'.json'))for(const [k,a] of Object.entries(load(f+'.json')))put(k,a);
const catalog=load('catalog14.json');
if(fs.existsSync('last21.txt')){
 const lines=read('last21.txt').split(/\r?\n/);
 for(let i=0;i<lines.length;i+=5){
 const {h,hint,o,r,title,body}=catalog[lines[i]],rows=lines.slice(i+1,i+5).map(s=>s.split('|'));
 if(rows.length!==4||rows.some(r=>r.length!==10))throw Error('bad translations '+lines[i]);
 [h,hint,...o,...r,title,body].forEach((v,j)=>put(v,rows.map(r=>r[j])))
 }
}
for(const {id,name} of load('lp21.json'))put(name,names[id]);
for(const [id,d] of Object.entries(catalog))put(d.n,names[id]);
const missing=new Set();
for(const d of Object.values(catalog))for(const v of [d.n,d.g,d.t,d.h,d.hint,...d.o,...d.r,d.body,d.title])if(!table[key(v)]&&/[À-ỹ]/.test(v))missing.add(v);
if(require.main===module)console.log(Object.keys(table).length,missing.size,[...missing].filter(k=>k.length<32).join(' / '));
module.exports=table;
