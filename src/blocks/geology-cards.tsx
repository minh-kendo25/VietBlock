import React from "react";

export interface GeologyCardsProps {
  locale?: "vi" | "en";
}
export function GeologyCards({ locale = "vi" }: GeologyCardsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Magma", "Basalt", "Quartz"]
      : ["Magma", "Basalt", "Quartz"];
  const definitions =
    locale === "vi"
      ? ["Đá nóng chảy", "Đá bazan", "Thạch anh"]
      : ["Molten rock", "Basalt rock", "Quartz crystal"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [open, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-geology-cards vx-box vx-layout-flip"
      lang={locale}
    >
      <header>
        <small>Địa Tầng　/　04</small>
        <h2>{t("Thẻ địa chất", "Geology flashcards")}</h2>
      </header>
      <button
        type="button"
        className="vx-flip"
        aria-pressed={open}
        onClick={() => set(!open)}
      >
        <small>↻</small>
        <strong key={index + ":" + open}>
          {open ? definitions[index] : label}
        </strong>
      </button>
      <div className="vx-row">
        <button
          type="button"
          aria-label={t("Trước", "Previous")}
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <span>{index + 1} / 3</span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </div>
    </section>
  );
}
