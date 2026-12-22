import React from "react";

export interface SprintHistoryProps {
  locale?: "vi" | "en";
}
export function SprintHistory({ locale = "vi" }: SprintHistoryProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Sprint 01", "Sprint 02", "Sprint 03"]
      : ["Sprint 01", "Sprint 02", "Sprint 03"];
  const [index, setIndex] = React.useState(0);
  const [cell, select] = React.useState(8);
  const points = Array.from({ length: 28 }, (_, i) =>
    Math.round(96 * Math.abs(Math.cos((i + 3) * (index + 1) * 0.37))),
  );
  return (
    <section
      className="vb-root vb-card vb-sprint-history vx-box vx-layout-heat"
      lang={locale}
    >
      <header>
        <small>Hiệu Suất　/　04</small>
        <h2>{t("Nhịp sprint", "Sprint activity")}</h2>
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
