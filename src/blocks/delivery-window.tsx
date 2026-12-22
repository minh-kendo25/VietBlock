import React from "react";

export interface DeliveryWindowProps {
  locale?: "vi" | "en";
}
export function DeliveryWindow({ locale = "vi" }: DeliveryWindowProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["08:30", "10:30", "12:30", "14:30", "16:30", "18:30"]
      : ["08:30", "10:30", "12:30", "14:30", "16:30", "18:30"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-delivery-window vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>Xưởng Bàn　/　04</small>
        <h2>{t("Giờ giao nội thất", "Furniture delivery")}</h2>
      </header>
      <div className="vx-grid">
        {names.map((n, i) => (
          <button
            type="button"
            disabled={i === 2}
            key={n}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {n}
          </button>
        ))}
      </div>
      <output>
        {t("Đã chọn", "Selected")} <b>{label}</b>
      </output>
    </section>
  );
}
