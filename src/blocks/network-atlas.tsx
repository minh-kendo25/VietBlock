import React, { useEffect, useId, useRef, useState } from "react";
import { createNetworkRenderer, type NetworkCamera } from "./network-renderer";
import { useMotionEnabled } from "./theme-frame";

const nodes = [
  {
    id: "sin", code: "SIN-01", city: "Singapore",
    role: { vi: "Điểm trung chuyển", en: "Regional relay" },
    latency: 31, uptime: 0.9999, x: 0, z: 0, height: 0.56, fallback: [50, 47],
  },
  {
    id: "hcm", code: "HCM-02", city: "Hồ Chí Minh",
    role: { vi: "Máy chủ biên", en: "Edge node" },
    latency: 19, uptime: 0.9998, x: -1.15, z: -0.69, height: 0.38, fallback: [28, 28],
  },
  {
    id: "bkk", code: "BKK-01", city: "Bangkok",
    role: { vi: "Máy chủ biên", en: "Edge node" },
    latency: 25, uptime: 0.9997, x: -1.28, z: 0.85, height: 0.32, fallback: [22, 65],
  },
  {
    id: "tyo", code: "TYO-02", city: "Tokyo",
    role: { vi: "Bộ nhớ đệm", en: "Cache node" },
    latency: 44, uptime: 0.9996, x: 1.33, z: -0.88, height: 0.44, fallback: [78, 28],
  },
  {
    id: "syd", code: "SYD-01", city: "Sydney",
    role: { vi: "Sao lưu", en: "Backup node" },
    latency: 78, uptime: 0.9991, x: 1.2, z: 1.12, height: 0.32, fallback: [76, 67],
  },
] as const;

type NodeId = (typeof nodes)[number]["id"];
const relay = nodes[0];
const defaultCamera: NetworkCamera = { yaw: -0.5, pitch: 0.68 };
const keyOrbit: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-0.22, 0],
  ArrowRight: [0.22, 0],
  ArrowUp: [0, 0.12],
  ArrowDown: [0, -0.12],
};

function OrbitIcon({ direction }: { direction: "left" | "right" | "reset" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "reset" ? (
        <><path d="M9 3H5a2 2 0 0 0-2 2v4m12-6h4a2 2 0 0 1 2 2v4M3 15v4a2 2 0 0 0 2 2h4m6 0h4a2 2 0 0 0 2-2v-4" /><circle cx="12" cy="12" r="3" /></>
      ) : (
        <path
          transform={direction === "right" ? "translate(24 0) scale(-1 1)" : undefined}
          d="M4 11a8 8 0 1 1 1.5 6.8M4 5v6h6"
        />
      )}
    </svg>
  );
}

