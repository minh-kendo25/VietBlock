import React, { useEffect, useRef, useState } from "react";
import { createDongSonDrumRenderer, type DrumMotif } from "./dong-son-drum-renderer";
import { useMotionEnabled } from "./theme-frame";

const motifs = [
  {
    id: "sun",
    title: { vi: "Mặt trời", en: "Sun" },
    description: {
      vi: "Mười bốn tia tỏa từ tâm mặt trống, lấy cảm hứng từ hoa văn trống Ngọc Lũ.",
      en: "Fourteen rays extend from the center in a pattern inspired by the Ngoc Lu drum.",
    },
  },
  {
    id: "birds",
    title: { vi: "Chim Lạc", en: "Lac birds" },
    description: {
      vi: "Mỏ dài, cánh xếp nét và đuôi xòe nối nhau quanh mặt đồng.",
      en: "Long beaks, angular wings, and flared tails follow the circular bronze band.",
    },
  },
  {
    id: "bands",
    title: { vi: "Vành khắc", en: "Engraving" },
    description: {
      vi: "Những vòng chấm, nét gấp và răng cưa nổi lên dưới ánh sáng.",
      en: "Rows of dots, angular lines, and tiny teeth catch the light on the engraved bands.",
    },
  },
] as const;

interface DrumCanvasProps {
  motif: DrumMotif;
  motion: boolean;
  preview: boolean;
}

function DrumCanvas({ motif, motion, preview }: DrumCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const renderer = createDongSonDrumRenderer(element);
    if (!renderer) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousFrame = 0;
    let visible = true;
    const canMove = () => motion && !preview && !reducedMotion.matches && visible && !document.hidden;

    const paint = () => renderer.draw(elapsed.current, motif);

    function tick(now: number) {
      const delta = previousFrame ? now - previousFrame : 40;
      if (delta >= 37) {
        elapsed.current += Math.min(delta, 55) / 1000;
        previousFrame = now;
        paint();
      }
      frame = window.requestAnimationFrame(tick);
    }

    function schedule() {
      window.cancelAnimationFrame(frame);
      previousFrame = 0;
      if (canMove()) frame = window.requestAnimationFrame(tick);
      else if (visible && !document.hidden) paint();
    }

    function resize() {
      if (!element) return;
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (width < 2 || height < 2) return;
      renderer!.resize(width, height, Math.min(window.devicePixelRatio || 1, preview ? 1 : 1.5));
      paint();
    }

    const sizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    const visibilityObserver = preview || typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });

    resize();
    schedule();
    sizeObserver?.observe(element);
    visibilityObserver?.observe(element);
    if (!sizeObserver) window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      if (!sizeObserver) window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [motif, motion, preview]);

  return <canvas ref={canvas} className="vb-dong-son-relief-canvas" aria-hidden="true" />;
}

export interface DongSonDrumProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function DongSonDrum({ locale = "vi", preview = false }: DongSonDrumProps) {
  const [selected, select] = useState<DrumMotif>("birds");
  const motion = useMotionEnabled();
  const en = locale === "en";
  const motif = motifs.find((item) => item.id === selected) ?? motifs[1];

  return (
    <section className="vb-root vb-dong-son-feature vb-dong-son-feature-relief" lang={locale} data-preview={preview} data-motif={selected}>
      <div
        className="vb-dong-son-feature-art"
        role={preview ? undefined : "img"}
        aria-hidden={preview || undefined}
        aria-label={preview ? undefined : en ? "Three-dimensional bronze drum with a sunburst and Lac bird reliefs" : "Trống đồng ba chiều với mặt trời và hình chim Lạc nổi trên mặt trống"}
      >
        <DrumCanvas motif={selected} motion={motion} preview={preview} />
      </div>
      <div className="vb-dong-son-feature-copy">
        {!preview && (
          <p className="vb-dong-son-feature-kicker">{en ? "Vietnamese heritage · Bronze" : "Bản sắc Việt · Đồ đồng"}</p>
        )}
        <h2>{en ? "Echoes in bronze" : "Âm vang Đông Sơn"}</h2>
        {!preview && (
          <>
            <p aria-live="polite">{motif.description[locale]}</p>
            <div className="vb-dong-son-feature-controls" role="group" aria-label={en ? "Highlight a motif" : "Làm nổi họa tiết"}>
              {motifs.map(({ id, title }) => (
                <button key={id} type="button" aria-pressed={id === selected} onClick={() => select(id)}>
                  {title[locale]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
