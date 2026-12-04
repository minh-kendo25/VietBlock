import React, { useState } from "react";

export interface PrismPassProps {
  locale?: "vi" | "en";
  eventName?: string;
}

export function PrismPass({
  locale = "vi",
  eventName = "PHOTON",
}: PrismPassProps) {
  const en = locale === "en";
  const [flipped, setFlipped] = useState(false);
  return (
    <section className="vb-root vb-experiment vb-pass" lang={locale}>
      <div className="vb-pass-perspective">
        <div className="vb-pass-ticket" data-flipped={flipped}>
          <div className="vb-pass-face vb-pass-front" aria-hidden={flipped}>
            <div>
              <p>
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
            <div>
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
      <button
        className="vb-exp-action"
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped(!flipped)}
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
