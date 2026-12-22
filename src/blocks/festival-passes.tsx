import React from "react";

export interface FestivalPassesProps {
  locale?: "vi" | "en";
}
export function FestivalPasses({ locale = "vi" }: FestivalPassesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Một buổi", "Cả ngày", "Ba ngày"]
      : ["Single show", "Day pass", "Weekend"];
  const values = [65, 145, 320];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-festival-passes vx-box vx-layout-plans"
      lang={locale}
    >
      <header>
        <small>Phim Độc Lập　/　02</small>
        <h2>{t("Vé xem liên hoan", "Festival passes")}</h2>
      </header>
      <div className="vx-plans">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <small>{"0" + (i + 1)}</small>
            <strong>{n}</strong>
            <b>{cash(values[i])}</b>
            {i === index ? "✓" : "○"}
          </button>
        ))}
      </div>
      <output>
        {t("Lựa chọn", "Selection")}
        <b>{label}</b>
      </output>
    </section>
  );
}
