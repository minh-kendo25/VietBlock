const edition14=Object.entries(db14).map(([key,d])=>[key,d.n,d.g,d.t,[d.hint,d.h,d.title,...d.o].join(' '),d.p,[0,1,4,7,8,11,13,14].includes(d.l)?"Tạp chí":[3,10,12,16].includes(d.l)?"Tối giản":"Đồ họa"]);
sites.push(...edition14);
function make14(key,{p,base,ink,hot,part,put,start,head,tagln,line,mid,end,ser,rev}){
 const d=db14[key],group=edition14.filter(z=>z[2]===d.g),idx=group.findIndex(z=>z[0]===key);
 const shape=(bg,d,m,o={})=>put("",d,m,{name:"Mảng màu",type:"shape",auto:false,bg,...o});
 const style=(group[0][0].length+idx)%6, serif=[0,1,7,9,13,14].includes(d.l),font=serif?ser:{};
 const mail="mailto:"+key+"@example.com",center=[0,2,5,9,14].includes(d.l),reverse=[6,10,15,16].includes(d.l);
 const fg=reverse?base:ink,bg=reverse?ink:base;
 p.description=d.hint+'. '+d.body;
 start(0,78,62,bg);
 const brand=(center?'':reverse?'▰  ':'')+d.n;
 put(brand,center?[358,3,484,72,28]:[35,3,468,72,27],[15,2,193,58,d.n.length>12?16:18],{fg,...font,weight:800,tracking:-.04,align:center?'center':'left',href:"#header"});
 const jump=put(['Đọc thêm','Ghi chú','Chi tiết','Câu chuyện','Chỉ mục','Thông tin'][style]+" ↓",center?[39,6,245,66,16]:[643,6,275,66,16],[207,4,103,54,13],{fg,hover:'lift',align:center?'left':'right',weight:600});
 put("Liên hệ ↗",[960,6,201,66,16],[305,4,71,54,13],{fg,...end,href:mail,hover:'lift',weight:600});
 start(1,0,0);part(d.t,674,648);
 const x=put("",[0,0,1200,674],[0,0,390,648],{name:d.t,role:"panel",type:"shape",panel:"ex"+key,auto:false,full:true});
 const image=key==="noir"?DATA.pics.sea:DATA.pics[key];if(image){x.src=x.id;p.files[x.id]=image}
 // Match the rhythm of the illustration in the typography below it.
 const scores=[
  ['iris','rise','wipe','swing','split','pool reef lensx atom rest pin tree solar stars pearl tea emerald'],
  ['pan','wipe','split','pan','rise','city sprint bike busx route tape windx cases seats tower wing trace'],
  ['curtain','split','pan','wipe','swing','jazz pleat inn printx palettex camera concrete noir carve keysx'],
  ['swing','rise','swing','iris','rise','bag fruit eggs dice puzzle paws ice onigiri mailx circus cutbar'],
  ['split','pan','iris','split','wipe','devx fastpay prism silver locker vaultx capsule watchx kana'],
  ['rise','iris','rise','pan','curtain','rice snow launch mars grain steps port tent puff amber swim'],
  ['wipe','curtain','pan','rise','split','lamp tomato denim cans chain laundry notes mix ferry court curve']
 ];
 const score=scores.find(r=>r[5].split(' ').includes(key))||scores[6];
 const opts={level:1,reveal:score[0],...font};
 const desc=d.body;
 const bandBg=style%2?ink:base,tone=style%2?base:ink;
 jump.href=part(d.title,style===4?518:424,414,bandBg);
 const H=(dsk,mob,custom={})=>head(d.title,dsk,mob,{fg:tone,...opts,...custom});
 const P=(dsk,mob,custom={})=>put(desc,dsk,mob,{fg:tone,...rev,reveal:score[1],...custom});
 switch(style){
 case 0:case 1:
 tagln(d.g.toUpperCase(),[39,27,723,47,17],[21,18,341,34,13],{fg:tone});
 H([36,92,576,265,64],[19,57,351,125,36]);
 P([690,91,460,264,21],[21,188,343,195,17]);break;
 case 2:case 3:
 H([61,46,1078,150,60],[17,22,356,146,37],mid);
 P([225,191,750,186,23],[30,178,330,211,17],mid);break;
 case 4:case 5:
 shape(hot,[43,43,19,308],[17,28,7,348]);
 H([92,36,1050,176,65],[39,21,335,156,36]);
 P([93,204,782,191,23],[39,182,329,202,17]);break
 }
 const layout=idx%4,rows=layout===1||layout===3;
 part(d.t+" · Chi tiết",rows?471:341,465,base);
 d.o.forEach((label,j)=>{
 const left=40+379*j,top=19+141*j,y=13+147*j;
 shape(ink,rows?[40,top,1120,1]:[left,19,350,1],[20,y,350,1],{opacity:52});
 if(layout===2)shape(ink,[left,37,349,265],[21,y+9,347,127],{radius:24});
 const tone=layout===2?base:ink, inset=layout===2?16:0;
 tagln('0'+(j+1),rows?[43,top,120,132,17]:[left+inset,44,288,57,16],[32,y+15,40,56,14],{fg:tone});
 head(label,rows?[145,top,479,128,43]:[left+inset,100,315,103,36],[76,y+11,284,64,24],{fg:tone,...font,...rev,reveal:score[2+j]});
 put(d.r[j],rows?[689,top,465,129,21]:[left+inset,202,315,84,18],[34,y+64,322,60,16],{fg:tone,...(rows?end:{}),...rev,reveal:score[2+(j+1)%3]})
 });
 start(2,layout===0?236:150,146,ink);
 head(d.n+(layout===0?' ↑':''),[39,9,799,layout===0?212:128,layout===0?74:48],[18,8,353,67,29],{...font,href:"#header",fg:base});
 put(mail.slice(7),[834,6,327,layout===0?218:136,18],[19,74,351,56,15],{...end,fg:base,href:mail,hover:"lift"});
 return p
}
