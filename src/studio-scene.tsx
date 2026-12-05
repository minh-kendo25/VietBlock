import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { createStudioRenderer } from "./studio-renderer";
import type { Locale } from "./catalog-language";

const names = {
  vi: ["Dải lụa", "Quỹ đạo", "Tinh thể"],
  en: ["Ribbon", "Orbit", "Crystal"],
};
const angles = [
  [0.38, -0.32, -0.25],
  [0.42, 0.12, -0.29],
  [0.63, -0.25, -0.32],
];

export function StudioScene({
  motion,
  onToggleMotion,
  locale = "vi",
}: {
  motion: boolean;
  onToggleMotion?: () => void;
  locale?: Locale;
}) {
  const objects = names[locale];
  const toggleLabel = motion
    ? locale === "en"
      ? "Pause motion"
      : "Tạm dừng hiệu ứng"
    : locale === "en"
      ? "Play motion"
      : "Phát hiệu ứng";
  const [selected, setSelected] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const settings = useRef({ selected, motion });
  const camera = useRef({ x: 0, y: 0, hoverX: 0, hoverY: 0 });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const refresh = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { selected, motion };
    refresh.current();
  }, [selected, motion]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const stage = stageRef.current!;
    let renderer: ReturnType<typeof createStudioRenderer> = null;
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = true;
    let active = settings.current.selected;
    let size = 1;
    let pitch = 0;
    let yaw = 0;
    let width = 1;
    let height = 1;

    function schedule() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(render);
    }
    function render(now: number) {
      frame = 0;
      const delta = last ? Math.min((now - last) / 1000, 0.04) : 1 / 60;
      last = now;
      const { motion, selected } = settings.current;
      if (motion) time += delta;
      const easing = motion ? 1 - Math.exp(-delta * 11) : 1;
      const current = camera.current;
      pitch += (current.y + (motion ? current.hoverY : 0) - pitch) * easing;
      yaw += (current.x + (motion ? current.hoverX : 0) - yaw) * easing;
      if (!motion) {
        active = selected;
        size = 1;
      } else if (active !== selected) {
        size = Math.max(0.38, size - delta * 4.3);
        if (size === 0.38) active = selected;
      } else {
        size += (1 - size) * easing;
      }
      const [rx, ry, rz] = angles[active];
      const zoom = Math.min(1.03, (width / height) * 1.04);
      const drift = time * (active === 0 ? 0.32 : 0.24);
      if (renderer) {
        renderer.draw(
          active,
          rx + pitch + Math.sin(drift) * (active === 0 ? 0.25 : 0.15),
          ry + yaw + drift,
          rz + (1 - size) * 0.76,
          zoom * size,
        );
      } else {
        const tiltX = current.y + (motion ? current.hoverY : 0);
        const tiltY = current.x + (motion ? current.hoverX : 0);
        stage.style.setProperty("--studio-pitch", `${Math.sin(tiltX) * 0.18}rad`);
        stage.style.setProperty("--studio-yaw", `${Math.sin(tiltY) * 0.26}rad`);
      }
      if (motion && renderer) schedule();
    }
    function resize() {
      width = Math.max(stage.clientWidth, 1);
      height = Math.max(stage.clientHeight, 1);
      renderer?.resize(width, height);
      schedule();
    }
    function start() {
      try {
        renderer = createStudioRenderer(canvas);
      } catch {
        renderer = null;
      }
      stage.dataset.renderer = renderer ? "webgl" : "image";
      resize();
    }
    function stopFrame() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
    function onVisibility() {
      stage.dataset.visible = String(visible && !document.hidden);
      stopFrame();
      schedule();
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      stopFrame();
      renderer = null;
      stage.dataset.renderer = "image";
      schedule();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onVisibility();
    });
    intersection.observe(stage);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", start);
    document.addEventListener("visibilitychange", onVisibility);
    refresh.current = schedule;
    start();
    return () => {
      stopFrame();
      resizeObserver.disconnect();
      intersection.disconnect();
      renderer?.dispose();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", start);
      document.removeEventListener("visibilitychange", onVisibility);
      refresh.current = () => {};
    };
  }, []);

  function changePitch(by: number) {
    camera.current.y = Math.max(-1.2, Math.min(1.2, camera.current.y + by));
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowLeft":
        camera.current.x -= 0.19;
        break;
      case "ArrowRight":
        camera.current.x += 0.19;
        break;
      case "ArrowUp":
        changePitch(-0.16);
        break;
      case "ArrowDown":
        changePitch(0.16);
        break;
      default:
        return;
    }
    event.preventDefault();
    refresh.current();
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const held = drag.current;
    if (held?.id === event.pointerId) {
      camera.current.x += (event.clientX - held.x) * 0.008;
      changePitch((event.clientY - held.y) * 0.006);
      held.x = event.clientX;
      held.y = event.clientY;
    } else if (event.pointerType === "mouse" && motion) {
      const rect = event.currentTarget.getBoundingClientRect();
      camera.current.hoverX =
        ((event.clientX - rect.left) / rect.width - 0.5) * 0.74;
      camera.current.hoverY =
        ((event.clientY - rect.top) / rect.height - 0.5) * 0.48;
    }
    refresh.current();
  }

  return (
    <figure
      className="studio-scene"
      data-object={selected}
      data-playing={motion}
    >
      <div
        className="studio-viewport"
        ref={stageRef}
        role="img"
        tabIndex={0}
        aria-label={
          locale === "en"
            ? `${objects[selected]} 3D artwork. Drag or use the arrow keys to rotate.`
            : `Đồ họa 3D ${objects[selected]}. Kéo hoặc dùng phím mũi tên để xoay.`
        }
        onKeyDown={onKey}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        onPointerMove={onPointerMove}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onPointerLeave={() => {
          camera.current.hoverX = 0;
          camera.current.hoverY = 0;
          refresh.current();
        }}
      >
        <span className="studio-halo" aria-hidden="true" />
        <span className="studio-floor" aria-hidden="true" />
        <div className="studio-fallback" aria-hidden="true" />
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      <figcaption className="studio-scene-controls">
        <div
          role="group"
          aria-label={locale === "en" ? "Choose 3D artwork" : "Chọn đồ họa 3D"}
        >
          {objects.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              {name}
            </button>
          ))}
        </div>
        {onToggleMotion && (
          <button
            type="button"
            className="studio-motion-button"
            aria-label={toggleLabel}
            title={toggleLabel}
            data-playing={motion}
            onClick={onToggleMotion}
          />
        )}
      </figcaption>
    </figure>
  );
}
