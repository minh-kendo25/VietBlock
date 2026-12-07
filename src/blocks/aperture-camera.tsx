import React, { useRef, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

export interface ApertureCameraProps {
  locale?: "vi" | "en";
  modelName?: string;
  preview?: boolean;
}

const finishes = [
  ["silver", "Bạc xước", "Brushed silver"],
  ["graphite", "Than chì", "Graphite"],
  ["amber", "Đồng hổ phách", "Amber bronze"],
] as const;
const rotationKeys: Record<string, readonly [number, number]> = {
  ArrowLeft: [0, -12], ArrowRight: [0, 12], ArrowUp: [-10, 0], ArrowDown: [10, 0],
};

export function ApertureCamera({ locale = "vi", modelName = "KHUNG 01", preview = false }: ApertureCameraProps) {
  const en = locale === "en";
  const motion = useMotionEnabled();
  const [finish, setFinish] = useState<(typeof finishes)[number][0]>("silver");
  const [lens, setLens] = useState(50);
  const [angle, setAngle] = useState({ x: -14, y: -25 });
  const drag = useRef<{ id: number; x: number; y: number; pitch: number; yaw: number } | null>(null);

  function rotate(x: number, y: number) {
    setAngle({ x: Math.max(-62, Math.min(62, x)), y: ((y % 360) + 360) % 360 });
  }
  function stopDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  return (
    <section className="vb-root vb-aperture" lang={locale} data-finish={finish} data-motion={motion && !preview}>
      <div className="vb-aperture-copy">
        <p className="vb-new-kicker">{en ? "35 mm film camera" : "Máy ảnh phim 35 mm"}</p>
        <h2>{modelName}</h2>
        {!preview && <p>{en ? "Choose a finish, change the lens and turn the camera to inspect it." : "Đổi lớp hoàn thiện, chỉnh ống kính và xoay máy để xem từng mặt."}</p>}
        {!preview && (
          <div className="vb-aperture-controls">
            <fieldset>
              <legend>{en ? "Finish" : "Lớp hoàn thiện"}</legend>
              {finishes.map(([value, vi, english]) => (
                <button type="button" key={value} data-finish={value} aria-pressed={finish === value} onClick={() => setFinish(value)}>
                  <span aria-hidden="true" />{en ? english : vi}
                </button>
              ))}
            </fieldset>
            <label>
              <span>{en ? "Focal length" : "Tiêu cự"} <strong>{lens} mm</strong></span>
              <input type="range" min={28} max={85} value={lens} onChange={(event) => setLens(event.currentTarget.valueAsNumber)} />
            </label>
          </div>
        )}
      </div>
      <div
        className="vb-aperture-stage"
        role={preview ? undefined : "group"}
        aria-label={preview ? undefined : en ? "3D camera. Drag or use arrow keys to rotate." : "Máy ảnh 3D. Kéo hoặc dùng phím mũi tên để xoay."}
        tabIndex={preview ? undefined : 0}
        onPointerDown={(event) => {
          if (preview || !event.isPrimary || event.button !== 0) return;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, pitch: angle.x, yaw: angle.y };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (start?.id !== event.pointerId) return;
          rotate(start.pitch - (event.clientY - start.y) * .48, start.yaw + (event.clientX - start.x) * .58);
        }}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onKeyDown={(event) => {
          const delta = rotationKeys[event.key];
          if (!delta) return;
          event.preventDefault();
          rotate(angle.x + delta[0], angle.y + delta[1]);
        }}
      >
        <div aria-hidden="true" className="vb-aperture-shadow" />
        <div aria-hidden="true" className="vb-aperture-float">
          <div className="vb-aperture-model" style={{
            "--camera-pitch": `${angle.x}deg`, "--camera-yaw": `${angle.y}deg`,
            "--lens-extension": (lens - 28) / 57,
          } as React.CSSProperties}>
            <div className="vb-camera-face vb-camera-front">
              <span className="vb-camera-mark">{modelName}</span>
              <span className="vb-camera-window" />
              <span className="vb-camera-grip" />
            </div>
            <div className="vb-camera-face vb-camera-back"><span /></div>
            <div className="vb-camera-face vb-camera-top"><span /><span /></div>
            <div className="vb-camera-face vb-camera-bottom" />
            <div className="vb-camera-face vb-camera-left" />
            <div className="vb-camera-face vb-camera-right" />
            <div className="vb-camera-lens">
              {Array.from({ length: 9 }, (_, index) => (
                <span className="vb-lens-rib" key={index} style={{ "--rib": index } as React.CSSProperties} />
              ))}
              <span className="vb-lens-face"><span /></span>
            </div>
          </div>
        </div>
        {!preview && <button className="vb-camera-reset" type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => setAngle({ x: -14, y: -25 })}>{en ? "Reset view" : "Về góc đầu"}</button>}
      </div>
    </section>
  );
}
