import { useWording } from "./wording";
import React, { useEffect, useState, useRef } from "react";
import { presets } from "../catalog-data.mjs";
import { createAiPrompt } from "../ai-prompt.mjs";
import { useFlight } from "./flight";
import { blocksFor } from "./recipe.mjs";

import { Glyph } from "./navigation";
import { en, t, type Meta } from "./preferences";
import { ThemeFrame } from "../blocks/theme-frame";
import { Cover, palette, type Renderers, type Template } from "./page";
import { blockFiles, downloadPage } from "./download";
import { describe, output, picture, saveBlob } from "./export";
import { unzipSync, strFromU8, zipSync } from "fflate";

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      className="piece-modal"
      ref={dialog}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div>
        <header>
          <h2>{title}</h2>
          <button
            className="wb-btn"
            onClick={close}
            aria-label={t("Đóng", "Close")}
          >
            <Glyph name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export function pieceName(id: string, meta: Meta) {
  if (id === "cover") return t("Bìa trang", "Page cover");
  if (id === "shop") return t("Cửa hàng", "Store");
  return meta[id]?.[en ? "en" : "vi"] ?? id;
}

type PieceProps = { id: string; page: Template; sections: Renderers };
const byBlock = new Map<string, typeof presets>();
for (const preset of presets) {
  const list = byBlock.get(preset.blockId) ?? [];
  list.push(preset);
  byBlock.set(preset.blockId, list);
}
function presetFor(page: Template, id: string) {
  const options = byBlock.get(id)!;
  return options.find((p) => p.theme === page.theme) ?? options[0];
}

// Use the same block, page props, theme and accent at both sizes.
export function Piece({
  id,
  page,
  sections,
  still = false,
}: PieceProps & { still?: boolean }) {
  const Section = sections[id];
  const [choice, setChoice] = useState("");
  const [place, setPlace] = useState("");
  return (
    <ThemeFrame
      theme={page.theme}
      color={presetFor(page, id).color}
      motion={!still}
    >
      <Section
        page={page}
        choice={choice}
        setChoice={setChoice}
        place={place}
        setPlace={setPlace}
      />
    </ThemeFrame>
  );
}

