import React, { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./theme-frame";
export type SceneMode = "constellation" | "wave" | "orbit";
export interface MotionSceneProps {
  compact?: boolean;
  paused?: boolean;
  mode?: SceneMode;
  onModeChange?: (mode: SceneMode) => void;
}
/** Canvas point sculpture. Uses no images, external services or animation libraries. */
export function MotionScene({
  compact = false,
  paused = false,
  mode,
  onModeChange,
}: MotionSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const redraw = useRef<() => void>(() => {});
  const modeRef = useRef<SceneMode>(mode ?? "constellation");
  const [localMode, setMode] = useState<SceneMode>("constellation");
  const [localPause, setPause] = useState(false);
  const [reduced, setReduced] = useState(false);
  const enabled = useMotionEnabled();
  const playback = useRef({ enabled, paused, localPause });
  const current = mode ?? localMode;
  useEffect(() => {
    modeRef.current = current;
    playback.current = { enabled, paused, localPause };
    redraw.current();
  }, [current, enabled, paused, localPause]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    let frame = 0,
      width = 1,
      height = 1,
      visible = true,
      destroyed = false,
      last = 0,
      time = 0,
      dragging = false,
      lastX = 0,
      lastY = 0,
      yaw = 0.18,
      pitch = -0.13,
      aimX = 0,
      aimY = 0;
    let drawnMode: SceneMode | undefined;
    const count = compact ? 640 : 1120;
    const points = Array.from({ length: count }, (_, i) => ({
      x: Math.sin(i * 2.399) * 0.8,
      y: Math.cos(i * 2.399) * 0.8,
      z: i / count - 0.5,
      brightness: ((i * 7919) % 101) / 100,
    }));
    const moving = () =>
      playback.current.enabled &&
      !playback.current.paused &&
      !playback.current.localPause &&
      !media.matches &&
      visible &&
      !document.hidden;
    function draw(stamp = 0) {
      if (destroyed) return;
      cancelAnimationFrame(frame);
      frame = 0;
      const animate = moving();
      const delta = last ? Math.max(0, Math.min(40, stamp - last)) : 16;
      last = animate ? stamp : 0;
      if (animate) time += delta * 0.00022;
      const selected = modeRef.current;
      const ease = animate ? 0.065 : selected !== drawnMode ? 1 : 0;
      drawnMode = selected;
      ctx!.clearRect(0, 0, width, height);
      const glow = ctx!.createRadialGradient(
        width * 0.52,
        height * 0.5,
        0,
        width * 0.52,
        height * 0.5,
        width * 0.5,
      );
      glow.addColorStop(0, "rgba(111,239,197,.10)");
      glow.addColorStop(0.55, "rgba(85,116,230,.045)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, width, height);
      const rotation = time * 0.18 + yaw + aimX;
      const tilt = pitch + aimY;
      const cos = Math.cos(rotation),
        sin = Math.sin(rotation),
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const scale = Math.min(width, height) * 0.3;
      const projected = [];
      for (let i = 0; i < count; i++) {
        const p = points[i];
        let tx = 0,
          ty = 0,
          tz = 0;
        const t = i / count;
        const angle = i * 2.3999632297;
        if (selected === "wave") {
          tx = ((i % 40) - 19.5) / 15;
          tz = (Math.floor(i / 40) / (count / 40) - 0.5) * 2.2;
          ty =
            Math.sin(tx * 2.5 + time * 1.3) * 0.19 +
            Math.cos(tz * 3 + time * 0.8) * 0.15;
        } else if (selected === "orbit") {
          const ring = i % 7;
          const a = angle + time * 0.15;
          const r = 0.72 + ring * 0.065;
          tx = Math.cos(a) * r;
          ty = Math.sin(a) * r * 0.35 + Math.sin(ring) * 0.15;
          tz = Math.sin(a) * r * 0.75 + Math.cos(ring * 2.1) * 0.14;
        } else {
          ty = 1 - (2 * (i + 0.5)) / count;
          const r = Math.sqrt(Math.max(0, 1 - ty * ty));
          const displacement = 1 + 0.08 * Math.sin(angle * 2 + time);
          tx = Math.cos(angle) * r * displacement;
          tz = Math.sin(angle) * r * displacement;
          ty *= displacement;
        }
        p.x += (tx - p.x) * ease;
        p.y += (ty - p.y) * ease;
        p.z += (tz - p.z) * ease;
        const x = p.x * cos - p.z * sin,
          z0 = p.x * sin + p.z * cos,
          y = p.y * ct - z0 * st,
          z = p.y * st + z0 * ct;
        const perspective = 3.5 / (3.5 + z);
        projected.push({
          x: width * 0.5 + x * scale * perspective,
          y: height * 0.49 + y * scale * perspective,
          z,
          brightness: p.brightness,
        });
      }
      projected.sort((a, b) => b.z - a.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const alpha = Math.max(0.15, Math.min(0.95, 0.57 - p.z * 0.24));
        const hue = 145 + p.brightness * 55;
        ctx!.fillStyle = `hsla(${hue},${60 + p.brightness * 30}%,${58 + p.brightness * 27}%,${alpha})`;
        const size = (compact ? 0.9 : 1.1) + (1.3 - p.z) * 0.26;
        ctx!.fillRect(p.x, p.y, size, size);
        if (i % 35 === 0 && i + 11 < projected.length) {
          const q = projected[i + 11];
          if (Math.hypot(q.x - p.x, q.y - p.y) < 45) {
            ctx!.strokeStyle = `rgba(141,235,208,${alpha * 0.16})`;
            ctx!.lineWidth = 0.6;
            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(q.x, q.y);
            ctx!.stroke();
          }
        }
      }
      if (animate) frame = requestAnimationFrame(draw);
    }
    redraw.current = () => draw(performance.now());
    function resize() {
      const r = container!.getBoundingClientRect();
      width = Math.max(1, r.width);
      height = Math.max(1, r.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    }
    function onPreference() {
      setReduced(media.matches);
      last = 0;
      draw(performance.now());
    }
    function onVisibility() {
      last = 0;
      draw(performance.now());
    }
    function down(e: PointerEvent) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas!.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      if (dragging) {
        yaw += (e.clientX - lastX) * 0.006;
        pitch += (e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        aimX = ((e.clientX - r.left) / r.width - 0.5) * 0.2;
        aimY = ((e.clientY - r.top) / r.height - 0.5) * 0.12;
      }
      if (!moving()) draw(performance.now());
    }
    function up() {
      dragging = false;
    }
    function leave() {
      aimX = aimY = 0;
      if (!moving()) draw(performance.now());
    }
    function key(e: KeyboardEvent) {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
        return;
      e.preventDefault();
      if (e.key === "ArrowLeft") yaw -= 0.16;
      if (e.key === "ArrowRight") yaw += 0.16;
      if (e.key === "ArrowUp") pitch -= 0.12;
      if (e.key === "ArrowDown") pitch += 0.12;
      draw(performance.now());
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        last = 0;
        draw(performance.now());
      },
      { threshold: 0.05 },
    );
    intersection.observe(container);
    media.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("keydown", key);
    resize();
    return () => {
      destroyed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      media.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("keydown", key);
      redraw.current = () => {};
    };
  }, [compact]);
  return (
    <div
      className={`vb-motion-scene ${compact ? "compact" : ""}`}
      data-paused={paused || localPause || !enabled || reduced}
    >
      <div className="vb-scene-top">
        <span className="vb-scene-wordmark">UI CONSTELLATION</span>
      </div>
      <div className="vb-scene-canvas" ref={containerRef}>
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Đám hạt ba chiều. Kéo hoặc dùng các phím mũi tên để xoay góc nhìn."
        />
        <div className="vb-scene-center" aria-hidden="true">
          <span>V</span>
          <small>Ý TƯỞNG THÀNH HÌNH</small>
        </div>
        <span className="vb-scene-orbit orbit-a" aria-hidden="true" />
        <span className="vb-scene-orbit orbit-b" aria-hidden="true" />
      </div>
      {!compact && (
        <div className="vb-scene-bottom">
          <div className="vb-scene-modes" aria-label="Hình chuyển động">
            {[
              ["constellation", "Tinh vân"],
              ["wave", "Sóng"],
              ["orbit", "Quỹ đạo"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={current === id}
                onClick={() => {
                  setMode(id as SceneMode);
                  onModeChange?.(id as SceneMode);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="vb-scene-pause"
            type="button"
            disabled={paused || !enabled || reduced}
            onClick={() => setPause(!localPause)}
            aria-label={
              localPause ? "Phát chuyển động đồ họa" : "Tạm dừng đồ họa"
            }
          >
            {localPause ? "Phát" : "Tạm dừng"}
          </button>
        </div>
      )}
      {!compact && (
        <span className="vb-scene-hint">
          Kéo để khám phá · Phím mũi tên để xoay
        </span>
      )}
    </div>
  );
}
