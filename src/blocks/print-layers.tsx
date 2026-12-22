import React, { useState } from "react";
export interface PrintLayersProps {
  locale?: "vi" | "en";
}
export function PrintLayers({ locale = "vi" }: PrintLayersProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [offset, shift] = useState(32),
    [angle, rotate] = useState(12),
    [ink, setInk] = useState(0);
  const colors = [
    ["#fa4134", "#127cbb"],
    ["#ff3382", "#fea60e"],
    ["#5cad78", "#6748e2"],
  ];
  return (
    <section className="vb-root vb-print vb-print-layers" lang={locale}>
      <div className="vb-plates">
        <svg viewBox="0 0 360 390" aria-hidden="true">
          {colors[ink].map((color, index) => (
            <g
              key={color}
              fill={color}
              transform={
                "translate(" +
                (180 + (index ? offset : -offset)) +
                " 195) rotate(" +
                (index ? -angle : angle) +
                ")"
              }
            >
              {Array.from({ length: 14 }, (_, i) => (
                <ellipse
                  key={i}
                  cy="-83"
                  rx="21"
                  ry="54"
                  transform={"rotate(" + (i * 360) / 14 + ")"}
                />
              ))}
              <circle r="25" />
            </g>
          ))}
          <path
            stroke="#362d29"
            fill="none"
            d="M13 25h24m-12 -12v24M323 25h24m-12 -12v24M13 365h24m-12 -12v24M323 365h24m-12 -12v24"
          />
        </svg>
      </div>
      <div className="vb-print-tools">
        <small>RISO　/　0{ink + 1}</small>
        <h2>{t("Hai lớp mực", "Two inks")}</h2>
        <label>
          {t("Độ lệch", "Offset")} · {offset} px
          <input
            type="range"
            max="40"
            value={offset}
            onChange={(e) => shift(+e.target.value)}
          />
        </label>
        <label>
          {t("Góc xoay", "Angle")} · {angle}°
          <input
            type="range"
            max="90"
            value={angle}
            onChange={(e) => rotate(+e.target.value)}
          />
        </label>
        <div className="vb-pick">
          {colors.map(([a, b], i) => (
            <button
              key={i}
              type="button"
              aria-label={t("Cặp màu ", "Ink pair ") + (i + 1)}
              aria-pressed={ink === i}
              style={{
                background:
                  "linear-gradient(110deg," + a + " 50%," + b + " 50%)",
              }}
              onClick={() => setInk(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
