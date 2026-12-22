import React from "react";

export interface RainDaysProps {
  locale?: "vi" | "en";
}
export function RainDays({ locale = "vi" }: RainDaysProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Tháng 5", "Tháng 6", "Tháng 7"]
      : ["May", "June", "July"];
  const [index, setIndex] = React.useState(0);
  const [cell, select] = React.useState(8);
  const points = Array.from({ length: 28 }, (_, i) =>
    Math.round(96 * Math.abs(Math.cos((i + 3) * (index + 1) * 0.37))),
  );
  return (
    <section
      className="vb-root vb-card vb-rain-days vx-box vx-layout-heat"
      lang={locale}
    >
      <header>
        <small>Mùa Mưa　/　01</small>
        <h2>{t("Lịch mưa", "Rain calendar")}</h2>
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
        {cell + 1} / 28<b>{points[cell]} mm</b>
      </output>
    </section>
  );
}
