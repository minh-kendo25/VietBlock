import React from "react";

export interface VisitGridProps {
  locale?: "vi" | "en";
}
export function VisitGrid({ locale = "vi" }: VisitGridProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Tự nhiên", "Quảng cáo", "Trực tiếp"]
      : ["Organic", "Ads", "Direct"];
  const [index, setIndex] = React.useState(0);
  const [cell, select] = React.useState(8);
  const points = Array.from({ length: 28 }, (_, i) =>
    Math.round(96 * Math.abs(Math.cos((i + 3) * (index + 1) * 0.37))),
  );
  return (
    <section
      className="vb-root vb-card vb-visit-grid vx-box vx-layout-heat"
      lang={locale}
    >
      <header>
        <small>Dòng Khách　/　01</small>
        <h2>{t("Giờ truy cập", "Traffic heatmap")}</h2>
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
      <div className="vx-heat">
        {points.map((v, i) => (
          <button
            type="button"
            aria-pressed={cell === i}
            aria-label={i + 1 + " · " + v}
            key={i}
            style={{ "--heat": v + "%" } as React.CSSProperties}
            onClick={() => select(i)}
          />
        ))}
      </div>
      <output>
        {cell + 1} / 28<b>{points[cell]}</b>
      </output>
    </section>
  );
}
