import React from "react";

export interface LibraryRentalProps {
  locale?: "vi" | "en";
}
export function LibraryRental({ locale = "vi" }: LibraryRentalProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Tuần", "Tháng", "Quý"] : ["Week", "Month", "Quarter"];
  const values = [35, 90, 220];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-library-rental vx-box vx-layout-plans"
      lang={locale}
    >
      <header>
        <small>Mọt Sách　/　04</small>
        <h2>{t("Gói thuê sách", "Book rentals")}</h2>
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
