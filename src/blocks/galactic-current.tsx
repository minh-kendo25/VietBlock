import React, { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent, RefObject } from "react";
import { createGalacticRenderer } from "./galactic-renderer";
import type { GalacticFrame } from "./galactic-renderer";
import { useMotionEnabled } from "./theme-frame";

type Formation = "auto" | "gather" | "release";
type TrackedPointer = NonNullable<GalacticFrame["pointer"]> & {
  id: number;
  until?: number;
};

interface GalacticCanvasProps {
  halo: boolean;
  formation: Formation;
  pulse: number;
  preview: boolean;
  pointer: RefObject<TrackedPointer | null>;
  clearPointer: () => void;
}

function GalacticCanvas({
  halo,
  formation,
  pulse,
  preview,
  pointer,
  clearPointer,
}: GalacticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();
  const settings = useRef({ halo, formation, motion, pulse });
  const refresh = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { halo, formation, motion, pulse };
    refresh.current();
  }, [halo, formation, motion, pulse]);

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
    let applied = settings.current;
    let ring = applied.halo ? 1 : 0;
    let field = preview || !applied.motion || reduce.matches ? 0.52 : 0.13;
    let needsResize = true;
    let lastPulse = settings.current.pulse;
    let pulseStart = -Infinity;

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
      if (current.pulse !== lastPulse) {
        pulseStart = time;
        lastPulse = current.pulse;
      }
      if (!moving) pulseStart = -Infinity;
      const auto = moving ? 0.31 + 0.53 * Math.sin(time * 0.278) ** 2 : 0.52;
      const amount =
        current.formation === "gather"
          ? 1
          : current.formation === "release"
            ? 0
            : auto;
      const blend = 1 - Math.exp(-delta * 2.8);
      if (moving) {
        ring += ((current.halo ? 1 : 0) - ring) * blend;
        field += (amount - field) * blend;
      } else {
        if (current.halo !== applied.halo) ring = current.halo ? 1 : 0;
        if (current.formation !== applied.formation) field = amount;
      }
      applied = current;
      const point = pointer.current;
      renderer.draw({
        time,
        delta,
        halo: ring,
        gathered: field,
        moving,
        pointer:
          moving && point && (point.until ?? Infinity) > now ? point : null,
        pulse: moving ? Math.max(0, 1 - (time - pulseStart) / 1.15) : 0,
      });
      if (moving) schedule();
      else last = 0;
    }

    function visibilityChanged() {
      if (!visible || document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        clearPointer();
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
  }, [pointer, preview, clearPointer]);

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
  const [pulse, setPulse] = useState(0);
  const pointer = useRef<TrackedPointer | null>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const gathered = formation === "gather";
  const labels = en ? ["Spiral", "Halo"] : ["Xoắn ốc", "Vòng sáng"];

  const clearPointer = useCallback(() => {
    pointer.current = null;
    if (cursor.current) cursor.current.hidden = true;
  }, []);

  function movePointer(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary) return;
    if (event.target instanceof Element && event.target.closest("button")) {
      clearPointer();
      return;
    }
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const previous =
      pointer.current?.id === event.pointerId ? pointer.current : null;
    const x =
      ((event.clientX - bounds.left) / bounds.width) * element.clientWidth;
    const y =
      ((event.clientY - bounds.top) / bounds.height) * element.clientHeight;
    if (x < 0 || y < 0 || x > element.clientWidth || y > element.clientHeight) {
      clearPointer();
      return;
    }
    const marker = cursor.current;
    if (marker) {
      marker.style.translate = `${x}px ${y}px`;
      if (previous && !previous.until) {
        const dx = previous.x - x;
        const dy = previous.y - y;
        const distance = Math.hypot(dx, dy);
        const limit = Math.min(3, 58 / Math.max(1, distance));
        marker.style.setProperty("--comet-tail-x", `${dx * limit}px`);
        marker.style.setProperty("--comet-tail-y", `${dy * limit}px`);
      } else {
        marker.style.removeProperty("--comet-tail-x");
        marker.style.removeProperty("--comet-tail-y");
      }
      marker.hidden = false;
    }
    pointer.current = {
      id: event.pointerId,
      x,
      y,
    };
  }

  function releasePointer(event: PointerEvent<HTMLElement>) {
    if (
      event.pointerType !== "mouse" &&
      pointer.current?.id === event.pointerId
    ) {
      pointer.current.until = performance.now() + 240;
      if (cursor.current) cursor.current.hidden = true;
    }
  }

  function leavePointer(event: PointerEvent<HTMLElement>) {
    if (
      pointer.current?.id === event.pointerId &&
      (event.pointerType !== "touch" || !pointer.current.until)
    )
      clearPointer();
  }

  function cancelPointer(event: PointerEvent<HTMLElement>) {
    if (pointer.current?.id === event.pointerId) clearPointer();
  }

  return (
    <section
      className="vb-root vb-cosmos vb-cosmos-current"
      data-preview={preview}
      lang={locale}
      onPointerEnter={
        preview
          ? undefined
          : (event) => {
              if (event.pointerType !== "touch") movePointer(event);
            }
      }
      onPointerDown={preview ? undefined : movePointer}
      onPointerMove={preview ? undefined : movePointer}
      onPointerLeave={preview ? undefined : leavePointer}
      onPointerCancel={preview ? undefined : cancelPointer}
      onPointerUp={preview ? undefined : releasePointer}
      aria-label={
        en ? "Interactive galactic current" : "Dòng ngân hà tương tác"
      }
    >
      <GalacticCanvas
        halo={shape === 1}
        formation={formation}
        pulse={pulse}
        preview={preview}
        pointer={pointer}
        clearPointer={clearPointer}
      />
      {!preview && (
        <span
          className="vb-galactic-comet"
          ref={cursor}
          hidden
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </span>
      )}
      <div className="vb-cosmos-content">
        <h2>{en ? "Galactic current" : "Dòng ngân hà"}</h2>
        <p className="vb-current-motion-tip">
          {en
            ? "Move across the sky to lead a comet and scatter the dust."
            : "Rê chuột trên nền trời để kéo theo vệt sao và làm bụi sao tản ra."}
        </p>
        <p className="vb-current-static-tip">
          {en
            ? "Background motion is off. The star still marks your pointer."
            : "Chuyển động nền đang tắt. Điểm sáng vẫn bám theo con trỏ."}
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
            <div className="vb-current-actions">
              <button
                className="vb-cosmos-action vb-current-scatter"
                type="button"
                onClick={() => setPulse((value) => value + 1)}
              >
                <span aria-hidden="true">✦</span>
                {en ? "Scatter stars" : "Tạo sóng sao"}
              </button>
              <button
                className="vb-cosmos-action"
                type="button"
                onClick={() => setFormation(gathered ? "release" : "gather")}
              >
                {gathered
                  ? en
                    ? "Release dust"
                    : "Tản bụi sao"
                  : en
                    ? "Gather dust"
                    : "Gom bụi sao"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
