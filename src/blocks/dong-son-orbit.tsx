import React, { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useMotionEnabled } from "./theme-frame";
import { createDongSonOrbitRenderer, dongSonGathering } from "./dong-son-orbit-renderer";

const title = {
  vi: "Trống đồng từ bụi sao",
  en: "Bronze from stardust",
};
const text = {
  vi: "Những hạt sáng rời quỹ đạo và kết lại thành mặt trống, từ mặt trời 14 tia đến vành chim Lạc.",
  en: "Glowing particles leave their orbit and form a bronze drum face, from the fourteen-ray sun to the ring of flying birds.",
};

export interface DongSonOrbitProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function DongSonOrbit({ locale = "vi", preview = false }: DongSonOrbitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const replay = useRef<() => void>(() => {});
  const refresh = useRef<() => void>(() => {});
  const motion = useMotionEnabled();
  const motionRef = useRef(motion);
  const [systemReduced, setSystemReduced] = useState(false);
  const en = locale === "en";

  useEffect(() => {
    motionRef.current = motion;
    refresh.current();
  }, [motion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof createDongSonOrbitRenderer>;
    let visible = typeof IntersectionObserver === "undefined";
    let sizeChanged = true;
    let frame = 0;
    let last = 0;
    let time = 0;
    let yaw = 0;
    let pitch = 0;

    function schedule() {
      if (!frame && visible && !document.hidden) frame = window.requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      const moving = motionRef.current && !reduced.matches && !preview;
      const delta = last ? (now - last) / 1000 : 1 / 60;
      if (moving && last && delta < 1 / 50 && !sizeChanged) {
        schedule();
        return;
      }
      last = now;

      if (sizeChanged) {
        renderer ??= createDongSonOrbitRenderer(canvas!);
        if (!renderer) return;
        renderer.resize(stage!.clientWidth, stage!.clientHeight);
        sizeChanged = false;
      }
      if (!renderer) return;

      if (moving) {
        const step = Math.min(delta, 0.08);
        time += step;
        const blend = 1 - Math.exp(-step * 4.6);
        yaw += (pointer.current.x * 0.3 - yaw) * blend;
        pitch += (pointer.current.y * -0.23 - pitch) * blend;
      } else {
        yaw = 0;
        pitch = 0;
        last = 0;
      }

      const amount = moving ? dongSonGathering(time) : 1;
      renderer.draw({ time, amount, yaw, pitch, moving });
      if (stage!.dataset.visual !== "canvas") stage!.dataset.visual = "canvas";
      const formation = amount > 0.95 ? "formed" : amount < 0.04 ? "orbiting" : "in-transition";
      if (stage!.dataset.formation !== formation) stage!.dataset.formation = formation;
      if (moving) schedule();
    }

    function visibilityChanged() {
      if (!visible || document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      last = 0;
      schedule();
    }

    function invalidated() {
      sizeChanged = true;
      schedule();
    }

    function motionChanged() {
      setSystemReduced(reduced.matches);
      visibilityChanged();
    }

    const intersection = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibilityChanged();
    });
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(invalidated);
    intersection?.observe(stage);
    resize?.observe(stage);
    window.addEventListener("resize", invalidated);
    document.addEventListener("visibilitychange", visibilityChanged);
    reduced.addEventListener("change", motionChanged);
    refresh.current = visibilityChanged;
    replay.current = () => {
      time = 0;
      visibilityChanged();
    };
    motionChanged();

    return () => {
      window.cancelAnimationFrame(frame);
      intersection?.disconnect();
      resize?.disconnect();
      window.removeEventListener("resize", invalidated);
      document.removeEventListener("visibilitychange", visibilityChanged);
      reduced.removeEventListener("change", motionChanged);
      refresh.current = () => {};
      replay.current = () => {};
      delete stage.dataset.visual;
      delete stage.dataset.formation;
    };
  }, [preview]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width && bounds.height) {
      pointer.current = {
        x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
        y: (event.clientY - bounds.top) / bounds.height * 2 - 1,
      };
    }
  }

  return (
    <section className="vb-root vb-dong-son-orbit" lang={locale}>
      <div className="vb-dong-son-orbit-layout">
        <div className="vb-dong-son-orbit-copy">
          <p className="vb-dong-son-orbit-kicker">{en ? "Đông Sơn · Particle sculpture" : "Đông Sơn · Điêu khắc ánh sáng"}</p>
          <h2>{title[locale]}</h2>
          <p className="vb-dong-son-orbit-description">{text[locale]}</p>
          {!preview && motion && !systemReduced && (
            <button type="button" className="vb-dong-son-orbit-replay" onClick={() => replay.current()}>
              <span aria-hidden="true">↻</span>
              {en ? "Replay the formation" : "Phát lại cảnh tụ sáng"}
            </button>
          )}
        </div>
        <div
          className="vb-dong-son-orbit-stage"
          ref={stageRef}
          onPointerMove={move}
          onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}
          aria-hidden="true"
        >
          <div className="vb-dong-son-orbit-fallback"><i /></div>
          <canvas ref={canvasRef} />
        </div>
      </div>
    </section>
  );
}
