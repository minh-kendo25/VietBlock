import React, { useState } from "react";
export interface TideChartProps {
  locale?: "vi" | "en";
}
export function TideChart({ locale = "vi" }: TideChartProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [hour, setHour] = useState(9);
  const tide = (n: number) =>
    1.7 +
    0.82 * Math.sin((n * Math.PI) / 6 - 1.8) +
    0.31 * Math.cos((n * Math.PI) / 12);
  const y = (n: number) => 232 - 70 * tide(n);
  const curve = Array.from(
    { length: 97 },
    (_, i) => (i ? "L" : "M") + i * 7.5 + " " + y(i / 4),
  ).join(" ");
  const stamp = String(hour).padStart(2, "0") + ":00";
  return (
    <section className="vb-root vb-print vb-tide-chart" lang={locale}>
      <small>
        {t("PHÚ YÊN  /  SỐ LIỆU MÔ PHỎNG", "PHÚ YÊN  /  SIMULATED DATA")}
      </small>
      <h2>
        {tide(hour).toFixed(2)} m{" "}
        <span>
          {stamp} {tide(hour + 0.1) > tide(hour) ? "↗" : "↘"}
        </span>
      </h2>
      <svg viewBox="-12 0 744 255" aria-hidden="true">
        <circle cx={hour * 30} cy={y(hour)} r="44" fill="#ff9861" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={"M" + i * 60 + " 0v242"}
            stroke="currentColor"
            opacity=".16"
            strokeDasharray="3 5"
          />
        ))}
        <path d={curve + "V240H0Z"} fill="#128d95" opacity=".8" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            className="vb-tide-line"
            key={i}
            d={curve}
            transform={"translate(0 " + i * 8 + ")"}
            fill="none"
            stroke="#acffee"
            opacity={1 - i * 0.073}
            strokeWidth="2"
          />
        ))}
        <path
          d={"M" + hour * 30 + " " + y(hour) + "V240"}
          stroke="white"
          strokeWidth="2"
        />
        <circle
          cx={hour * 30}
          cy={y(hour)}
          r="9"
          fill="#112e4e"
          stroke="white"
          strokeWidth="4"
        />
      </svg>
      <input
        aria-label={t("Giờ", "Hour")}
        aria-valuetext={stamp}
        type="range"
        value={hour}
        max="23"
        onChange={(e) => setHour(+e.target.value)}
      />
      <div className="vb-hours">
        {[0, 6, 12, 18, 23].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={n === hour}
            onClick={() => setHour(n)}
          >
            {n}h
          </button>
        ))}
      </div>
    </section>
  );
}
