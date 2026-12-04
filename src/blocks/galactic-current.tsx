import React, { useEffect, useRef, useState } from "react";
import type { PointerEvent, RefObject } from "react";
import { createGalacticRenderer } from "./galactic-renderer";
import type { GalacticFrame } from "./galactic-renderer";
import { useMotionEnabled } from "./theme-frame";

type Formation = "auto" | "gather" | "release";

interface GalacticCanvasProps {
  halo: boolean;
  formation: Formation;
  preview: boolean;
  pointer: RefObject<GalacticFrame["pointer"]>;
}

function GalacticCanvas({
  halo,
  formation,
  preview,
  pointer,
}: GalacticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();
  const settings = useRef({ halo, formation, motion });
  const refresh = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { halo, formation, motion };
    refresh.current();
  }, [halo, formation, motion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof createGalacticRenderer> | undefined;
    let ready = false;
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;
    let ring = settings.current.halo ? 1 : 0;
    let field = preview ? 0.52 : 0.13;
    let needsResize = true;

    function schedule() {
      if (!frame && visible && !document.hidden)
        frame = window.requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      if (!ready) {
        ready = true;
        renderer = createGalacticRenderer(canvas!, preview);
        if (renderer) stage!.dataset.visual = "canvas";
      }
      if (!renderer) return;
      if (needsResize) {
        renderer.resize(stage!.clientWidth, stage!.clientHeight);
        needsResize = false;
      }

      const current = settings.current;
      const moving = current.motion && !reduce.matches && !preview;
      if (moving && last && now - last < 1000 / 62) {
        schedule();
        return;
      }
      const delta = last ? Math.min((now - last) / 1000, 0.045) : 1 / 60;
      last = now;
      if (moving) time += delta;
      const auto = moving ? 0.31 + 0.53 * Math.sin(time * 0.278) ** 2 : 0.52;
      const amount =
        current.formation === "gather"
          ? 1
          : current.formation === "release"
            ? 0
            : auto;
      const blend = moving ? 1 - Math.exp(-delta * 2.8) : 1;
      ring += ((current.halo ? 1 : 0) - ring) * blend;
      field += (amount - field) * blend;
      renderer.draw({
        time,
        delta,
        halo: ring,
        gathered: field,
        moving,
        pointer: moving ? pointer.current : null,
      });
      if (moving) schedule();
      else last = 0;
    }

    function visibilityChanged() {
      if (!visible || document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        pointer.current = null;
      }
      last = 0;
      schedule();
    }

    function invalidateSize() {
      needsResize = true;
      schedule();
    }
    const resizeObserver = new ResizeObserver(invalidateSize);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibilityChanged();
    });
    resizeObserver.observe(stage);
    visibility.observe(stage);
    window.addEventListener("resize", invalidateSize);
    document.addEventListener("visibilitychange", visibilityChanged);
    reduce.addEventListener("change", visibilityChanged);
    refresh.current = schedule;

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("resize", invalidateSize);
      document.removeEventListener("visibilitychange", visibilityChanged);
      reduce.removeEventListener("change", visibilityChanged);
      refresh.current = () => {};
      delete stage.dataset.visual;
    };
  }, [pointer, preview]);

  return (
    <canvas
      ref={canvasRef}
      className="vb-cosmos-canvas vb-galactic-canvas"
      aria-hidden="true"
    />
  );
}

export interface GalacticCurrentProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function GalacticCurrent({
  locale = "vi",
  preview = false,
}: GalacticCurrentProps) {
  const en = locale === "en";
  const [shape, setShape] = useState(0);
  const [formation, setFormation] = useState<Formation>("auto");
  const pointer = useRef<GalacticFrame["pointer"]>(null);
  const gathered = formation === "gather";
  const labels = en ? ["Spiral", "Halo"] : ["Xoắn ốc", "Vòng sáng"];

  function clearPointer() {
    pointer.current = null;
  }

  function movePointer(event: PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest(".vb-cosmos-content")) {
      clearPointer();
      return;
    }
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    pointer.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * element.clientWidth,
      y: ((event.clientY - bounds.top) / bounds.height) * element.clientHeight,
    };
  }

  return (
    <section
      className="vb-root vb-cosmos vb-cosmos-current"
      data-preview={preview}
      lang={locale}
      onPointerMove={preview ? undefined : movePointer}
      onPointerLeave={preview ? undefined : clearPointer}
      onPointerCancel={preview ? undefined : clearPointer}
      onPointerUp={
        preview
          ? undefined
          : (event) => {
              if (event.pointerType !== "mouse") clearPointer();
            }
      }
      aria-label={
        en ? "Interactive galactic current" : "Dòng ngân hà tương tác"
      }
    >
      <GalacticCanvas
        halo={shape === 1}
        formation={formation}
        preview={preview}
        pointer={pointer}
      />
      <div className="vb-cosmos-content">
        <h2>{en ? "Galactic current" : "Dòng ngân hà"}</h2>
        <p>
          {en
            ? "Sweep through the stardust and watch it regroup."
            : "Lướt qua bụi sao để chúng tản ra rồi tụ lại."}
        </p>
        {!preview && (
          <div className="vb-cosmos-tools">
            <div
              className="vb-current-choices"
              role="group"
              aria-label={en ? "Orbit shape" : "Dáng quỹ đạo"}
            >
              {labels.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === shape}
                  onClick={() => setShape(index)}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              className="vb-cosmos-action"
              type="button"
              onClick={() => setFormation(gathered ? "release" : "gather")}
            >
              <span aria-hidden="true">✦</span>
              {gathered
                ? en
                  ? "Release dust"
                  : "Tản bụi sao"
                : en
                  ? "Gather dust"
                  : "Gom bụi sao"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
