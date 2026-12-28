// The online gallery can display thumbnails without loading the entire editor's media.
// Hydrate the selected template before preview/export. Editing allows switching templates,
// so load the rest before entering Studio. Offline builds already embed every file.
let loadingStudioMedia = false;
async function studioMedia(key) {
  if (loadingStudioMedia) return false;
  const selection = key ? JSON.stringify(makeSite(key)) : null;
  const files = [...Object.entries(DATA.pics), ["shoe", DATA.shoe]].filter(
    ([, src]) => src.startsWith("/studio/media/") && (!selection || selection.includes(src))
  );
  if (!files.length) return true;
  const [label, error] = ({
    vi: ["Đang tải tài nguyên", "Chưa tải được tài nguyên. Vui lòng thử lại."],
    en: ["Loading assets", "Assets could not load. Please try again."],
    ja: ["素材を読み込み中", "素材を読み込めませんでした。もう一度お試しください。"],
    ko: ["자료 불러오는 중", "자료를 불러오지 못했습니다. 다시 시도해 주세요."],
    zh: ["正在加载素材", "素材加载失败，请重试。"]
  })[lang16];
  const status = document.createElement("div");
  status.setAttribute("role", "status");
  status.style.cssText = "position:fixed;z-index:10000;bottom:24px;left:50%;transform:translateX(-50%);background:#19191a;color:#fff6ef;border:1px solid #ff682f;border-radius:12px;box-shadow:0 4px 22px #0003;padding:12px 18px;font:600 14px VB,sans-serif;width:max-content;max-width:90vw;pointer-events:none";
  (gallery.open ? gallery : document.body).append(status);
  loadingStudioMedia = true;
  let done = 0;
  const count = files.length;
  status.textContent = label + "…";
  async function load() {
    while (files.length) {
      const [name, src] = files.shift();
      const res = await fetch(src, {signal: AbortSignal.timeout(45000)});
      if (!res.ok) throw Error("Missing Studio asset");
      const mime = name === "shoe" ? "model/gltf-binary" : "image/webp";
      const blob = new Blob([await res.arrayBuffer()], {type: mime});
      const value = await new Promise((resolve,reject)=>{
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
      if (name === "shoe") DATA.shoe = trainer.file = value;
      else DATA.pics[name] = value;
      status.textContent = label + " " + (++done) + "/" + count;
    }
  }
  try {
    const workers = Array.from({length: Math.min(count, 5)}, load);
    const results = await Promise.allSettled(workers);
    if (results.some(r => r.status === "rejected")) {
      status.textContent = error;
      setTimeout(() => status.remove(), 4300);
      return false;
    }
    status.remove();
    return true;
  } finally {
    loadingStudioMedia = false;
  }
}
