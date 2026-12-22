import React from "react";

export interface SalesMixProps {
  locale?: "vi" | "en";
}
export function SalesMix({ locale = "vi" }: SalesMixProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đồ uống", "Đồ ăn", "Khác"]
      : ["Drinks", "Food", "Other"];
  const values = [55, 35, 10];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-sales-mix vx-box vx-layout-donut"
      lang={locale}
    >
      <header>
        <small>Sổ Bán　/　02</small>
        <h2>{t("Cơ cấu doanh thu", "Revenue mix")}</h2>
      </header>
      <div
        className="vx-wheel"
        key={index}
        style={{ "--value": values[index] + "%" } as React.CSSProperties}
      >
        <b>{values[index]}%</b>
      </div>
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
    </section>
  );
}
