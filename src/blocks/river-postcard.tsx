import React, { useEffect, useRef, useState } from "react";
import { paintRiverScene, type RiverScene } from "./river-scene-renderer";
import { useMotionEnabled } from "./theme-frame";

const scenes = [
  {
    id: "dawn",
    name: { vi: "Bến sớm", en: "First light" },
    note: { vi: "Mặt nước đón nắng sớm khi những chiếc ghe rời bến.", en: "Sunrise warms the water as the boats leave the landing." },
  },
  {
    id: "market",
    name: { vi: "Chợ nổi", en: "Floating market" },
    note: { vi: "Ghe chở trái cây tụ lại, cây bẹo dựng cao để người mua nhận ra hàng từ xa.", en: "Fruit boats gather and bamboo poles display what each boat is selling." },
  },
  {
    id: "dusk",
    name: { vi: "Rạch chiều", en: "Evening canal" },
    note: { vi: "Nắng hạ sau rặng dừa nước, để lại một dải sáng dài trên con rạch.", en: "The sun drops behind the water palms and leaves a trail of light across the canal." },
  },
] as const satisfies readonly { id: RiverScene; name: Record<"vi" | "en", string>; note: Record<"vi" | "en", string> }[];

const clampView = (value: number) => Math.max(-0.24, Math.min(0.24, value));

export interface RiverPostcardProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function RiverPostcard({ locale = "vi", preview = false }: RiverPostcardProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const scene = scenes[selected];
  const motion = useMotionEnabled();
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef(0);
  const elapsed = useRef(0);
  const repaint = useRef<(() => void) | null>(null);
  const drag = useRef<{ pointerId: number; startX: number; startView: number } | null>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = true;
    let frame = 0;
    let previousTime = 0;
    let pending = 0;

    const paint = () => {
      const rect = element.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width < 2 || height < 2) return;
      const scale = Math.min(window.devicePixelRatio || 1, preview ? 1.25 : 1.45);
      const pixelWidth = Math.round(width * scale);
      const pixelHeight = Math.round(height * scale);
      if (element.width !== pixelWidth || element.height !== pixelHeight) {
        element.width = pixelWidth;
        element.height = pixelHeight;
      }
      context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
      paintRiverScene(context, width, height, scene.id, elapsed.current, view.current);
    };

    function tick(now: number) {
      const delta = Math.min(60, previousTime ? now - previousTime : 0);
      previousTime = now;
      pending += delta;
      if (pending >= 42) {
        elapsed.current += pending / 1000;
        pending = 0;
        paint();
      }
      frame = window.requestAnimationFrame(tick);
    }

    const schedule = () => {
      window.cancelAnimationFrame(frame);
      previousTime = 0;
      pending = 0;
      if (motion && !preview && !preference.matches && onscreen && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    repaint.current = paint;
    paint();
    schedule();
    preference.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(paint);
    const observer = typeof IntersectionObserver === "undefined" || preview ? null : new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      schedule();
    });
    resize?.observe(element);
    observer?.observe(element);
    if (!resize) window.addEventListener("resize", paint);
    return () => {
      repaint.current = null;
      window.cancelAnimationFrame(frame);
      preference.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      resize?.disconnect();
      observer?.disconnect();
      if (!resize) window.removeEventListener("resize", paint);
    };
  }, [motion, preview, scene.id]);

  const chooseView = (next: number) => {
    view.current = clampView(next);
    repaint.current?.();
  };

  return (
    <section className="vb-root vb-heritage vb-river3d" lang={locale} data-preview={preview} data-scene={scene.id}>
      <div className="vb-river3d-stage">
        <canvas
          ref={canvas}
          className="vb-river3d-canvas"
          tabIndex={preview ? undefined : 0}
          aria-hidden={preview || undefined}
          aria-label={en ? "Three-dimensional Mekong river view. Use the arrow keys or drag to look around." : "Cảnh sông nước miền Tây 3D. Dùng phím mũi tên hoặc kéo để đổi góc nhìn."}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home") return;
            event.preventDefault();
            chooseView(event.key === "Home" ? 0 : view.current + (event.key === "ArrowLeft" ? -0.045 : 0.045));
          }}
          onPointerDown={(event) => {
            if (preview || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
            drag.current = { pointerId: event.pointerId, startX: event.clientX, startView: view.current };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (drag.current?.pointerId !== event.pointerId) return;
            chooseView(drag.current.startView + (drag.current.startX - event.clientX) * 0.0028);
          }}
          onLostPointerCapture={() => { drag.current = null; }}
        />
      </div>
      <div className="vb-river3d-copy">
        <p className="vb-heritage-kicker">{en ? "Mekong Delta" : "Đồng bằng sông Cửu Long"}</p>
        <h2>{en ? "Life on the water" : "Theo dòng sông nước"}</h2>
        <div className="vb-heritage-options" role="group" aria-label={en ? "Choose a river scene" : "Chọn cảnh sông nước"}>
          {scenes.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {item.name[locale]}
            </button>
          ))}
        </div>
        <p className="vb-heritage-reading" aria-live="polite">{scene.note[locale]}</p>
      </div>
    </section>
  );
}
