import React from "react";

export interface DeskWidthProps {
  locale?: "vi" | "en";
}
export function DeskWidth({ locale = "vi" }: DeskWidthProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = locale === "vi" ? ["cm", "cm", "cm"] : ["cm", "cm", "cm"];
  const values = [120, 150, 180];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [pct, set] = React.useState(60);
  return (
    <section
      className="vb-root vb-card vb-desk-width vx-box vx-layout-ruler"
      lang={locale}
    >
      <header>
        <small>Xưởng Bàn　/　02</small>
        <h2>{t("Kích thước mặt bàn", "Desktop width")}</h2>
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
      <div className="vx-ruler">
        <i style={{ left: pct + "%" }} />
      </div>
      <input
        type="range"
        aria-label={t("Vị trí", "Position")}
        value={pct}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {pct}%
        <b>
          {Math.round((values[index] * pct) / 100)} {label}
        </b>
      </output>
    </section>
  );
}
