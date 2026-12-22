import React from "react";

export interface ShoeSizeProps {
  locale?: "vi" | "en";
}
export function ShoeSize({ locale = "vi" }: ShoeSizeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["36", "37", "38", "39", "40", "41"]
      : ["36", "37", "38", "39", "40", "41"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-shoe-size vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>Bước Nhẹ　/　03</small>
        <h2>{t("Chọn cỡ EU", "EU size picker")}</h2>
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