function NetworkStage({
  locale,
  selected,
  onSelect,
  preview,
}: {
  locale: "vi" | "en";
  selected: NodeId;
  onSelect: (id: NodeId) => void;
  preview: boolean;
}) {
  const en = locale === "en";
  const motion = useMotionEnabled();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pins = useRef<Partial<Record<NodeId, HTMLButtonElement>>>({});
  const camera = useRef(defaultCamera);
  const active = useRef(selected);
  const requestPaint = useRef(() => {});
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    active.current = selected;
    requestPaint.current();
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const renderer = createNetworkRenderer(canvas, nodes);
    if (!renderer) return;
    const theme = stage.closest(".vb-theme");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let size = { width: 0, height: 0 };
    let visible = true;
    let dirty = true;
    let frame = 0;
    let time = 0;
    let lastDraw = 0;

    function moves() {
      return motion && !preview && !reduce.matches;
    }

    function schedule() {
      if (!frame && visible && !document.hidden)
        frame = window.requestAnimationFrame(draw);
    }

    function invalidate() {
      dirty = true;
      schedule();
    }

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const moving = moves();
      if ((dirty || (moving && now - lastDraw >= 27)) && size.width && size.height) {
        if (moving && lastDraw) time += Math.min(0.06, (now - lastDraw) / 1000);
        lastDraw = now;
        dirty = false;
        const positions = renderer!.draw({
          camera: camera.current,
          selected: active.current,
          time: moving ? time : 0,
          light: theme?.classList.contains("vb-theme-glass") ?? false,
        });
        for (const { id } of nodes) {
          const pin = pins.current[id];
          const point = positions[id];
          if (pin && point) {
            const x = Math.max(24, Math.min(size.width - 24, point.x));
            const y = Math.max(20, Math.min(size.height - 24, point.y));
            pin.style.setProperty("--node-x", `${x}px`);
            pin.style.setProperty("--node-y", `${y}px`);
            pin.style.zIndex = String(50 + Math.round(point.depth * 12));
          }
        }
        stage!.dataset.canvasReady = "true";
      }
      if (moving) schedule();
    }

    function resize() {
      size = { width: stage!.clientWidth, height: stage!.clientHeight };
      if (size.width && size.height) renderer!.resize(size.width, size.height);
      invalidate();
    }

    function syncVisibility() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastDraw = 0;
      invalidate();
    }

    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    resizeObserver?.observe(stage);
    const intersection = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncVisibility();
      });
    intersection?.observe(stage);
    const themeObserver = typeof MutationObserver === "undefined" || !theme ? null :
      new MutationObserver(invalidate);
    if (theme) themeObserver?.observe(theme, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncVisibility);
    reduce.addEventListener("change", syncVisibility);
    requestPaint.current = invalidate;
    resize();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      intersection?.disconnect();
      themeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncVisibility);
      reduce.removeEventListener("change", syncVisibility);
      requestPaint.current = () => {};
    };
  }, [motion, preview]);

  function orbit(yaw: number, pitch: number) {
    camera.current = {
      yaw: (camera.current.yaw + yaw) % (2 * Math.PI),
      pitch: Math.max(0.37, Math.min(0.98, camera.current.pitch + pitch)),
    };
    requestPaint.current();
  }

  function reset() {
    camera.current = defaultCamera;
    requestPaint.current();
  }

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (
      preview || !event.isPrimary || event.button !== 0 ||
      !event.currentTarget.dataset.canvasReady ||
      (event.target instanceof Element && event.target.closest("button"))
    ) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    const pointer = drag.current;
    if (pointer?.id !== event.pointerId) return;
    orbit((event.clientX - pointer.x) * 0.008, (pointer.y - event.clientY) * 0.006);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  function orbitWithKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !event.currentTarget.dataset.canvasReady)
      return;
    const step = keyOrbit[event.key];
    if (step) {
      event.preventDefault();
      orbit(...step);
    } else if (event.key === "Home") {
      event.preventDefault();
      reset();
    }
  }

  return (
    <div className="vb-network-frame">
      <div
        className="vb-network-map"
        ref={stageRef}
        role="group"
        tabIndex={preview ? undefined : 0}
        aria-label={en ? "3D network map. Arrow keys rotate, Home resets." : "Bản đồ mạng 3D. Dùng phím mũi tên để xoay, Home để đặt lại."}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
        onKeyDown={orbitWithKey}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <div className="vb-network-fallback" aria-hidden="true" />
        <canvas className="vb-network-canvas" aria-hidden="true" ref={canvasRef} />
        <div className="vb-network-markers">
          {nodes.map(({ id, code, city, fallback }) => (
            <button
              key={id}
              ref={(button) => {
                if (button) pins.current[id] = button;
                else delete pins.current[id];
              }}
              type="button"
              className="vb-network-node"
              style={{ "--node-x": `${fallback[0]}%`, "--node-y": `${fallback[1]}%` } as React.CSSProperties}
              aria-label={`${code} · ${city}`}
              aria-pressed={id === selected}
              onClick={() => onSelect(id)}
            >
              <i aria-hidden="true" />
              <span>{code}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="vb-network-toolbar">
        <span>{en ? "3D topology" : "Sơ đồ 3D"}</span>
        <div className="vb-network-orbit-controls" role="group" aria-label={en ? "Map orientation" : "Góc nhìn bản đồ"}>
          <button type="button" aria-label={en ? "Rotate left" : "Xoay trái"} onClick={() => orbit(-0.36, 0)}>
            <OrbitIcon direction="left" />
          </button>
          <button type="button" aria-label={en ? "Rotate right" : "Xoay phải"} onClick={() => orbit(0.36, 0)}>
            <OrbitIcon direction="right" />
          </button>
          <button type="button" aria-label={en ? "Reset view" : "Đặt lại góc nhìn"} onClick={reset}>
            <OrbitIcon direction="reset" />
          </button>
        </div>
      </div>
    </div>
  );
}

export interface NetworkAtlasProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function NetworkAtlas({ locale = "vi", preview = false }: NetworkAtlasProps) {
  const en = locale === "en";
  const id = useId();
  const [selected, setSelected] = useState<NodeId>("sin");
  const current = nodes.find((node) => node.id === selected) ?? relay;
  const availability = new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 2,
  }).format(current.uptime);
  const links = current.id === relay.id ? nodes.slice(1) : [relay];

  return (
    <section lang={locale} className="vb-root vb-tech vb-network-atlas" aria-labelledby={id}>
      <header className="vb-tech-header">
        <div>
          <p className="vb-tech-kicker">
            {en ? "Asia-Pacific · Sample data" : "Châu Á – Thái Bình Dương · Dữ liệu mẫu"}
          </p>
          <h2 id={id}>{en ? "Network atlas" : "Bản đồ hạ tầng"}</h2>
        </div>
        <span className="vb-network-count">{nodes.length} {en ? "nodes" : "nút mạng"}</span>
      </header>
      <div className="vb-network-layout">
        <NetworkStage locale={locale} selected={selected} onSelect={setSelected} preview={preview} />
        <aside className="vb-network-inspector" aria-label={en ? "Node details" : "Chi tiết nút mạng"}>
          <div className="vb-network-details" aria-live="polite">
            <p className="vb-network-node-code">{current.code}</p>
            <h3>{current.city}</h3>
            <p>{current.role[locale]}</p>
            <dl>
              <div><dt>{en ? "Latency" : "Độ trễ"}</dt><dd>{current.latency} <span>ms</span></dd></div>
              <div><dt>{en ? "Availability" : "Khả dụng"}</dt><dd>{availability}</dd></div>
              <div className="vb-network-route">
                <dt>{en ? "Direct links" : "Kết nối trực tiếp"}</dt>
                <dd>{links.map(({ code }) => <span key={code}>{code}</span>)}</dd>
              </div>
            </dl>
          </div>
          <div className="vb-network-stations" role="group" aria-label={en ? "Select a node" : "Chọn nút mạng"}>
            {nodes.map((node) => (
              <button type="button" key={node.id} aria-pressed={node.id === selected} onClick={() => setSelected(node.id)}>
                {node.city}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
