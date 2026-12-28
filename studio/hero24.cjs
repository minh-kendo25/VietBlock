const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=k=>require('url').pathToFileURL(require('path').resolve(k)).href;
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const s=await b.newPage({offline:true,viewport:{width:1440,height:890},reducedMotion:'reduce'}),errors=[];s.setDefaultTimeout(5200);s.setDefaultNavigationTimeout(50000);s.on("pageerror",e=>{errors.push(e.message.slice(0,130));console.log(e.stack.slice(0,170))});s.on("dialog",d=>d.accept());
if(process.argv[2])await s.goto(url(process.argv[2]));else{const html=require('./build.cjs');await s.route("http://studio.localhost/",r=>r.fulfill({contentType:"text/html;charset=utf-8",body:html}));await s.goto("http://studio.localhost/")}await s.waitForSelector('#gallery[open]');
const hint=s.locator('[data-g=hint13]'),browse=s.locator('[data-g=browse13]'),v=fn=>s.evaluate(fn);
await s.evaluate(()=>document.fonts.ready);
assert.equal(await s.locator(".paths13").innerText(),"Chọn mẫu web mà bạn thích, hoặc ghép từng phần theo ý bạn rồi tải về dưới dạng HTML hoặc React.");
await hint.press("Enter");
assert(await v(()=>gallery.open&&document.activeElement.id==="studio13"&&!gallery.querySelector(".spark13 i")&&gallery.querySelector("#studio13").getAnimations().length>0));
await browse.press("Enter");
const view=()=>v(()=>{const r=gallery.querySelector(".covers article:not([hidden]) .poster")?.getBoundingClientRect()||gallery.querySelector("#noHits").getBoundingClientRect();return [gallery.scrollTop,Math.round(r.top),Math.round(gallery.querySelector(".gh").getBoundingClientRect().bottom),document.activeElement.className]});
const first=await view();console.log("Reduced motion + keyboard",first);assert(first[0]>0&&first[1]>=first[2]&&first[3]==="poster");
await v(()=>gallery.scrollTop=0);
await s.fill(".intro input","XYZ_Not_Found_404");
await browse.press("Enter");
assert(await v(()=>document.activeElement.closest("#noHits")!==null&&document.querySelector(".intro input").value==="XYZ_Not_Found_404"));
await s.click('#noHits button');
await s.emulateMedia({reducedMotion:"no-preference"});
for(const [w,h] of [[1440,890],[390,802],[320,676],[768,910]]){
 await s.setViewportSize({width:w,height:h});await v(()=>gallery.scrollTop=0);await s.waitForTimeout(110);
 await hint.click();
 const paths=await v(()=>{
  const btn=gallery.querySelector("#studio13"),r=btn.getBoundingClientRect(),dots=gallery.querySelectorAll(".spark13 i"),dot=dots[dots.length-1];
  const ms=dot.getAnimations()[0].effect.getTiming().duration;
  for(const el of [...gallery.querySelectorAll(".spark13 *"),btn])for(const a of el.getAnimations()){a.pause();a.currentTime=ms*.48}
  const css=getComputedStyle(gallery.querySelector(".paths13 button"));
  return [r.left+r.width/2,r.top+r.height/2,ms,dots.length,gallery.scrollWidth-gallery.clientWidth,css.color,css.fontSize,getComputedStyle(gallery.querySelector(".paths13")).fontSize]
 });
 console.log("flight",w,paths);
 assert(paths[3]===9&&paths[4]<2&&parseFloat(paths[6])>parseFloat(paths[7]));
 if(!process.argv[2]&&[1440,390].includes(w))await s.screenshot({path:"lead-"+w+"-24.jpg",clip:{x:0,y:0,width:w,height:Math.min(460,h)},type:"jpeg",quality:89});
 const m=await s.evaluate(ms=>{
  const dot=gallery.querySelector(".spark13 i:last-of-type"),btn=gallery.querySelector("#studio13");
  dot.getAnimations()[0].currentTime=ms-1;
  const r=dot.getBoundingClientRect();
  for(const a of btn.getAnimations())a.currentTime=ms+261;
  const br=btn.getBoundingClientRect();
  return [r.left+r.width/2,r.top+r.height/2,br.y+br.height/2,gallery.open]
 },paths[2]);
 assert(Math.abs(m[0]-paths[0])<2&&Math.abs(m[1]-paths[1])<2&&m[2]<paths[1]-2&&m[3]);
 await hint.click();assert.equal(await s.locator(".spark13").count(),1);
 await browse.click();await s.waitForTimeout(650);
 const r=await view();console.log("at templates",w,r);assert(r[0]>0&&r[1]>=r[2]&&r[1]<h*.72);
 assert.equal(await s.locator('.spark13').count(),0);
}
await v(()=>gallery.scrollTop=0);await s.emulateMedia({reducedMotion:"reduce"});
await s.setViewportSize({width:390,height:810});
for(const l of ["ja","ko","zh","en","vi"]){
 await s.click('#gallery button.lang16'); await s.click('#locales18 [data-locale="'+l+'"]');await s.waitForFunction(l=>lang16===l,l);
 console.log(l,await browse.innerText(),await hint.innerText());assert.equal(await s.locator('.paths13 button').count(),2);
 assert(await v(()=>{const p=document.querySelector('.paths13');return p.clientWidth>=p.scrollWidth-1&&gallery.clientWidth>=gallery.scrollWidth-1}));
}
await s.click('[data-g="light"]');await s.emulateMedia({reducedMotion:'no-preference'});await hint.click();
await s.waitForSelector(".spark13",{state:"detached",timeout:3800});
assert(await v(()=>gallery.open&&document.querySelector('#studio13').getAnimations().length===0));
await hint.click();await s.click("#studio13");assert(await v(()=>!gallery.open&&!document.querySelector(".spark13")));
await v(()=>{p.items.push(create(parts22[0],0,0,0));openGallery()});assert.equal(await s.getAttribute("#studio13","title"),"Tiếp tục sửa");
await hint.press("Enter");assert(await v(()=>gallery.open&&document.activeElement.id==="studio13"));console.log("Light, cleanup + resume OK");
assert.deepEqual(errors,[])}finally{await b.close()}})().catch(e=>{console.log(e.stack.slice(0,760));process.exitCode=1})