function MiniPiece(props: PieceProps) {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useWording(content, props.page.wording?.text, props.id, visible);
  useEffect(() => {
    const el = box.current!;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "220px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  React.useLayoutEffect(() => {
    const el = box.current!,
      sheet = content.current;
    if (!sheet) return;
    const fit = () => {
      if (!el.clientWidth || !sheet.offsetWidth || !sheet.offsetHeight) return;
      const scale = Math.min(
        el.clientWidth / sheet.offsetWidth,
        (parseFloat(getComputedStyle(el).maxHeight) || Infinity) /
          sheet.offsetHeight,
      );
      sheet.style.transform = "translateX(-50%) scale(" + scale + ")";
      el.style.height = Math.ceil(sheet.offsetHeight * scale) + "px";
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(sheet);
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <div className="mini-piece" ref={box} aria-hidden="true" inert>
      {visible && (
        <div className="piece-image" ref={content}>
          <Piece {...props} still />
        </div>
      )}
    </div>
  );
}
export function Thumb({ id, page, sections }: PieceProps) {
  const coverRef = useRef<HTMLDivElement>(null);
  useWording(coverRef, page.wording?.text, "cover");
  if (id === "cover")
    return (
      <div ref={coverRef} className="sheet" aria-hidden="true" inert>
        <div
          className="sample mini-sheet"
          data-design={page.id}
          style={palette(page)}
        >
          <Cover thumbnail page={page} art={"./still.svg"} />
        </div>
      </div>
    );
  if (id === "shop")
    return (
      <div className="shop-thumb" aria-hidden="true" style={palette(page)}>
        {page.products?.map(([name], i) => (
          <img
            key={name}
            src={"./item-" + i + ".svg"}
            alt=""
            draggable={false}
          />
        ))}
      </div>
    );
  return <MiniPiece id={id} page={page} sections={sections} />;
}

export function Constellation({
  sections,
  page,
  meta,
  inspect,
}: {
  page: Template;
  meta: Meta;
  inspect: (id: string) => void;
  sections: Renderers;
}) {
  const parts = ["cover", ...blocksFor(page.sections)];
  const [still, setStill] = useState(false);
  const toggleText = still
    ? t("Tiếp tục chuyển động", "Resume floating")
    : t("Dừng chuyển động", "Pause floating");
  const orbit = useRef<HTMLDivElement>(null);
  useFlight(orbit, parts.join(","), still);
  return (
    <section className="piece-space">
      <div className="piece-title">
        <button
          className="drift-control"
          aria-label={toggleText}
          title={toggleText}
          onClick={() => setStill(!still)}
        >
          <svg
            viewBox="0 0 20 20"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={still ? "M5 3L17 10L5 17Z" : "M5 4H8V16H5ZM12 4H15V16H12Z"}
            />
          </svg>
        </button>
        <h2>
          {t("Các mảnh ghép", "Page pieces")} <span>{parts.length}</span>
        </h2>
        <p>
          {t(
            "Kéo để ném · Kéo góc trên phải để xoay · Chạm để lấy mã",
            "Drag and release to throw. Drag the top right corner to rotate. Tap a card for code.",
          )}
        </p>
      </div>
      <div className="piece-orbit" ref={orbit} data-still={still}>
        {parts.map((id, i) => (
          <div key={id} className="flight-slot">
            <div className="flight">
              <div className="drifter">
                <div className="piece-art">
                  <Thumb id={id} page={page} sections={sections} />
                </div>
                <button
                  type="button"
                  className="sky-piece"
                  onClick={() => inspect(id)}
                  aria-label={pieceName(id, meta)}
                >
                  <span>
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    {pieceName(id, meta)}
                    <Glyph name="expand" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
function savedIds(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
export function Detail({
  sections,
  id,
  page,
  meta,
  close,
}: {
  sections: Renderers;
  id: string;
  page: Template;
  meta: Meta;
  close: () => void;
}) {
  const cover = id === "cover";
  const image = useRef<HTMLDivElement>(null);
  useWording(image, page.wording?.text, id);
  const [downloading, setDownloading] = useState(false);
  const [capturing, capture] = useState(false);
  const preset = cover ? null : presetFor(page, id);
  const token = cover ? page.id : preset!.id;
  const key = cover ? "vietblock-covers" : "vietblocks-saved-v3";
  const [saved, setSaved] = useState(() => savedIds(key).includes(token));
  const [note, setNote] = useState("");
  const [code, load] = useState("");
  const [show, toggle] = useState(false);
  const prompt = cover
    ? t("Dựng bìa React cho ", "Build a React cover for ") +
      page.name +
      " · " +
      page.title +
      "\n" +
      page.intro +
      "\n" +
      page.layout +
      " · " +
      page.palette.join(" / ") +
      "\n" +
      t(
        "Dùng cover.svg và hiệu ứng trong ZIP. Giữ bố cục thích ứng và hỗ trợ giảm chuyển động.",
        "Use cover.svg and the ZIP effects. Keep it responsive and respect reduced motion.",
      )
    : createAiPrompt({
        blockId: id,
        component: meta[id].component,
        theme: page.theme,
        color: preset!.color,
        locale: en ? "en" : "vi",
        demoLocale: "vi",
        motion: true,
      });
  useEffect(() => {
    if (!show || code) return;
    const abort = new AbortController();
    (async () => {
      const r = await fetch(
        cover ? "/pages/kit.zip" : "/sources/" + id + ".json",
        { signal: abort.signal },
      );
      if (!r.ok) throw Error();
      if (cover) {
        const files = unzipSync(new Uint8Array(await r.arrayBuffer()), {
          filter: (f) =>
            ["src/pages/page.tsx", "src/pages/exhibits.tsx"].includes(f.name),
        });
        load(
          ["src/pages/page.tsx", "src/pages/exhibits.tsx"]
            .map((path) => "// " + path + "\n" + strFromU8(files[path]))
            .join("\n\n"),
        );
      } else {
        const files = await r.json();
        load(
          files.find((f: { name: string }) => f.name.endsWith(id + ".tsx"))
            ?.content || files[0].content,
        );
      }
    })().catch(() => {
      if (!abort.signal.aborted)
        setNote(
          t(
            "Không tải được mã. Hãy thử lại.",
            "Unable to load code. Try again.",
          ),
        );
    });
    return () => abort.abort();
  }, [show, code, id]);
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNote(t("Đã sao chép", "Copied"));
    } catch {
      setNote(
        t(
          "Chọn và sao chép nội dung bên dưới.",
          "Select the text below to copy.",
        ),
      );
    }
  }
  function save() {
    try {
      const ids = savedIds(key);
      localStorage.setItem(
        key,
        JSON.stringify(
          saved
            ? ids.filter((i) => i !== token)
            : [...new Set([...ids, token])],
        ),
      );
      setNote(
        saved
          ? t("Đã bỏ lưu", "Removed")
          : cover
            ? t("Đã lưu bìa trong Trang mẫu", "Saved cover in Pages")
            : t("Đã lưu vào Block UI → Đã lưu", "Saved to UI blocks → Saved"),
      );
      setSaved(!saved);
    } catch {
      setNote(t("Trình duyệt chặn lưu cục bộ.", "Local storage unavailable."));
    }
  }
  return (
    <Modal title={pieceName(id, meta)} close={close}>
      <div className="piece-image" ref={image}>
        {cover ? (
          <Thumb id={id} page={page} sections={sections} />
        ) : (
          <Piece id={id} page={page} sections={sections} />
        )}
      </div>
      <div className="wb-actions">
        <button className="wb-btn hot" onClick={() => copy(prompt)}>
          <Glyph name="copy" />
          {t("Sao chép prompt", "Copy prompt")}
        </button>
        <button className="wb-btn" onClick={save} aria-pressed={saved}>
          <Glyph name={saved ? "check" : "heart"} />
          {saved ? t("Đã lưu", "Saved") : t("Lưu", "Save")}
        </button>
        <button
          className="wb-btn"
          disabled={downloading}
          onClick={async () => {
            setDownloading(true);
            try {
              if (cover) {
                const copy = page.wording;
                await downloadPage(
                  {
                    ...page,
                    sections: [],
                    cells: undefined,
                    wide: undefined,
                    wording: copy && {
                      cover: copy.cover,
                      text: copy.text?.cover
                        ? { cover: copy.text.cover }
                        : undefined,
                    },
                  },
                  {},
                  meta,
                );
              } else {
                const color = preset!.color;
                const files = await blockFiles(
                  meta[id].component,
                  id,
                  page.theme,
                  color,
                );
                saveBlob(
                  id + "-" + page.theme + "-" + color + ".zip",
                  new Blob([new Uint8Array(zipSync(files, { level: 4 }))], {
                    type: "application/zip",
                  }),
                );
              }
            } catch {
              setNote(t("Tải lỗi", "Download failed"));
            } finally {
              setDownloading(false);
            }
          }}
        >
          <Glyph name="down" /> {downloading ? "…" : "ZIP"}
        </button>
        {!cover && (
          <a
            className="wb-btn"
            href={"/?lang=" + (en ? "en" : "vi") + "&demo=" + preset!.id}
            target="_blank"
            rel="noreferrer"
          >
            {t("Chạy thử", "Try it")} ↗
          </a>
        )}
        {cover ? (
          <a className="wb-btn" href="./cover.svg" download>
            SVG
          </a>
        ) : (
          <button
            className="wb-btn"
            disabled={capturing}
            onClick={async () => {
              capture(true);
              try {
                saveBlob(
                  id + ".jpg",
                  await picture(
                    image.current!.firstElementChild as HTMLElement,
                    "image/jpeg",
                  ),
                );
              } catch {
                setNote(
                  t(
                    "Không thể tạo ảnh. Hãy thử lại.",
                    "Unable to capture image. Try again.",
                  ),
                );
              } finally {
                capture(false);
              }
            }}
          >
            {capturing ? "…" : "JPG"}
          </button>
        )}
      </div>
      <p role="status">
        {note ||
          (!cover && (page.wording?.text?.[id] || page.wording?.labels?.[id])
            ? t(
                "ZIP block chứa mẫu gốc. Chọn Xuất trên thanh công cụ để tải cả trang với chữ đã sửa.",
                "The block ZIP contains the original. Use Export in the toolbar for your edited page.",
              )
            : "")}
      </p>
      <div className="wb-actions">
        <button
          className="wb-btn"
          aria-pressed={!show}
          onClick={() => toggle(false)}
        >
          Prompt
        </button>
        <button
          className="wb-btn"
          aria-pressed={show}
          onClick={() => toggle(true)}
        >
          <Glyph name="code" />
          {t("Mã nguồn", "Source")}
        </button>
        {show && code && (
          <button className="wb-btn" onClick={() => copy(code)}>
            {t("Sao chép mã", "Copy code")}
          </button>
        )}
      </div>
      <pre>{show ? code || "…" : prompt}</pre>
    </Modal>
  );
}
export function ExportBox({
  page,
  meta,
  labels,
  close,
  preview,
}: {
  page: Template;
  meta: Meta;
  labels: Record<string, string>;
  close: () => void;
  preview: () => HTMLElement;
}) {
  const [working, busy] = useState(""),
    [note, notify] = useState("");
  const prompt = describe(page, labels);
  async function run(kind: string) {
    busy(kind);
    notify("");
    try {
      if (kind === "copy") {
        await navigator.clipboard.writeText(prompt);
        notify(t("Đã sao chép prompt", "Prompt copied"));
      } else {
        await output(kind, page, labels, meta, preview());
        notify(t("Đã tạo tệp.", "File ready."));
      }
    } catch {
      notify(
        kind === "copy"
          ? t("Hãy tải tệp TXT để lấy prompt.", "Download the TXT prompt.")
          : t(
              "Không xuất được tệp. Hãy thử ZIP React hoặc thử lại.",
              "Export failed. Try React ZIP or retry.",
            ),
      );
    } finally {
      busy("");
    }
  }
  return (
    <Modal
      title={t("Xuất trang", "Export page") + " · " + page.name}
      close={close}
    >
      <div className="file-types">
        {[
          ["ai", t("Gói cho AI", "AI kit"), "React + PNG + JSON + prompt"],
          ["zip", t("Mã nguồn", "Source code"), "React · TypeScript · CSS"],
          [
            "html",
            "HTML",
            t("Mở trực tiếp trong trình duyệt", "Standalone interactive page"),
          ],
          ["png", "PNG", t("Ảnh toàn trang", "Full page image")],
          ["jpg", "JPG", t("Ảnh nén", "Compressed image")],
          [
            "json",
            "JSON",
            t("Bố cục và dữ liệu mẫu", "Layout and sample content"),
          ],
          ["txt", "Prompt · TXT", t("Hướng dẫn cho AI", "AI instructions")],
          ["copy", t("Sao chép prompt", "Copy prompt"), "Clipboard"],
        ].map(([id, name, hint]) => (
          <button
            disabled={!!working}
            key={id}
            data-format={id}
            onClick={() => run(id)}
          >
            <Glyph
              name={
                id === "copy"
                  ? "copy"
                  : id === "png" || id === "jpg"
                    ? "image"
                    : "down"
              }
            />
            <strong>
              {working === id ? t("Đang tạo…", "Preparing…") : name}
            </strong>
            <span>{hint}</span>
          </button>
        ))}
      </div>
      <p role="status">
        {note ||
          t(
            "Ảnh chụp phản ánh trạng thái đang xem. Chỉ dùng dữ liệu mẫu.",
            "Images include the visible form state. Use sample data only.",
          )}
      </p>
      <details>
        <summary>Prompt</summary>
        <pre>{prompt}</pre>
      </details>
    </Modal>
  );
}
