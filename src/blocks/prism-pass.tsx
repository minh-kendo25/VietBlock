import React, { useId, useState } from "react";
import { useMotionEnabled } from "./theme-frame";

export interface PrismPassProps {
  locale?: "vi" | "en";
  eventName?: string;
}

export function PrismPass({
  locale = "vi",
  eventName = "PHOTON",
}: PrismPassProps) {
  const en = locale === "en";
  const motion = useMotionEnabled();
  const ticketId = useId();
  const [flipped, setFlipped] = useState(false);

  function aim(event: React.PointerEvent<HTMLDivElement>) {
    if (
      !motion ||
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const stage = event.currentTarget;
    const bounds = stage.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / bounds.height),
    );

    stage.dataset.tracking = "true";
    stage.style.setProperty("--pass-pitch", `${(0.5 - y) * 16}deg`);
    stage.style.setProperty("--pass-yaw", `${(x - 0.5) * 20}deg`);
    stage.style.setProperty("--pass-light-x", `${x * 100}%`);
    stage.style.setProperty("--pass-light-y", `${y * 100}%`);
  }

  function resetAim(event: React.PointerEvent<HTMLDivElement>) {
    const stage = event.currentTarget;
    delete stage.dataset.tracking;
    stage.style.removeProperty("--pass-pitch");
    stage.style.removeProperty("--pass-yaw");
    stage.style.removeProperty("--pass-light-x");
    stage.style.removeProperty("--pass-light-y");
  }

  return (
    <section className="vb-root vb-experiment vb-pass" lang={locale}>
      <div
        className="vb-pass-perspective"
        onPointerMove={aim}
        onPointerLeave={resetAim}
        onPointerCancel={resetAim}
      >
        <div className="vb-pass-float">
          <div className="vb-pass-tilt">
            <div
              className="vb-pass-ticket"
              id={ticketId}
              data-flipped={flipped}
            >
              <div className="vb-pass-face vb-pass-front" aria-hidden={flipped}>
                <div className="vb-pass-content">
                  <p className="vb-pass-event">
                    {en
                      ? "Light & sound exhibition"
                      : "Triển lãm ánh sáng và âm thanh"}
                  </p>
                  <h2>{eventName}</h2>
                  <time dateTime="2027-01-16T19:30">16.01.27 · 19:30</time>
                </div>
                <div className="vb-pass-foil" aria-hidden="true" />
              </div>
              <div className="vb-pass-face vb-pass-back" aria-hidden={!flipped}>
                <div className="vb-pass-content">
                  <h2>{en ? "Admission" : "Thông tin vào cửa"}</h2>
                  <dl>
                    <div>
                      <dt>{en ? "Venue" : "Địa điểm"}</dt>
                      <dd>Studio Đom Đóm</dd>
                    </div>
                    <div>
                      <dt>{en ? "Gate" : "Cổng"}</dt>
                      <dd>B · 19:00</dd>
                    </div>
                    <div>
                      <dt>{en ? "Seat" : "Ghế"}</dt>
                      <dd>C12</dd>
                    </div>
                  </dl>
                </div>
                <span className="vb-pass-barcode" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        className="vb-pass-action"
        type="button"
        aria-controls={ticketId}
        onClick={() => setFlipped((showingBack) => !showingBack)}
      >
        {flipped
          ? en
            ? "Show front"
            : "Xem mặt trước"
          : en
            ? "Flip ticket"
            : "Lật vé"}
      </button>
    </section>
  );
}
