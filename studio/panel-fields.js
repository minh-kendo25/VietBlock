// Data carried by each instance, including copies in page fragments and React exports.
function dataRows(k){
 const rows=defaultRows21(k);
 return rows&&active21!=="vi"?rows.map(r=>r.map(text21)):rows
}
function defaultRows21(k){
 if(k?.startsWith("ex")&&Object.hasOwn(db14,k.slice(2)))return db14[k.slice(2)].r.map(v=>[v]);
 if(k==="exmart")return [["Cà chua","kg",25000],["Cà rốt","kg",18000],["Chuối","nải",35000],["Trứng","vỉ",32000],["Sữa","hộp",16000],["Cải xanh","bó",12000]];
 if(k==="exdial")return [[890000,950000,950000]];
 if(k==="excine")return [["17:30","19:30","21:15",85000]];
 if(k==="expaper")return [
 ["Đời sống","Ngày bắt đầu trên sông","Trước khi nắng chạm mái nhà, những chiếc ghe chở đầy trái cây đã tìm được bến quen.","Chị Út treo một trái thơm lên cây sào nhỏ. Từ bên kia sông, khách nhìn thấy liền ghé. Đến khi con nước đổi chiều, sọt thơm cuối cùng cũng theo ghe về chợ phố."],
 ["Văn hóa","Lời mời từ cây bẹo","Không cần một tấm biển, người bán treo lên cao thứ mình mang ra chợ.","Cây sào rung nhè nhẹ khi thuyền lướt qua. Nhìn từ xa đã thấy cả dãy bầu bí lẫn trong nắng sớm. Cách mời hàng ấy gọn như một lời chào."],
 ["Nhịp chợ","Bữa sáng lênh đênh","Một nồi nước dùng nhỏ, vài chiếc ghế nhựa, một góc sông thành quán.","Bàn tay thoăn thoắt chuyền tô hủ tiếu qua mạn ghe. Ăn xong, khách trả bát rồi lại đi. Chừng nửa buổi, trên mặt nước chỉ còn những vệt sóng nhỏ."]];
 if(k==="work")return [["Hình ảnh","Mùa cam","Nhận diện cho vườn cây ở Bảo Lộc.","#e16c38"],["Xuất bản","Vệt nắng","Sách ảnh chụp dọc bờ biển miền Trung.","#ada9ff"],["Không gian","Khoảng thở","Hệ thống chỉ dẫn cho nhà triển lãm.","#b3cf88"]];
 if(k==="tickets")return [["Chọn ghế","SÂN KHẤU","17.04","18.04",280000,190000]];
 if(k==="phone")return [["Vega X1 Pro","OLED 6,3″　 ·　 120 Hz　 ·　 Camera 48 MP","Titan","Đồng","Đen",16490000,18990000,22790000]];
 if(k==="storyposter")return storyPrints();
 if(k==="atlas")return vbAtlasStations.map(a=>[a.name,a.coord,...a.values.map(v=>parseFloat(v.replace(",",".")))]);
 if(k==="report"){
  const v=[[32,50,44,81,62,91,86],[42,24,59,48,71,65,53,96,66,74,87,93],[22,33,41,38,59,45,70,67,78,90,82,97]];
  return v.concat(v.map(a=>a.map((n,i)=>Math.round(n*11+Math.sin(i*6.8)*210))))
 }
 return null
}
function readRows(k,x){
 const rows=x?.rows9||dataRows(k);
 return rows?.map(row=>row.map(v=>typeof v==="string"?esc(v):v))
}
function stationData(x){
 if(!x?.rows9)return vbAtlasStations.map(v=>({...v,name:text21(v.name)}));
 return x.rows9.map(([name,coord,trees,level,temp],i)=>({...vbAtlasStations[i],name,coord,values:[trees+"%",level.toLocaleString("vi-VN")+" m",temp.toLocaleString("vi-VN")+" °C"]}))
}
// Copy personalization changes only text nodes, never markup, selectors or input values.
function panelLabels(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),rows=[];
 let n;
 while(n=walker.nextNode()){
   const s=n.data.trim();
   if(s.length>1&&s.length<220&&/\p{L}/u.test(s)&&!n.parentElement.closest("style,script,svg,canvas,textarea,output,time,[aria-hidden=true]"))rows.push([n,s])
 }
 return rows
}
function applyLabels(root,x,watch){
 if(!x.labels9?.length)return;
 const entries=new Map(x.labels9.map(([k,v])=>[key21(k),v])),seen=new WeakMap();
 function refresh(){
  for(const [node,key] of panelLabels(root)){
    if(!entries.has(key21(key))||seen.get(node)===node.data)continue;
    const text=node.data.replace(key,()=>entries.get(key21(key)));
    seen.set(node,text);node.data=text
  }
 }
 refresh();
 if(watch){
  const observer=new MutationObserver(refresh);
  observer.observe(root,{subtree:true,childList:true,characterData:true});
  return ()=>observer.disconnect()
 }
}
