function hasTextEditor(x){
 return x?.panel&&!["labfold","origdrift","origsole","origsky","origpost","origwaves","origtrail","edmark","edsignal","edleaf"].includes(x.panel)
}
function panelEditorButton(x){
 if(!hasTextEditor(x)||x.lock||sel.length>1)return "";
 return '<button type="button" class="vb-contents" data-do="editPanel">'+icon("Pencil")+'Sửa nội dung</button>'
}
function validatePanel(x){
 const rows=x.rows9;
 if(rows){
  const defs=dataRows(x.panel);
  if(!defs||!Array.isArray(rows)||rows.length!==defs.length)return false;
  for(const [i,row] of rows.entries()){
    if(!Array.isArray(row)||row.length!==defs[i].length)return false;
    for(const [j,v] of row.entries()){
     const d=defs[i][j];
     if(typeof d!==typeof v)return false;
     if(typeof d==="number"){
       if(!Number.isFinite(v)||v< (x.panel==="atlas"&&j===4?-100:0)||v>999999999||x.panel==="atlas"&&j===2&&v>100)return false
     }else if(!v.trim()||v.length>220||solidInk(d)&&!solidInk(v))return false
    }
  }
 }
 return !x.labels9||Array.isArray(x.labels9)&&x.labels9.length<=100&&x.labels9.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(v=>typeof v==="string"&&!!v.trim()&&v.length<=220))
}
function editPanel(){
 const x=selected();if(!hasTextEditor(x)||x.lock)return;
 const k=x.panel,defaults=dataRows(k),baseRows=defaultRows21(k),values=layer21(x).rows9||defaults;
 const defs={
 exmart:["Mặt hàng",["Tên","Đơn vị","Đơn giá (đ)"]],exdial:["Giá radio",["Cam (đ)","Ngọc (đ)","Tím (đ)"]],excine:["Suất chiếu",["Giờ 1","Giờ 2","Giờ 3","Giá vé (đ)"]],expaper:["Bản tin",["Mục","Tiêu đề","Tóm tắt","Bài đọc"]],
 work:["Dự án",["Thể loại","Tên dự án","Giới thiệu","Điểm nhấn"]],
 tickets:["Sơ đồ vé",["Tiêu đề","Sân khấu","Suất 1","Suất 2","Giá A–B (đ)","Giá C–E (đ)"]],
 phone:["Sản phẩm",["Tên máy","Thông số","Màu 1","Màu 2","Màu 3","128 GB (đ)","256 GB (đ)","512 GB (đ)"]],
 atlas:["Trạm",["Tên trạm","Tọa độ","Tán cây (%)","Mực nước (m)","Nhiệt độ (°C)"]],
 storyposter:["Áp phích",["Tên sự kiện","Ngày","Nghệ sĩ","Địa điểm","Nền","Mực in"]],
 report:["Dữ liệu",["7 ngày","12 tuần","12 tháng"]]
 };
 const labels=new Map(layer21(x).labels9||[]);
 let groups=[];
 if(defaults){
  const [title,names]=defs[k]||["Lựa chọn",["Kết quả"]];
  groups=values.map((row,i)=>{
   const name=k==="report"?(i<3?"Doanh thu (triệu đ)":"Số đơn")+" · "+names[i%3]:title+(values.length>1?" 0"+(i+1):"");
   const cells=k==="report"?'<label><span>'+row.length+' số</span><input data-series="'+i+'" required value="'+row.join(", ")+'" maxlength="200"></label>':
     row.map((v,j)=>{
      const d=defaults[i][j],typ=typeof d==="number"?"number":solidInk(d)?"color":"text";
      const props=typ==="number"?' min="'+(k==="atlas"&&j===4?-100:0)+'" max="'+(k==="atlas"&&j===2?100:999999999)+'" step="'+(k==="atlas"?".1":"1")+'"':' maxlength="'+(d.length>25?220:Math.min(220,Math.max(24,v.length,d.length+9,baseRows[i][j].length+9)))+'"';
      return '<label><span>'+names[j]+'</span><input type="'+typ+'" data-col9="'+j+'" required'+props+' value="'+esc(v)+'"></label>'
     }).join("");
   return '<fieldset><legend>'+name+'</legend>'+cells+'</fieldset>'
  })
 }
 if(!defaults||(k.startsWith("ex")&&Object.hasOwn(db14,k.slice(2)))){
  const holder=document.createElement("div");holder.innerHTML=face(x,p);tree21(holder,x);
  const unique=new Set([...panelLabels(holder).map(a=>a[1]),...labels.keys()]);
  const fields=[...unique].slice(0,100).map((s,i)=>'<label><span>'+esc(s.slice(0,24))+'</span><input required maxlength="'+Math.min(220,Math.max(20,s.length+12))+'" data-label9="'+esc(s)+'" value="'+esc(labels.get(s)||s)+'"></label>');
  groups.push('<fieldset><legend>Chữ hiển thị</legend>'+fields.join("")+'</fieldset>')
 }
 const note=k==="report"?"Nhập các số nguyên cách nhau bằng dấu phẩy. Tổng và đồ thị cập nhật theo từng kỳ.":k==="atlas"?"Đổi nhãn và dữ liệu CSV. Địa hình và vị trí ghim giữ nguyên.":defaults?"Áp dụng riêng cho lớp này. Dùng Xem thử để kiểm tra tương tác.":"Sửa nhãn hiện có trong cảnh. Dùng tên ngắn để vừa khung.";
 show("Sửa nội dung",'<form id="data9"><p class="note">'+esc(x.name)+' · '+note+'</p>'+groups.join("")+'</form><footer><output role="alert"></output><button data-do="dismiss">Hủy</button><button class="primary" type="submit" form="data9">Áp dụng</button></footer>');
 modal.className="contents9";
 const editor=$("#data9");
 editor.oninput=e=>{e.target.setCustomValidity("");modal.querySelector("output").textContent=""};
 editor.onsubmit=e=>{
  e.preventDefault();
  const fail=(el,msg)=>{el.setCustomValidity(msg);el.reportValidity()};
  const entries=[],rows=defaults?structuredClone(values):null;
  for(const el of editor.querySelectorAll("input")){
    const v=el.value.trim();if(!v)return fail(el,"Vui lòng nhập nội dung.");
    if(el.dataset.series!=null){
      const i=+el.dataset.series,series=v.split(/[,;]\s*/);
      if(series.length!==defaults[i].length||series.some(n=>!/^\d{1,9}$/.test(n.trim())))return fail(el,"Nhập đủ "+defaults[i].length+" số nguyên từ 0 đến 999999999.");
      rows[i]=series.map(Number)
    }else if(el.dataset.label9!=null){
      if(v!==el.dataset.label9)entries.push([el.dataset.label9,v])
    }else{
      const i=Array.from(editor.querySelectorAll("fieldset")).indexOf(el.closest("fieldset"));
      rows[i][+el.dataset.col9]=el.type==="number"?+v:v
    }
  }
  if(!validatePanel({...x,rows9:rows,labels9:entries})){modal.querySelector("output").textContent="Kiểm tra giá trị đã nhập.";return}
  const keys=entries.map(([label])=>{
   if(active21==="vi")return label;
   const i=["en","ja","ko","zh"].indexOf(active21);
   return Object.keys(lexicon21).find(k=>lexicon21[k][i]===label)||label
  });
  modal.close();commit(()=>{if(rows){x.rows9=rows;x.rowSource21=defaults}x.labels9=entries;x.labelSource21=keys});
 };
}
