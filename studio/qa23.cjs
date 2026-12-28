const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=k=>require('url').pathToFileURL(require('path').resolve(k)).href;
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const s=await b.newPage({offline:true,viewport:{width:1440,height:890},reducedMotion:'reduce'}),errors=[];s.setDefaultTimeout(5200);s.setDefaultNavigationTimeout(50000);s.on("pageerror",e=>{errors.push(e.message.slice(0,130));console.log(e.stack.slice(0,170))});s.on("dialog",d=>d.accept());
if(process.argv[2])await s.goto(url(process.argv[2]));else{const html=require('./build.cjs');await s.route("http://studio.localhost/",r=>r.fulfill({contentType:"text/html;charset=utf-8",body:html}));await s.goto("http://studio.localhost/")}await s.waitForSelector('#gallery[open]');
const val=f=>s.evaluate(f),click=k=>s.locator(k).first().click(),press=k=>s.keyboard.press(k);
const metrics=await val(()=>[sites.length,new Set(sites.map(a=>a[2])).size,Math.min(...Object.values(Object.groupBy(sites,a=>a[2])).map(g=>g.length)),Object.keys(motions).length,Object.keys(DATA.sources).length,DATA.parts.length,...zones.map((_,i)=>parts22.filter(v=>v.area===i).length)]);
console.log('Templates, topics, minimum, motions, sources, variants, H/B/F',metrics.join(' '));
assert.deepEqual(metrics,[130,26,5,28,483,2813,12,24,12]);
await val(()=>{toStudio(empty());chooseTab(0)});
await click('.launch23');
const stage=s.locator(".stage23");
await click('[data-hold23="1"]');await click(".mix23");
assert.equal(await s.inputValue("#unit23-1"),"sun23");
assert.notEqual(await s.inputValue("#unit23-0"),"nav23");
await click('[data-hold23="1"]');await s.selectOption("#recipe23","0");
await stage.locator("input[type=range]").press("Home");
assert.equal(await stage.locator("output").first().textContent(),"00:00");
await s.selectOption("#unit23-1","compare23");
const split=stage.locator(".scene23"),rc=await split.boundingBox();
await s.mouse.move(rc.x+rc.width*.45,rc.y+rc.height*.5);await s.mouse.down();await s.mouse.move(rc.x+rc.width*.8,rc.y+rc.height*.5,{steps:5});await s.mouse.up();
assert.equal(await stage.locator("input").inputValue(),"80");
await stage.locator("input").press("ArrowLeft");assert.equal(await stage.locator("input").inputValue(),"79");
await s.selectOption("#unit23-1","pixels23");
await click(".stage23 [data-b23=clear]");
const grid=stage.locator(".pixelGrid23"),g=await grid.boundingBox();
await s.mouse.move(g.x+g.width*.06,g.y+g.height*.06);await s.mouse.down();
await s.mouse.move(g.x+g.width*.94,g.y+g.height*.94,{steps:3});await s.mouse.up();
assert.equal(await grid.locator('[aria-pressed=true]').count(),8);
await grid.locator("button").first().click();
assert.equal(await grid.locator('[aria-pressed=true]').count(),7);
await click('[data-device23="2"]');
assert.equal(await stage.locator(".web").evaluate(v=>v.clientWidth),390);
await click('[data-layout23="2"]');await click('[data-ink23="3"]');
await s.selectOption('#unit23-1','seats23');await s.fill('#title23','KINEMA');
await stage.locator("[data-b23='1']").click();assert.equal(await stage.locator("output").textContent(),"36");
await click("#apply23");
assert.deepEqual(await val(()=>[validate(p).title,p.sections[0].bg,tab]),["KINEMA","#102f29",1]);
const key=await val(()=>p.items.find(a=>a.widget22==="seats23").id),eye='[data-eye23="'+key+'"]',row='[data-layer22="'+key+'"]';
await s.fill(".rowFind22 input","rap");await click(eye);
assert.equal(await s.locator("#page .seats23").count(),0);assert.equal(await s.inputValue(".rowFind22 input"),"rap");
await s.fill(".rowFind22 input","");await click(row+" [data-focus]");
await click("#properties [data-eye23]");assert.equal(await s.locator("#page .seats23").count(),1);
await s.locator(row+" [data-focus]").press("Alt+ArrowUp");
assert.equal(await val(()=>p.items.filter(x=>x.zone===1).at(-1).id),key);
await press("Control+z");assert.notEqual(await val(()=>p.items.filter(x=>x.zone===1).at(-1).id),key);
await s.locator(row).dragTo(s.locator(".layer22").first(),{targetPosition:{x:11,y:4}});
assert.equal(await val(()=>p.items.filter(x=>x.zone===1).at(-1).id),key);
await click(eye);await click('[data-do=preview]');
const fr=s.frameLocator("#modal iframe");
await fr.locator("main .unit22").first().waitFor();
assert.equal(await fr.locator(".seats23").count(),0);
await click("#modal [data-do=dismiss]");await press("Control+z");
assert.equal(await s.locator("#page .seats23").count(),1);
console.log('Mix, preview, layer hide / show, keyboard, drag, undo OK');
await press("Control+k");await s.fill("#seek22","ghep nhanh");await s.press("#seek22","Enter");
await s.waitForTimeout(120);await click('.mix23');await s.fill('#title23','NEW WORLD');
await s.selectOption('#unit23-1','pixels23');await s.selectOption('#unit23-2','vcard23');
await click('#apply23');
assert.deepEqual(await val(()=>[validate(p).title,p.pages[0].title,p.homeId===p.pages[0].pageId]),["NEW WORLD","KINEMA",true]);
await click('[data-do=preview]');await fr.locator(".pixel23").waitFor();
const cells=fr.locator(".pixelGrid23 button");await cells.first().press("ArrowRight");
assert(await cells.nth(1).evaluate(v=>document.activeElement===v));
const state=await cells.nth(1).getAttribute("aria-pressed");await press("Enter");assert.notEqual(await cells.nth(1).getAttribute("aria-pressed"),state);
await click("#modal [data-do=dismiss]");
const stats=await val(()=>{
 const html=website(p),plain=website(empty());
 const temp=document.createElement("iframe");temp.id="actual23";temp.srcdoc=html;document.body.append(temp);
 return [html.includes("function start23"),plain.includes("function start23"),DATA.runtime.length+DATA.css.length-module23(DATA.runtime+DATA.css,empty()).length]
});
assert.deepEqual(stats.slice(0,2),[true,false]);
await s.frameLocator("#actual23").locator("main .seats23").waitFor({state:'attached'});
console.log('Multiple pages, preview vs home page, pixel editor and standalone OK. Optional characters omitted',stats[2]);
await val(()=>$("#actual23").remove());
const result23=await val(async()=>{
 let payload;const backup=saveZip;
 try{saveZip=files=>payload=files;await output("react")}finally{saveZip=backup}
 const href=URL.createObjectURL(new Blob([payload["runtime.js"]],{type:"text/javascript"}));
 const root=document.createElement("main");root.className="web";document.body.append(root);
 const q=JSON.parse(payload["project.json"]);
 let stop;
 try{
  const {mountBook}=await import(href);
  stop=mountBook(root,q,{eco:true});
  const first=root.querySelector(".seats23 [data-b23='1']");
  first.click();
  const amount=root.querySelector(".seats23 output").textContent;stop();
  q.homeId=q.pageId;stop=mountBook(root,q,{eco:true});
  root.querySelector(".pixel23 [data-b23='clear']").click();
  root.querySelector(".pixelGrid23 button").click();
  return [amount,root.querySelectorAll(".pixelGrid23 [aria-pressed=true]").length,payload["style.css"].includes(".seatGrid23")]
 }finally{stop?.();root.remove();URL.revokeObjectURL(href)}
});
assert.deepEqual(result23,["36",1,true]);
console.log("New blocks in React export runtime on both pages OK");
await s.setViewportSize({width:390,height:760});
await val(()=>compose23());await s.waitForTimeout(130);
await click("[data-expand23]");assert(await val(()=>modal.classList.contains("zoom23")));await click("[data-expand23]");
assert(await val(()=>modal.clientWidth>=modal.scrollWidth-1&&$("#apply23").getBoundingClientRect().bottom<=innerHeight));
await click('#modal [data-do=dismiss]');
await s.setViewportSize({width:1320,height:820});
const result=await val(async()=>{
 await document.fonts.ready;
 const bad=[];let total=0;
 for(const lang of ["en","ja","zh","ko","vi"]){
  active21=lang16=lang;
  for(const [body,name,header,footer,palette] of recipes23){
   for(let v=0;v<3;v++){
    const q=show21(validate(project23([header,body,footer],name,palette,v)),true);
    for(let b=0;b<3;b++){
     const l=layout(q,b);total++;
     for(const x of q.items){
      const r=l.boxes[x.id];
      if(r.x<0||r.x+r.w>l.width||r.y<0||r.y+r.h>l.heights[x.zone])bad.push([lang,name,x.name,b,v]);
     }
    }
   }
  }
 }
 return [total,bad]
});
assert.deepEqual(result[1],[]);console.log("Responsive layout checks",result[0]);
await val(()=>wide22());await s.waitForTimeout(160);
const active=await s.locator("#wall22 .unit22").count();
console.log("Live slots at open",active,"/ 48");assert(active>0&&active<48);
assert.deepEqual(errors,[])}finally{await b.close()}})().catch(e=>{console.log(e.stack.slice(0,760));process.exitCode=1})
