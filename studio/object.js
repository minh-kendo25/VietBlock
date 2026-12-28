import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {sculpt} from './models.js';
window.mountObject = (host, src, eco, paused, kind) => {
  const canvas = host.querySelector("canvas"),
    scene = new T.Scene(),
    cam = new T.PerspectiveCamera(36, 1, 0.01, 80);
  let renderer,
    model,
    raf = 0,
    dead = false,
    visible = false,
    last = 0,
    angle = 0,scrub=0,quality=0,
    yaw = 0.16,
    pitch = 0.28,
    speed = 1,
    dx = 0,
    dy = 0,
    drag = null;
  function fail() {
    canvas.hidden = true;
    host.classList.add("failed");
    host.title = "Cần WebGL 2 hoặc file GLB tự chứa hợp lệ";
  }
  try {
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    fail();
    return () => {};
  }
  if(kind){
   const data=new Uint8Array(128*64*4);for(let j=0;j<8192;j++){let x=j%128,y=j>>7,L=(x>14&&x<26||x>80&&x<100||x>56&&x<59)&&y>10&&y<55?254:y<22?125:35;data.set([L,L,L,255],4*j)}
   scene.environment=new T.DataTexture(data,128,64);scene.environment.mapping=T.EquirectangularReflectionMapping;scene.environment.needsUpdate=true;
  }
  cam.position.z = 5.4;
  const rig = new T.Group();
  scene.add(rig);
  scene.add(new T.HemisphereLight(0xffffff, 0xaaa6a0, 1.65));
  for (const [x, y, c] of [
    [3, 5, 0xfff8eb],
    [-4, 1, 0xd8eaff],
    [0, 4, 0xffffff],
  ]) {
    const light = new T.DirectionalLight(c, x===3?2.25:1.22);
    light.position.set(x, y, x===0?-3:3);
    scene.add(light);
  }
  function paint() {
    if (dead || !model) return;
    rig.rotation.set(pitch + dy, yaw + (kind?Math.sin(angle*2)*.39:angle) + dx+scrub, kind?(kind==="nau"?-.08:0):-.35);
    renderer.render(scene, cam);
  }
  function tick(t) {
    raf = 0;
    if (dead || !visible || paused || !speed || !model) return;
    if (t - last >= (eco ? 49 : 31)) {
      if (!drag) angle += Math.min(t - last, 60) * 0.00029 * speed;
      last = t;
      paint();
    }
    raf = requestAnimationFrame(tick);
  }
  function start() {
    if (!raf && !dead && visible && !paused && speed && model) raf = requestAnimationFrame(tick);
  }
  canvas.scrub=v=>{scrub=v;if(visible)paint()};
  canvas.adjust = (x) => {
    if(quality!==x.quality){quality=x.quality;size()}
    const next = ((x.yaw ?? 9) * Math.PI) / 180;
    const rate = (x.speed ?? 100) * 0.01;
    if (next !== yaw || !rate) angle = 0;
    yaw = next;
    pitch = ((x.pitch ?? 16) * Math.PI) / 180;
    speed = rate;
    paint();
    start();
  };
  function size() {
    let w = Math.max(host.clientWidth, 1),
      h = Math.max(host.clientHeight, 1),
      k = Math.min(quality===1?1:quality===3?2.4:eco?1.45:2, (quality===1?760:quality===3?2048:eco?1100:1550) / Math.max(w, h));
    if (host.clientWidth === 0 || host.clientHeight === 0) return;
    renderer.setSize(w * k, h * k, false);
    cam.aspect = w / h;
    cam.position.z = 5.4 / Math.min(1, w / h);
    cam.updateProjectionMatrix();
    paint();
  }
  canvas.snapshot = () => {
    if (!model) throw Error("Chờ 3D tải xong");
    paint();
    return canvas.toDataURL();
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;if(visible)paint();
    start();
  });
  io.observe(host);
  function dispose(m) {
    m?.traverse((n) => {
      n.geometry?.dispose();
      for (const mat of [].concat(n.material || [])) {
        for (const v of Object.values(mat)) if (v?.isTexture) v.dispose();
        mat.dispose();
      }
    });
  }
  function set(m) {
    if (dead) {
      dispose(m);
      return;
    }
    model = m;host.classList.add("ready3d");
    m.traverse(n=>{for(const t of [n.material?.map,n.material?.normalMap])if(t)t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())});
    const box = new T.Box3().setFromObject(m);
    m.position.sub(box.getCenter(new T.Vector3()));
    rig.scale.setScalar(2.9 / (Math.max(...box.getSize(new T.Vector3()).toArray()) || 1));
    rig.add(m);
    size();
    start();
  }
  if (src) {
    try {
      let bytes = Uint8Array.fromBase64 ? Uint8Array.fromBase64(src.split(",")[1]) : Uint8Array.from(atob(src.split(",")[1]), (x) => x.charCodeAt(0)),
        dv = new DataView(bytes.buffer);
      if (dv.getUint32(0, true) !== 0x46546c67) throw Error();
      let json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + dv.getUint32(12, true))));
      if ([...(json.buffers || []), ...(json.images || [])].some((x) => x.uri && !x.uri.startsWith("data:")))
        throw Error();
      new GLTFLoader().parse(bytes.buffer, "", (g) => set(g.scene), fail);
    } catch {
      fail();
    }
  } else if(kind)set(sculpt(kind,host.dataset.tint));else
    set(
      new T.Mesh(
        new T.TorusKnotGeometry(1, 0.36, eco ? 80 : 192, eco ? 10 : 32),
        new T.MeshPhysicalMaterial({
          color: host.dataset.tint,
          metalness: 0.32,
          roughness: 0.21,
          clearcoat: 1,
          iridescence: 1,
        }),
      ),
    );
  canvas.dataset.pair=kind==="mai"?"work":kind;
  canvas.variant=n=>{if(!model)return;
    if(kind==="mai"){rig.remove(model);dispose(model);set(sculpt(["mai","type","grid"][n],host.dataset.tint));dx=n===2?-.55:.14;dy=n===0?0:.42}
    else {model.change?.(n);dx=kind==="phone"?0:n*.55}
    paint()};
  canvas.tabIndex=host.closest("#page")?-1:0;
  canvas.onkeydown=e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();dx+=e.key==="ArrowLeft"?-.2:.2;paint()}};
  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY, dx, dy];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      dx = drag[2] + (e.clientX - drag[0]) * 0.015;
      dy = drag[3] + (e.clientY - drag[1]) * 0.015;
      paint();
    }
  };
  canvas.onlostpointercapture = () => (drag = null);
  return () => {
    dead = true;
    ro.disconnect();
    io.disconnect();
    cancelAnimationFrame(raf);
    dispose(model);
    scene.environment?.dispose();renderer.dispose();
    renderer.forceContextLoss();
  };
};
