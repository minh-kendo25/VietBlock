function draw14(k,d,i,roll){
 const [b,f,a]=d.p, rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),
 r=(x,y,w,h,c=f,t=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+t+'" fill="'+c+'"/>',
 c=(x,y,z,h=f,stroke="none",w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+h+'" stroke="'+stroke+'" stroke-width="'+w+'"/>',
 p=(v,h=f,s="none",w=0)=>'<path d="'+v+'" fill="'+h+'" stroke="'+s+'" stroke-width="'+w+'"/>',
 l=(v,h=f,w=2)=>p(v,'none',h,w),g=(t,v,alpha=1)=>'<g opacity="'+alpha+'" transform="'+t+'">'+v+'</g>',
 rot=(t,v,x=300,y=300)=>g('rotate('+t+' '+x+' '+y+')',v),
 txt=(val,x,y,size,color=f)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="VB, sans-serif" font-weight="800" fill="'+color+'" font-size="'+size+'">'+val+'</text>',
 rays=(n,y,len,w,h)=>rep(n,j=>rot(360*j/n,r(300-w/2,y,w,len,h))),
 ring=(z,h=f,w=2)=>c(300,300,z,'none',h,w),dot=(t,z,v,h)=>rot(t,c(300,300-z,v,h)),
 sky=rep(76,j=>c((j*101)%600,(j*j*47)%597,j%5?1:2,f)),
 grid=rep(13,j=>g('',l('M0 '+j*50+'h600M'+j*50+' 0v600',f,1),.16)),
 mark=(x,y,v)=>c(x,y,23,f)+txt(v,x,y+7,17,b),
 wave=(fn,n=101,w=6,h=f)=>l('M'+rep(n,j=>j*600/(n-1)+','+fn(j)+' '),h,w);
 let v='';
 switch(k){
 case 'capsule':case 'locker':case 'seats':{
 const seat=k==='seats',cols=seat?6:k==='locker'?5:8,rows=seat?7:k==='locker'?3:4,dx=seat?79:540/cols,dy=seat?72:426/rows;
 const active=({capsule:[7,14,21],seats:[6,20,35],locker:[3,9,7]})[k][i];
 v=(seat?r(15,8,570,584,f,124)+r(20,13,560,574,b,120):'')+rep(cols*rows,j=>{const n=j%cols,sel=active===j;
 return g('translate('+((seat?43:33)+n*dx+(seat&&n>2?46:0))+' '+((seat?50:87)+Math.floor(j/cols)*dy)+')',r(0,0,dx-7,dy-8,sel?a:f,seat?17:4)+r(5,5,dx-17,dy-18,sel?a:b,seat?14:2)+txt(seat?1+Math.floor(j/6)+'ABCDEF'[n]:('0'+(j+1)).slice(-2),(dx-7)/2,dy*.5+3,seat?20:18,sel?b:f)+r(10,dy-22,dx-27,6,sel?b:f,3))});break}
 case 'reef':v=rep(21,j=>g('translate(300 300) scale('+(1-j*.038)+')',l("M-220 -20Q-200 -103 -110 -145T94 -170Q210 -220 220 -91T201 60Q110 263 11 188T-128 126Q-255 156 -220 -20Z",j%3?a:f,2)))+ring(266)+rays(72,28,12,2,f)+rot([0,90,270][i],p("M300 44L263 338L300 304L337 338Z",f)+p("M300 44V304L337 338Z",a))+c(300,300,13,b);break;
 case 'trace':case 'windx':v=grid+rep(k==='windx'?33:12,j=>wave(x=>k==='windx'?50+j*15+Math.sin(x/14+i+j/9)*70+Math.cos(x/6+i)*18:284+9*j+Math.sin(x*.35+i)*Math.exp(-((x-48)**2)/550)*(138+41*i-j*6),101,j%5===0?5:2,j%5===0?f:a))+c(307,310,11,f);break;
 case 'vaultx':v=rep(6,j=>g('translate(0 '+(5-j)*61+')',p("M300 28L535 132V164L300 267L65 164V132Z",j<=i*2?a:f,b,5)+p("M300 28L535 132L300 235L65 132Z",b,f,3)+c(99,160,6,b)+c(121,170,6,b)));break;
 case 'steps':v=rep(18,j=>{let h=80+(1+Math.sin(j*.84+i))*146+(j*59%91);return r(j*32+13,540-h,25,h,j%3===i?f:a,12)})+l('M10 556H591');break;
 case 'rest':v=sky+c(300,300,256,b,f,4)+rays(60,48,15,2,a)+rays(12,56,22,6,f)+rot(285+i*16,r(291,131,18,179,f,9))+rot(i===0?180:0,r(295,92,10,212,a,5))+c(300,300,20,a)+c(181,368,55,f)+c(205,351,49,b);break;
 case 'lensx':v=['E','F  P','T O Z','L P E D','P E C F D','E D F C Z P'].map((x,j)=>txt(x,300,[160,270,355,425,487,540][j],[172,103,80,56,41,32][j],j===4?a:f)).join('');break;
 case 'atom':v=ring(135,a)+ring(253,f)+rays(90,40,13,2,f)+rep(5,j=>dot(j*72,32,27,j%2?f:a))+rep(i+1,j=>dot(26+180*j,j===2?253:135,19,a));break;
 case 'notes':v=rep(7,j=>r(13+82*j,82,78,435,j===i*2?a:f,7)+c(52+82*j,468,9,b))+[0,1,3,4,5].map(j=>r(70+82*j,75,48,260,b,5)).join('');break;
 case 'kana':v=grid+txt(d.o[i],300,440,403)+c(510,88,48,a)+txt('0'+(i+1),510,98,32,b);break;
 case 'cutbar':v=rep(2,j=>rot((j?-1:1)*(15+i*10),c(300,470,63,'none',f,20)+p('M289 418L290 143Q290 51 329 26L309 422Z',f,b,4)))+c(300,300,12,a);break;
 case 'laundry':v=r(64,25,472,548,f,45)+r(92,56,236,60,b,9)+c(461,84,36,b)+rot(60*i,r(456,59,10,24,a),461,84)+c(300,340,203,b)+c(300,340,187,a)+rep(20,j=>rot(i*96+j*18,p('M300 340Q118 250 247 164Q156 261 300 340',b),300,340))+c(300,340,38,f);break;
 case 'printx':v='<g style="mix-blend-mode:multiply">'+rep(2,j=>i===2||j===i?g('translate('+((j?1:-1)*51)+' 0)',rot(j*32,rays(27,58,224,27,j?a:'#25caff'))):'')+'</g>';break;
 case 'paws':v=g('translate(300 300) scale('+(0.72+i*.13)+') translate(-300 -300)',p('M107 164Q-6 320 42 373T190 245L400 189Q461 419 539 371T490 147Q292 9 107 164',f)+c(300,300,203,a)+c(232,249,20,f)+c(370,249,20,f)+c(300,359,101,'#ffedd2')+c(300,325,37,f)+l('M237 386Q264 436 300 384Q346 437 369 386M300 384V352',f,9));break;
 case 'keysx':v=rot(-9,rep(42,j=>g('translate('+(j%7*78+29)+' '+(Math.floor(j/7)*76+72)+')',r(0,0,71,70,'#000',10)+r(0,0,69,63,j%5===0?a:[f,'#c88550','#a6ffe0'][i],10)+txt('QWERTYUASDFGHJZXCVBNM1234567890'[j%31],35,41,24,b))));break;
 case 'watchx':v=r(186,0,228,600,'#444447',42)+r(94,70,412,460,f,99)+r(105,81,390,438,'#090a0a',90)+r(506,186,17,56,f,8)+c(300,300,166,'none','#353535',20)+rot(225,rays(60,122,17,7,a))+txt(['08:42','3,2','86%'][i],300,334,94)+txt(['T7','KM','PIN'][i],300,401,25,a);break;
 case 'tree':v=rep([6,18,36][i],j=>{let z=23+j*247/[6,18,36][i];return l('M'+rep(201,x=>{let t=x*Math.PI/100,u=z*(1+.035*Math.sin(5*t+j*.1)+.018*Math.cos(12*t));return (300+u*Math.sin(t)).toFixed(1)+','+(300+u*Math.cos(t)*.96).toFixed(1)+' '}),j%4?f:a,j%4?2:5)})+c(300,300,16,f);break;
 case 'busx':case 'tape':v=r(23,116,554,365,f,22)+txt(k==='busx'?['03','08','15'][i]:['2','5','10'][i],300,379,265,b)+txt(k==='busx'?text21('P H Ú T'):'K M',300,437,37,b)+l('M22 287H578',f,5)+rep(18,j=>r(j*31+24,498,21,11,f));break;
 case 'bike':v=rep(2,j=>g('translate('+j*306+' 0)',c(148,382,122,'none',f,15)+rep(18,u=>rot(u*20,l('M148 382V267',f,1.5),148,382))))+l('M148 382L243 218L295 386Z M243 218H397L295 386M454 382L382 156H431M243 218L227 161M183 160H261',a,17)+c(295,386,26,f)+rot(90*i,l('M289 324V450',f,9),295,386)+txt([7,4,2][i],304,154,69);break;
 case 'ferry':case 'port':v=rep(6,j=>wave(x=>410+j*22+7*Math.sin(.5*x+j+i),101,6,j%2?f:a))+p('M30 310H579L505 394H105Z')+r(104,201,104,124,f)+r(143,144,21,66,f)+rep(3,j=>r(113+j*29,217,20,29,b))+(k==='port'?rep(18+i*6,j=>r(220+j%6*52,273-Math.floor(j/6)*39,48,36,j%2?a:f)):rep(4,j=>r(218+j*68,224,56,82,j===i?a:f,12)));break;
 case 'pin':v=rep(10,j=>rot(j*36+i*14,p('M301 40Q-130 246 300 301L401 69Z',f,b,4)))+c(300,300,140-51*i,b);break;
 case 'court':v=r(40,38,520,525,f)+r(46,44,508,513,b)+r(202,44,196,229,a)+ring(93,f,5)+l("M72 40V180A228 228 0 0 0 528 180V40M245 88H355",f,6)+c(300,110,19,"none",f,6)+c([250,80,293][i],[166,83,466][i],29,f);break;
 case 'swim':v=rep(7,j=>g('translate('+(j*80+36)+' 0)',rep(30,t=>r(0,t*20,13,16,t%2?f:a,4))+([2,4,1][i]===j?c(47,270,29,a)+r(29,325,37,151,a,19):'')));break;
 case 'palettex':v=rep(7,j=>rot(j*14-43,r(237,44,126,486,j%2?d.r[i].slice(0,7):d.r[i].slice(-7),14)+r(244,51,112,118,f,4)+txt('0'+j,300,123,38,b),300,472))+c(300,472,21,f);break;
 case 'curve':{const path=['M40 510L560 90','M40 510C360 510 240 90 560 90','M40 510C190 -260 301 330 560 90'][i];v=grid+l(path,a,10)+c(40,510,16,f)+c(560,90,16,f)+'<circle cx="0" cy="0" r="25" fill="'+f+'" style="offset-path:path(\''+path+'\');offset-distance:100%" class="dot14"/>';break}
 case 'mailx':v=rot(i*9-9,r(25,131,550,347,f)+p('M25 131L300 344L575 131',a,b,3)+p('M25 478L264 289L337 289L575 478',f,b,3)+c(300,302,63,a)+txt('N',300,322,56,b)+rep(9,j=>r(39+60*j,142,26,8,b)));break;
 case 'devx':v=r(20,104,560,380,f,18)+r(24,146,552,334,b,16)+rep(3,j=>c(48+j*22,126,7,b))+txt('> '+d.o[i],300,239,60,a)+rep(8,j=>r(82,277+j*19,70+(44*j+120*i)%330,8,j%2?a:f));break;
 case 'prism':{const n=[12,4,6][i];v=rep(n,j=>rot((j+.5)*360/n,p('M300 35L'+(300+265*Math.sin(6.283/n))+' '+(300-265*Math.cos(6.283/n))+'L300 300Z',j%2?a:f,b,2)))+c(300,300,116,b)+rays(n,188,76,3,a);break}
 case 'eggs':v=rot(-8,r(19,84,562,432,f,36)+rep(12,j=>g('translate('+(94+j%4*137)+' '+(160+142*Math.floor(j/4))+')',c(0,0,61,b)+(j<[6,10,12][i]?c(4,3,54,a)+c(-12,-14,26,'#fff3cf'):''))));break;
 case 'grain':case 'ice':v=r(116,113,368,426,f,48)+r(124,121,352,410,b,42)+r(136,481-i*75,327,36+i*75,a,17)+(k==='grain'?r(158,61,280,62,f,9)+rep(100*(i+1),j=>c(150+39*j%298,497-j*11%(100+i*93),7,j%3?f:a)):rep(3+i*3,j=>rot(j*23,r(168+j%3*90,386-95*Math.floor(j/3),78,78,a,16),206+j%3*90,425-95*Math.floor(j/3))));break;
 case 'dice':v=rep(i+1,j=>{const n=roll[j];return g('translate('+([[300],[166,434],[300,161,439]][i][j])+' '+(i===2?j?402:160:300)+') rotate('+(j*29-14)+')',r(-114,-114,228,228,f,43)+rep(n,u=>{const [x,y]=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n-1][u].toString().split('').map(Number).map(m=>[m%3,Math.floor(m/3)])[0];return c((x-1)*61,(y-1)*61,19,b)}))});break;
 case 'mix':v=rep(12,j=>'<g class="bar14" style="animation-delay:-'+j*.14+'s;animation-duration:'+60/[72,112,144][i]+'s">'+rep(5+(j*7+i*3)%13,u=>r(19+j*47,517-u*25,41,20,u>=11?a:f))+'</g>');break;
 case 'circus':v=rep(12,j=>rot(30*j,p('M300 300L228 21H300Z',j%2?a:f)))+c(300,300,192,f)+c(300,300,182,b)+rep(i+3,j=>dot(360*j/(i+3),110,42,j%2?f:a))+txt('★',300,328,79);break;
 case 'puzzle':v=[p('M71 200L219 300L71 400Z',f)+p('M219 300L380 145L539 300L380 455Z',a)+c(445,285,12,f),p('M75 293L300 95L525 293Z',a)+r(121,295,358,225,f)+r(240,368,120,152,b),p('M39 365H560L465 475H137Z',a)+r(299,77,12,300,f)+p('M280 94V345H39Z')+p('M330 138V345H520Z',f)][i];break;
 case 'solar':v=sky+rep(26,j=>g('',c(300,300,288-j*3,a),.036))+c(300,300,201,f)+c(160+i*140,298,186,b);break;
 case 'stars':{const coords=[[[70,148],[156,165],[226,232],[312,242],[339,372],[511,344],[504,192]],[[44,156],[140,357],[315,169],[411,336],[541,104]],[[62,417],[281,287],[396,224],[519,118],[329,459],[167,106]]][i];v=sky+l('M'+coords.slice(0,i===2?4:7).join(' ')+(i===0?'L312 242':i===2?'M329 459L281 287L167 106':''),a,3)+coords.map(([x,y])=>c(x,y,11,f)+c(x,y,22,'none',a,1)).join('');break}
 case 'launch':v=grid+g('translate(0 '+(140-116*i)+')',p('M244 340L182 427H418L356 340Z',a)+p("M300 110Q213 206 255 387H345Q387 206 300 110Z",f)+c(300,245,29,b)+r(257,330,86,19,a)+(i?p("M269 393L300 570L331 393Z",a):''));break;
 case 'mars':v=c(300,300,240,f)+rep(10,j=>p('M0 600V'+(320+j*24)+'Q130 '+(350-j*9)+' 310 '+(192+j*34)+'T600 '+(325+j*26)+'V600',j%2?b:a))+mark(i*171+116,332-55*i,'0'+(i+1));break;
 case 'tower':v=grid+rep(5,j=>ring(46+j*50,a))+rays(72,33,13,2,f)+rot([90,225,315][i],p("M300 300L300 55A245 245 0 0 0 76 201Z",a+'44')+l('M300 300V55',a,4)+c(300,117,13,a))+txt(d.o[i],300,342,26);break;
 case 'cases':v=r(241,42,118,202,f,22)+r(255,56,90,182,b,12)+r(163,482,40,69,f,20)+r(395,482,40,69,f,20)+r(101,210-i*44,398,297+i*44,a,41)+rep(7,j=>r(142+j*51,254-i*44,9,208+i*44,f,8))+rot(-15,r(319,251,151,100,b,10)+txt(['3.2','6.8','18'][i],395,317,45),395,301);break;
 case 'fastpay':v=r(24,109,552,383,f,17)+rep(77,j=>r(58+j*6.3,165,1+(j*(7-i))%5,202,b))+txt(d.r[i].slice(0,6),300,442,57,b)+r(12,167+i*91,576,8,'#ff344e');break;
 case 'crate':v=g('translate(300 300) scale('+(0.68+i*.15)+') translate(-300 -300)',p('M300 28L565 162V446L300 578L35 446V162Z',a,f,6)+p('M300 296V578L35 446V162Z',b,f,6)+p('M35 162L300 28L565 162L300 296Z',b,f,6)+l('M168 92L432 226V328',f,42)+txt(['S','M','L'][i],177,426,131));break;
 case 'route':v=grid+rep(13,j=>rot(17,l('M'+(j*66-120)+' -94v800',f,1)))+l('M99 545V387H294V209H509V44',a,13)+[[99,387],[294,209],[509,44]].map(([x,y],j)=>c(x,y,19,b,f,5)+(j===i?c(x,y,40,'none',a,5):'')).join('');break;
 }
 return '<svg aria-hidden="true" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">'+v+'</svg>'
}
