import React, { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

const materials = [
  {
    id: "jelly",
    vi: "Thạch mơ",
    en: "Apricot jelly",
    hex: "#ff955f",
  },
  {
    id: "chrome",
    vi: "Chrome tím",
    en: "Violet chrome",
    hex: "#a6a3ff",
  },
  {
    id: "ceramic",
    vi: "Men ngọc",
    en: "Celadon glaze",
    hex: "#4acfae",
  },
] as const;

type Point = { x: number; y: number };
type BubbleDrag = {
  id: number;
  point: Point;
  velocity: Point;
  time: number;
};
const origin = { x: 0, y: 0 };
const keyboardMoves: Readonly<Record<string, Point>> = {
  ArrowLeft: { x: -22, y: 0 },
  ArrowRight: { x: 22, y: 0 },
  ArrowUp: { x: 0, y: -22 },
  ArrowDown: { x: 0, y: 22 },
};

function followLight(scene: HTMLDivElement, point: Point) {
  const x = Math.max(-0.5, Math.min(0.5, point.x / scene.clientWidth - 0.5));
  const y = Math.max(-0.5, Math.min(0.5, point.y / scene.clientHeight - 0.5));
  scene.style.setProperty("--bubble-yaw", `${x * 30}deg`);
  scene.style.setProperty("--bubble-pitch", `${y * -24}deg`);
  scene.style.setProperty("--bubble-light-x", `${32 + x * 24}%`);
  scene.style.setProperty("--bubble-light-y", `${21 + y * 20}%`);
}

function resetLight({ style }: HTMLDivElement) {
  style.removeProperty("--bubble-yaw");
  style.removeProperty("--bubble-pitch");
  style.removeProperty("--bubble-light-x");
  style.removeProperty("--bubble-light-y");
}

export interface MaterialLabProps {
  locale?: "vi" | "en";
  onSelect?: (hex: string) => void;
}

export function MaterialLab({ locale = "vi", onSelect }: MaterialLabProps) {
  const en = locale === "en";
  const [material, setMaterial] = useState<(typeof materials)[number]>(
    materials[0],
  );
  const sceneRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const position = useRef<Point>(origin);
  const drag = useRef<BubbleDrag | null>(null);
  const motion = useMotionEnabled();

  function place(next: Point) {
    const scene = sceneRef.current;
    const float = floatRef.current;
    if (!scene || !float) return;
    const roomX = Math.max(0, (scene.clientWidth - float.offsetWidth) / 2 - 9);
    const roomY = Math.max(0, (scene.clientHeight - float.offsetHeight) / 2 - 12);
    const x = Math.max(-roomX, Math.min(roomX, next.x));
    const y = Math.max(-roomY + Math.min(roomY, 13), Math.min(roomY, next.y));
    position.current = { x, y };
    scene.style.setProperty("--bubble-x", `${x}px`);
    scene.style.setProperty("--bubble-y", `${y}px`);
  }

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => place(position.current));
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  function scenePoint(event: React.PointerEvent<HTMLDivElement>) {
    const scene = sceneRef.current;
    if (!scene?.clientWidth || !scene.clientHeight) return null;
    const bounds = scene.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    return {
      x: ((event.clientX - bounds.left) * scene.clientWidth) / bounds.width,
      y: ((event.clientY - bounds.top) * scene.clientHeight) / bounds.height,
    };
  }

  function grab(event: React.PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const point = scenePoint(event);
    const scene = sceneRef.current;
    const float = floatRef.current;
    if (!point || !scene || !float) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    // A second grab can interrupt the glide at its current position.
    const [x, y] = getComputedStyle(float).translate.split(" ").map(parseFloat);
    scene.dataset.dragging = "true";
    place({ x: x || 0, y: y || 0 });
    drag.current = {
      id: event.pointerId,
      point,
      velocity: origin,
      time: event.timeStamp,
    };
  }

  function move(event: React.PointerEvent<HTMLDivElement>) {
    const point = scenePoint(event);
    if (!point || !event.isPrimary) return;
    const active = drag.current;
    if (active?.id === event.pointerId) {
      const dx = point.x - active.point.x;
      const dy = point.y - active.point.y;
      const elapsed = Math.max(8, event.timeStamp - active.time);
      const previous = position.current;
      place({ x: previous.x + dx, y: previous.y + dy });
      active.velocity = {
        x: (position.current.x - previous.x) / elapsed,
        y: (position.current.y - previous.y) / elapsed,
      };
      active.point = point;
      active.time = event.timeStamp;
    }
    if (event.pointerType !== "touch" || active)
      followLight(event.currentTarget, point);
  }

  function release(event: React.PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    const scene = sceneRef.current;
    if (active?.id !== event.pointerId || !scene) return;
    drag.current = null;
    delete scene.dataset.dragging;
    resetLight(scene);
    if (
      event.type !== "pointerup" ||
      !motion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const glide = Math.max(0, 1 - (event.timeStamp - active.time) / 110);
    const drift = (velocity: number) =>
      Math.max(-28, Math.min(28, velocity * 44)) * glide;
    place({
      x: position.current.x + drift(active.velocity.x),
      y: position.current.y + drift(active.velocity.y),
    });
  }

  function moveWithKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (drag.current) return;
    if (event.key === "Home") {
      event.preventDefault();
      place(origin);
    } else if (Object.hasOwn(keyboardMoves, event.key)) {
      event.preventDefault();
      const step = keyboardMoves[event.key];
      place({ x: position.current.x + step.x, y: position.current.y + step.y });
    }
  }

  return (
    <section
      className="vb-root vb-experiment vb-materials"
      lang={locale}
      data-material={material.id}
      style={{ "--material": material.hex } as React.CSSProperties}
    >
      <header className="vb-material-header">
        <h2>{en ? "Material lab" : "Xưởng vật liệu"}</h2>
        <output aria-live="polite">
          <span aria-hidden="true" />
          {material.hex}
        </output>
      </header>
      <div
        className="vb-material-scene"
        ref={sceneRef}
        onPointerMove={move}
        onPointerLeave={(event) => {
          if (!drag.current) resetLight(event.currentTarget);
        }}
      >
        <div className="vb-material-caustic" aria-hidden="true" />
        <div className="vb-material-float" ref={floatRef}>
          <div className="vb-material-orb-track">
            <div
              className="vb-material-orb"
              role="group"
              aria-label={en ? "Movable bubble" : "Bong bóng có thể di chuyển"}
              aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
              tabIndex={0}
              onPointerDown={grab}
              onPointerUp={release}
              onPointerCancel={release}
              onLostPointerCapture={release}
              onKeyDown={moveWithKey}
            >
              <div className="vb-material-film" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
      <div className="vb-material-controls">
        <span className="vb-material-label">{en ? "Finish" : "Vật liệu"}</span>
        <div
          className="vb-material-options"
          role="group"
          aria-label={en ? "Materials" : "Vật liệu"}
        >
          {materials.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={material === item}
              onClick={() => {
                setMaterial(item);
                onSelect?.(item.hex);
              }}
            >
              <span
                className="vb-material-swatch"
                style={{ background: item.hex }}
                aria-hidden="true"
              />
              {item[locale]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
