import React from "react";

export interface PromoSlotsProps {
  locale?: "vi" | "en";
}
export function PromoSlots({ locale = "vi" }: PromoSlotsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["09:00", "10:00", "11:00", "14:00", "15:00", "17:00"]
      : ["09:00", "10:00", "11:00", "14:00", "15:00", "17:00"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-promo-slots vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>Bật Sóng　/　02</small>
        <h2>{t("Giờ trải nghiệm", "Experience slots")}</h2>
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
