import React from "react";

export interface ParcelProgressProps {
  locale?: "vi" | "en";
}
export function ParcelProgress({ locale = "vi" }: ParcelProgressProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đóng hộp", "Bàn giao", "Đã đến"]
      : ["Boxing", "Dispatch", "Arrived"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-parcel-progress vx-box vx-layout-steps"
      lang={locale}
    >
      <header>
        <small>Bước Nhẹ　/　04</small>
        <h2>{t("Hành trình kiện hàng", "Parcel progress")}</h2>
      </header>
      <progress max={3} value={index + 1} />
      <div className="vx-big" key={index}>
        {label}
      </div>
      <div className="vx-row">
        <button
          type="button"
          disabled={!index}
          onClick={() => setIndex(index - 1)}
        >
          ← {t("Trước", "Back")}
        </button>
        <span />
        <button type="button" onClick={() => setIndex((index + 1) % 3)}>
          {index === 2 ? t("Làm lại", "Reset") : t("Tiếp →", "Next →")}
        </button>
      </div>
    </section>
  );
}
