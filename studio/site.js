const widths = [1200, 768, 390],
  zones = ["Header", "Body", "Footer"];
const esc = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
function layout(project, b, target=widths[b]) {
  const width = widths[b],
    k = width / 1200,
    boxes = {},
    heights = [];
  project.sections.forEach((s, i) => {
    const items = project.items.filter((x) => x.zone === i);
    heights[i] = s.heights[b] || s.heights[0];
    for (const x of items) {
      const base = x.box,
        manual = x.over?.[b];
      if (b && manual) {
        boxes[x.id] = { ...manual };
        continue;
      }
      if (!b) {
        boxes[x.id] = { ...base };
        continue;
      }
      const unit = ["title", "text", "button", "input", "control"].includes(x.type) ? Math.max(k, 0.64) : k;
      const control = x.type === "control";
      const w = Math.min(
        width,
        Math.max(base.w * k, Math.min(base.w * unit, width * (control ? 0.94 : 0.71))),
      );

      const minH = control
        ? x.control === "details"
          ? 120
          : 42
        : ["button", "input"].includes(x.type)
          ? 36
          : 30;
      const h = Math.max(base.h * unit, Math.min(base.h, minH));
      boxes[x.id] = {
        x: Math.max(0, Math.min(width - w, (base.x + base.w / 2) * k - w / 2)),
        y: base.y,
        w,
        h,
        size: Math.max(11, base.size * unit),
      };
    }
    if (!b) return;
    const fitted=fitFreeLayers(s,items,boxes,b,width,k);
    if(fitted!==false){
      const min=s.heights[b]||(!items.some(x=>x.band)?0:s.heights[0]);
      heights[i]=Math.max(min,fitted,...items.filter(x=>!(b===2?x.desktopOnly:x.mobileOnly)).map(x=>boxes[x.id].y+boxes[x.id].h));
      return
    }
    if(s.fitMode?.[b]==="free"){
      heights[i]=Math.max(heights[i],...items.filter(x=>!(b===2?x.desktopOnly:x.mobileOnly)).map(x=>boxes[x.id].y+boxes[x.id].h));
      return
    }
    // Keep intentional overlaps, stack independent controls that collide.
    let placed = [];
    for (const x of items.slice().sort((a, b) => a.box.y - b.box.y || a.box.x - b.box.x)) {
      const r = boxes[x.id];
      if (b === 2 && x.desktopOnly) continue;
      if (x.over?.[b]) {
        heights[i] = Math.max(heights[i], r.y + r.h);
        placed.push(x);
        continue;
      }
      if (!["input", "button", "text", "title", "icon", "control"].includes(x.type)) {
        heights[i] = Math.max(heights[i], r.y + r.h);
        continue;
      }
      const hit = (a, b, p = 0) =>
        a.x < b.x + b.w + p && b.x < a.x + a.w + p && a.y < b.y + b.h + p && b.y < a.y + a.h + p;
      for (let t = 0; t < placed.length; t++) {
        const conflict = placed.find((y) => !hit(x.box, y.box, -2) && hit(r, boxes[y.id], 4));
        if (!conflict) break;
        const c = boxes[conflict.id];
        r.y = c.y + c.h + 8;
      }
      placed.push(x);
      heights[i] = Math.max(heights[i], r.y + r.h + 8);
    }
  });
  const result={boxes,heights,width};return project.auto||project.items.some(x=>x.auto)||(b&&project.sections.some(s=>s.smart||s.fitMode?.[b]))?adapted(project,b,result,target):result;
}
function paintBox(el, x, r, k = 1) {
  if(x.hidden23)return;
  Object.assign(el.style, {
    left: r.x * k + "px",
    top: r.y * k + "px",
    width: r.w * k + "px",
    height: r.h * k + "px",
    opacity: x.opacity / 100,
  });
  el.style.setProperty("--r", x.angle + "deg");
  el.style.setProperty("--power", x.power / 100);
  el.style.setProperty("--radius", x.radius * k + "px");
  el.style.setProperty("--blur", x.blur + "px");
  el.style.setProperty("--time", x.time + "ms");
  el.style.setProperty("--delay", x.delay + "ms");
  const f = el.querySelector(".face");
  if (x.type === "model") f.querySelector("canvas")?.adjust?.(x);
  Object.assign(f.style, {
    color: x.fg,
    backgroundColor: x.bg || "transparent",
    borderRadius: x.radius * k + "px",
    fontSize: r.size * k + "px",
    fontFamily: x.font,
    fontWeight: x.weight,
    textAlign: x.align,
    justifyContent: { left: "flex-start", center: "center", right: "flex-end" }[x.align],
  });
  if(x.role||x.auto||x.leading||x.tracking)Object.assign(f.style,typography(x));
  if(x.type==="image")f.querySelector("img").style.objectPosition=(x.crop??50)+"% "+(x.cropY??50)+"%";
  if (x.material === "glass") f.style.backgroundColor = x.bg ? x.bg + "50" : "#ffffff30";
  if (x.border && x.material === "none") f.style.border = "1px solid " + x.border;
  if (x.accent) el.style.setProperty("--accent", x.accent);
  if (x.backdrop && x.gradient) f.style.background = x.gradient;
  else if (x.gradient) f.style.backgroundImage = x.gradient;
}
function face(x, p) {
  if (x.widget22) return block22(x);
  if(x.panel?.startsWith("ex"))return exMark(x,p);
  if(x.panel==="atlas")return atlasMarkup(p.files[x.render],x);
  if(x.panel?.startsWith("lab"))return labMarkup(x,p);
  if(x.panel)return (x.stageImage&&x.src?'<img class="back8" alt="" src="'+p.files[x.src]+'">':"")+panelMarkup(x.panel,{},p,x);
  if (x.type === "control") return nativeFace(x);
  if(x.action==="sizes")return '<div class="size-row" role="group" aria-label="Chọn cỡ">'+x.text.split("\n").map(size=>'<button type="button" aria-pressed="false">'+esc(size)+'</button>').join("")+'</div>';
  if (x.action === "range")
    return '<input aria-label="' + esc(x.text) + '" type="range" style="accent-color:' + x.fg + '">';
  if (x.action === "switch") return '<b class="switchdot"></b>';
  if (["links", "side"].includes(x.action))
    return (
      '<nav class="' +
      x.action +
      '">' +
      x.text
        .split("\n")
        .map((line) => {
          const [label, url] = line.split("|");
          return (
            '<a href="' +
            esc(/^(#|https?:\/\/|mailto:|tel:)/i.test(url) ? url : "#body") +
            '">' +
            esc(label) +
            "</a>"
          );
        })
        .join("") +
      "</nav>"
    );
  if (x.type === "icon") return x.svg;
  if (x.type === "image")
    return '<img loading="'+(x.box.y<700?"eager":"lazy")+'" decoding="async" alt="' + esc(x.text) + '" draggable="false" src="' + p.files[x.src] + '">';
  if (x.type === "model") return '<canvas aria-label="' + esc(x.text) + '"></canvas>';
  if (x.type === "input")
    return (
      '<input type="' +
      esc(x.inputKind || "text") +
      '" aria-label="' +
      esc(x.text) +
      '" placeholder="' +
      esc(x.text) +
      '">'
    );
  if (x.motion === "letters" && x.text.length <= 120 && ["title", "text", "button"].includes(x.type))
    return (
      "<div>" +
      Array.from(x.text)
        .map((c, i) => '<span style="--i:' + i + '">' + esc(c === " " ? " " : c) + "</span>")
        .join("") +
      "</div>"
    );
  return esc(x.text);
}
function mount(root, p, options = {}) {
  if(options.edit||p.template21)p=show21(p);
  const { edit, eco, still, b } = options,
    reduce = p.quiet || still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  function follow(e){
    const a=e.target.closest('a[href^="#"]');
    if(edit||!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;
    const hash=a.getAttribute("href");
    const go=document.getElementById(hash.slice(1));
    if(hash.startsWith("#page-")){e.preventDefault();location.hash=hash}
    else if(go){e.preventDefault();go.scrollIntoView({behavior:reduce?"instant":"smooth"})}
  }
  root.addEventListener("click",follow);
  const cleanup = [()=>root.removeEventListener("click",follow)],
    scrollItems = [],
    targets = new Map();
  let l,
    prev = -1, prevH = -1,
    frame = 0;
  root.classList.toggle("still", !!reduce);
  root.innerHTML = p.sections
    .map(
      (s, i) =>
        '<section id="' +
        zones[i].toLowerCase() +
        '" data-zone="' +
        i +
        '"><div class="back ' +
        (s.dynamic ? "wave" : "") +
        '" style="animation-duration:14s"></div></section>',
    )
    .join("");
  const sections = [...root.children];
  if(!edit){sections[0].setAttribute('role','banner');sections[2].setAttribute('role','contentinfo')}
  sections.forEach((el, i) => {
    let s = p.sections[i],
      back = el.firstChild;
    back.style.background = s.bg;
    if (["silk", "stars", "bloom"].includes(s.fx)) {
      back.classList.add("vb-" + s.fx);
      if (!s.dynamic) back.classList.add("still-layer");
    }
  });
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => e.target.classList.toggle("sleep", !e.isIntersecting)),
  );
  cleanup.push(() => io.disconnect());
  sections.forEach((s) => io.observe(s.querySelector(".back")));
  for (const x of p.items) {
    if(x.hidden23){
      const placeholder=document.createElement("div");placeholder.dataset.id=x.id;placeholder.hidden=true;placeholder.style.display="none";
      targets.set(x.id,placeholder);sections[x.zone].append(placeholder);continue
    }
    const href =
      !x.widget22 && !x.action && x.type !== "control" && x.type !== "input" && /^(https?:\/\/|mailto:|tel:|#)/i.test(x.href)
        ? x.href
        : "";
    const el = document.createElement(href && !edit ? "a" : "div");
    if (!edit) {
      if (href) {
        el.href = href;
        el.setAttribute("aria-label", x.text || x.name);
      } else if (x.type === "title") {
        el.setAttribute("role", "heading");
        el.setAttribute("aria-level",x.level || (x.zone===1?"1":"2"));
      } else if (x.type === "shape" && !x.action && !x.panel && !x.widget22) el.setAttribute("aria-hidden", "true");
    }
    if(!edit){
      el.id='layer-'+x.id;
      if(!reduce && ['wipe','rise','iris','swing','split','pan','depth','curtain'].includes(x.reveal))el.classList.add('enter-'+x.reveal);
    }
    el.dataset.id = x.id;if(x.skin)el.dataset.skin=x.skin;if(x.sky)el.classList.add("vx-sky");
    el.className = el.className+" piece " + (href ? "liveLink " : "") + (x.lock ? "locked" : "");
    el.innerHTML =
      '<div class="inside ' +
      x.motion +
      '"><div class="fx"><div class="face ' +
      x.material +
      '" data-tint="' +
      x.fg +
      '">' +
      face(x, p) +
      "</div></div></div>";
    const fx = el.querySelector(".fx");
    let f = fx.firstChild;
    if (edit) {
      el.tabIndex = 0;
      el.setAttribute("aria-label", x.name);
      el.querySelectorAll("input,a,select,button,summary,textarea").forEach((i) => (i.tabIndex = -1));
    }
    sections[x.zone].append(el);
    targets.set(x.id, el);
    io.observe(el);
    if(x.type==="model"&&x.render&&p.files[x.render])f.style.setProperty("--fallback","url("+p.files[x.render]+")");
    if(x.poster&&p.poster)f.style.setProperty("--fallback","url("+p.poster+")");
    if (x.type === "model" && window.mountObject) {
      const cache = options.modelCache,
        prev = cache?.get(x.id);
      if (prev && prev.kind===x.sculpt && prev.tint === x.fg && prev.src === x.src && prev.eco === eco && prev.reduce === reduce) {
        f.replaceWith(prev.face);
        f = prev.face;
      } else {
        prev?.release();
        const release = window.mountObject(f, p.files[x.src], eco, reduce,x.sculpt);
        if (cache) cache.set(x.id, { face: f, release,kind:x.sculpt, tint: x.fg, src: x.src, eco, reduce });
        else cleanup.push(release);
      }
    }
    if(x.widget22&&!edit)cleanup.push(startBlock22(f,x,reduce));
    if(x.panel?.startsWith("ex")){const off=startEx(f,x,reduce,edit,eco);if(typeof off==="function")cleanup.push(off)}
    else if(x.panel?.startsWith("lab")){const off=startLab(f,x,p,reduce,edit);if(typeof off==="function")cleanup.push(off)}
    else if(x.panel&&!edit){const off=startPanel(f,x.panel,root,p,x);if(typeof off==="function")cleanup.push(off)}
    if(x.panel||x.action==="sizes"){const off=tree21(f,x,!edit);if(off)cleanup.push(off)}
    if(x.panel&&x.labels9?.length){const off=applyLabels(f,x,!edit);if(off)cleanup.push(off)}
    if (!edit && x.type === "control") nativeConnect(x, f);
    if (!edit && x.action) {
      if(x.action==="sizes") f.querySelectorAll("button").forEach(button=>button.onclick=()=>{
        f.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===button));
        for(const a of root.querySelectorAll('a[href^="mailto:"]')){
          const mail=a.dataset.baseMail??=a.getAttribute("href");
          a.href=mail+(mail.includes("?")?"&":"?")+"subject="+encodeURIComponent("Tư vấn "+p.title+" · EU "+button.textContent);
        }
      });
      if (x.action === "toggle") {
        el.classList.add("vb-toggle");
        el.setAttribute("aria-pressed", "false");
        el.onclick = () =>
          el.setAttribute("aria-pressed", String(el.getAttribute("aria-pressed") !== "true"));
      }
      f.querySelectorAll("nav a").forEach((a) => a.removeAttribute("tabindex"));
      const open = (kind, value = "") => {
        const d = document.createElement("dialog");
        d.className = "vb-pop";
        d.innerHTML = '<button aria-label="Đóng">×</button><h2></h2><div></div>';
        document.body.append(d);
        d.onclose = () => d.remove();
        d.firstChild.onclick = () => d.close();
        let content = d.lastChild;
        function jump(z, txt, element = sections[z]) {
          const a = document.createElement("button");
          a.textContent = txt;
          a.onclick = () => {
            d.close();
            element.scrollIntoView({ block: "center", behavior: reduce ? "instant" : "smooth" });
          };
          content.append(a);
        }
        if (kind === "nav") {
          d.querySelector("h2").textContent = "Menu";
          jump(0,"Trang chủ",sections[0]);
          const anchors=p.items.filter(x=>x.backdrop).sort((a,b)=>a.box.y-b.box.y);
          if(anchors.length)for(const a of anchors)jump(1,a.name,targets.get(a.id));else jump(1,"Nội dung");
          jump(2,"Chân trang",sections[2]);
        }
        if(kind==="newsletter"){
          d.querySelector("h2").textContent="Nhận bản tin";
          const to=/^mailto:[^?\s]+@[^?\s]+$/i.test(x.href)?x.href:"";
          if(!to)content.textContent="Chưa có địa chỉ nhận đăng ký.";
          else{
            const form=document.createElement("form");
            form.innerHTML='<p>Nhập email để soạn yêu cầu đăng ký. Hãy bấm Gửi trong ứng dụng thư của bạn.</p><input aria-label="Email nhận tin" placeholder="Email của bạn" required type="email" autocomplete="email"><button>Soạn thư ↗</button>';
            form.onsubmit=e=>{e.preventDefault();location.href=to+"?subject="+encodeURIComponent("Đăng ký bản tin "+p.title)+"&body="+encodeURIComponent("Vui lòng gửi bản tin đến "+form.querySelector("input").value)};
            content.append(form)
          }
        }
        if(kind==="share"){
          d.querySelector("h2").textContent="Chia sẻ trang";
          if(!/^https?:$/.test(location.protocol)||window!==window.top)content.textContent="Hãy mở trang trên website đã đăng để chia sẻ đường dẫn.";
          else {
            const field=document.createElement("input"),copy=document.createElement("button");
            field.readOnly=true;field.value=location.href;field.setAttribute("aria-label","Đường dẫn");
            copy.textContent="Sao chép liên kết";
            copy.onclick=async()=>{field.select();try{await navigator.clipboard.writeText(field.value);copy.textContent="Đã chép ✓"}catch{copy.textContent="Chọn Sao chép trên thiết bị"}};
            content.append(field,copy)
          }
        }
        if (kind === "notify") {
          d.querySelector("h2").textContent = "Thông báo";
          content.textContent = "Chưa có thông báo mới.";
        }
        if (kind === "search") {
          d.querySelector("h2").textContent = "Tìm trên trang";
          let input = document.createElement("input");
          input.placeholder = "Nhập từ khóa…";
          input.value = value;
          input.autofocus = true;
          d.insertBefore(input, content);
          input.oninput = () => {
            content.replaceChildren();
            const found = p.items
              .filter(
                (y) =>
                  y.id !== x.id && y.text && y.text.toLowerCase().includes(input.value.trim().toLowerCase()),
              )
              .slice(0, 12);
            if (!found.length) content.textContent = "Không có kết quả";
            found.forEach((y) => jump(y.zone, y.text.slice(0, 55), targets.get(y.id)));
          };
          input.oninput();
        }
        const unbind21=tree21(d,x,true);if(unbind21)d.addEventListener("close",unbind21,{once:true});d.showModal();
      };
      if (x.action === "clock") {
        let cities = ["Asia/Ho_Chi_Minh", "Asia/Tokyo", "Europe/Paris"],
          city = 0;
        const update = () =>
          (f.textContent =
            [x.text, "Tokyo", "Paris"][city] +
            " · " +
            new Date().toLocaleTimeString("vi-VN", {
              timeZone: cities[city],
              hour: "2-digit",
              minute: "2-digit",
            }));
        update();
        let timer = setInterval(update, 15000);
        cleanup.push(() => clearInterval(timer));
        el.onclick = () => {
          city = (city + 1) % 3;
          update();
        };
      } else if (x.action === "switch" || x.action === "save") {
        el.setAttribute("aria-pressed", "false");
        el.onclick = () => {
          let on = el.classList.toggle("checked");
          el.setAttribute("aria-pressed", String(on));
          if (x.action === "save") f.textContent = on ? text21("Đã lưu ✓") : x.text;
        };
      } else if (x.action === "copy")
        el.onclick = async () => {
          let email = x.href.replace(/^mailto:/, "");
          try {
            await navigator.clipboard.writeText(email);
            f.textContent = text21("Đã chép ✓");
          } catch {
            const d=document.createElement("dialog");d.className="vb-pop";d.innerHTML='<button aria-label="Đóng">×</button><p>Chép địa chỉ email</p><input aria-label="Email" readonly>';
            const input=d.querySelector("input");input.value=email;d.firstChild.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();input.select();
          }
        };
      else if (x.action === "search" && x.type === "input")
        f.firstChild.onkeydown = (e) => {
          if (e.key === "Enter") open("search", e.target.value);
        };
      else if(x.action==="print") el.onclick=()=>window.print();
      else if(x.action==="vcard")el.onclick=()=>{
        const name=p.title.replace(/[\r\n;,\\]/g," "),email=x.href.replace(/^mailto:/i,"").split("?")[0].replace(/[\r\n;,\\]/g,"");
        const body=["BEGIN:VCARD","VERSION:3.0","FN:"+name,"N:;"+name+";;;","EMAIL:"+email,"END:VCARD",""].join("\r\n");
        const a=document.createElement("a");a.download="contact.vcf";
        a.href=URL.createObjectURL(new Blob([body],{type:"text/vcard;charset=utf-8"}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
      };
      else if (["nav", "notify", "search","share","newsletter"].includes(x.action)) el.onclick = () => open(x.action);
      if (el.onclick) {
        el.setAttribute("role", "button");
        el.setAttribute("aria-label", x.name);
        el.tabIndex = 0;
        el.style.cursor = "pointer";
        el.onkeydown = (e) => {
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            el.click();
          }
        };
      }
    }
    if (reduce) continue;
    const hover = x.hover && x.hover !== "none" ? x.hover : x.motion;
    const press = x.press && x.press !== "none" ? x.press : x.motion;
    if (hover === "lift") el.classList.add("vb-hoverlift");
    if (hover === "light") el.classList.add("vb-glint");
    if (press === "ripple") el.classList.add("ripple");
    if (press === "spark" || press === "bounce")
      el.addEventListener("pointerdown", (e) => {
        if (press === "bounce") {
          f.animate(
            [{ scale: 1 }, { scale: 0.91, offset: 0.24 }, { scale: 1.06, offset: 0.58 }, { scale: 1 }],
            { duration: 450, easing: "ease-out" },
          );
          return;
        }
        const bounds = el.getBoundingClientRect();
        const scale = el.offsetWidth / Math.max(1, bounds.width);
        for (let n = 0; n < (eco ? 7 : 12); n++) {
          const dot = document.createElement("b"),
            theta = n * 2.4,
            dist = 35 + (n % 3) * 18;
          Object.assign(dot.style, {
            position: "absolute",
            left: (e.clientX - bounds.left) * scale + "px",
            top: (e.clientY - bounds.top) * scale + "px",
            height: "7px",
            width: "7px",
            borderRadius: "50%",
            pointerEvents: "none",
            background: ["#ff6b32", "#a882ff", "#f9d459", "#3ecdbc"][n % 4],
          });
          el.append(dot);
          const anim = dot.animate(
            [
              { transform: "translate(0,0) scale(1)", opacity: 1 },
              {
                transform:
                  "translate(" +
                  dist * Math.cos(theta) +
                  "px," +
                  (dist * Math.sin(theta) - 16) +
                  "px) scale(.15)",
                opacity: 0,
              },
            ],
            { duration: 510, easing: "ease-out" },
          );
          anim.onfinish = () => dot.remove();
        }
      });
    if (["tilt", "magnet", "showcase"].includes(hover)) {
      el.onpointermove = (e) => {
        if (edit && e.buttons) return;
        const r = el.getBoundingClientRect(),
          a = (e.clientX - r.left) / r.width - 0.5,
          d = (e.clientY - r.top) / r.height - 0.5,
          u = x.power / 100;
        fx.style.transform =
          hover === "magnet"
            ? "translate(" + a * 26 * u + "px," + d * 26 * u + "px)"
            : "perspective(680px) rotateY(" + a * 32 * u + "deg) rotateX(" + -d * 32 * u + "deg)";
      };
      el.onpointerleave = () => (fx.style.transform = "");
    }
    if (press === "ripple")
      el.addEventListener("pointerdown", (e) => {
        const r = f.getBoundingClientRect(),
          dot = document.createElement("i");
        dot.style.left = ((e.clientX - r.left) / r.width) * 100 + "%";
        dot.style.top = ((e.clientY - r.top) / r.height) * 100 + "%";
        dot.onanimationend = () => dot.remove();
        f.append(dot);
      });
    if (["scroll", "showcase"].includes(x.motion) && !edit) scrollItems.push([el, x]);
  }
  function resize() {
    const w = root.clientWidth;
    if (!w || (w === prev && prevH === innerHeight)) return;prevH=innerHeight;
    prev = w;
    const bp = b ?? (w < 680 ? 2 : w < 1000 ? 1 : 0);
    const cw=p.auto ? Math.min(w,bp===2?500:bp===1?910:1360):w;
    l = layout(p,bp,cw);
    const k=cw/l.width;
    // A map fills the actual iframe/window. Move all following bands together.
    const map=!edit&&p.items.find(x=>x.panel==="atlas"&&x.zone===1&&x.full);
    if(map){
      const r=l.boxes[map.id], min=bp===2?506:356;
      const delta=Math.max(min,innerHeight-l.heights[0]*k)/k-r.h;
      for(const x of p.items)if(x.zone===1){
        if(x.band===map.band&&(x.backdrop||x===map))l.boxes[x.id].h+=delta;
        else if(x.band!==map.band&&l.boxes[x.id].y>r.y)l.boxes[x.id].y+=delta
      }
      l.heights[1]+=delta
    }
    sections.forEach((s, i) => (s.style.height = l.heights[i] * k + "px"));
    p.items.forEach((x) => {
      const el = targets.get(x.id);
      if(x.hidden23)return;
      el.hidden = !!x.desktopOnly && bp === 2 || !!x.mobileOnly && bp!==2;
      const box=l.boxes[x.id];
      paintBox(el,x,box,k);
      if(cw!==w){
        if(x.full){el.style.left="0";el.style.width="100%"}
        else el.style.left=((w-cw)/2+box.x*k)+"px"
      }
    });
  }
  resize();
  const fonts=()=>{prev=-1;resize()};
  document.fonts.addEventListener("loadingdone",fonts);
  cleanup.push(()=>document.fonts.removeEventListener("loadingdone",fonts));
  const ro = new ResizeObserver(resize);
  ro.observe(root);window.addEventListener("resize",resize);cleanup.push(()=>window.removeEventListener("resize",resize));
  cleanup.push(() => ro.disconnect());
  if (scrollItems.length) {
    const scroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        for (let [el, x] of scrollItems) {
          const r = el.parentElement.getBoundingClientRect(),
            d = (Math.max(-1, Math.min(1, -r.top / Math.min(r.height,innerHeight))) * x.power) / 100;
          const canvas=el.querySelector("canvas");if(canvas?.scrub)canvas.scrub(d*(x.turn??2.2));
          el.style.translate = "0 " + d * 110 + "px";
          el.style.scale = Math.max(0.7, 1 + d * 0.18);
        }
      });
    };
    window.addEventListener("scroll", scroll, { passive: true });
    cleanup.push(() => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    });
    scroll();
  }
  return () => cleanup.forEach((fn) => fn());
}
function mountBook(root,project,opts={}){
 const pages=[project,...(project.pages||[])];
 if(pages.length===1)return mount(root,project,opts);
 let active,stop;
 function render(){
   const [key,focus]=location.hash.slice(1).split("/");
   const page=pages.find(o=>"page-"+o.pageId===key)||pages.find(o=>o.pageId===project.homeId)||project;
   if(page!==active){
     stop?.();active=page;
     document.title=page.title;
     stop=mount(root,page,opts);
     for(const a of root.querySelectorAll('a[href^="#"]')){
       const link=a.getAttribute('href').slice(1);
       if(!link.startsWith('page-'))a.setAttribute("href","#page-"+page.pageId+"/"+link)
     }
     if(!page.quiet&&!matchMedia("(prefers-reduced-motion: reduce)").matches)root.animate([{opacity:.4,translate:"0 7px"},{opacity:1,translate:"0 0"}],{duration:270})
   }
   const target=focus&&document.getElementById(focus);
   if(target)target.scrollIntoView({behavior:page.quiet?"instant":"auto"});
   else scrollTo({top:0,behavior:"instant"})
 }
 render();window.addEventListener("hashchange",render);
 return ()=>{stop?.();window.removeEventListener("hashchange",render)}
}
