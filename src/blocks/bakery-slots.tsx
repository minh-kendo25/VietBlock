import React from "react";

export interface BakerySlotsProps {
  locale?: "vi" | "en";
}
export function BakerySlots({ locale = "vi" }: BakerySlotsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["08:00", "09:30", "11:00", "13:30", "16:00", "19:00"]
      : ["08:00", "09:30", "11:00", "13:30", "16:00", "19:00"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-bakery-slots vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>Lò Bánh　/　03</small>
        <h2>{t("Khung giờ nhận bánh", "Cake pickup")}</h2>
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
