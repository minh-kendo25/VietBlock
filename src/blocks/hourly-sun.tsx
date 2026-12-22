import React from "react";

export interface HourlySunProps {
  locale?: "vi" | "en";
  onHour?: (hour: number) => void;
}
export function HourlySun({ locale = "vi", onHour }: HourlySunProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Xuân", "Hạ", "Đông"] : ["Spring", "Summer", "Winter"];
  const values = [12, 14, 10];
  const [index, setIndex] = React.useState(0);
  const [hour, set] = React.useState(10);
  const pos = (hour - 12) / values[index] + 0.5;
  return (
    <section
      className="vb-root vb-card vb-hourly-sun vx-box vx-layout-sun"
      lang={locale}
    >
      <header>
        <small>Trời Nay　/　02</small>
        <h2>{t("Đường đi mặt trời", "Sun path")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="vx-sky">
        <i
          style={{
            left: ((hour - 5) * 100) / 14 + "%",
            bottom: Math.sin(Math.PI * pos) * 68 + "%",
          }}
        />
      </div>
      <input
        type="range"
        aria-label={t("Giờ", "Hour")}
        min={5}
        max={19}
        value={hour}
        onChange={(e) => {
          set(+e.target.value);
          onHour?.(+e.target.value);
        }}
      />
      <output>{hour}:00</output>
    </section>
  );
}
