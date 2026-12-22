import React from "react";

export interface SalesTargetProps {
  locale?: "vi" | "en";
}
export function SalesTarget({ locale = "vi" }: SalesTargetProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Tuần", "Tháng", "Quý"] : ["Week", "Month", "Quarter"];
  const values = [63, 81, 48];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-sales-target vx-box vx-layout-gauge"
      lang={locale}
    >
      <header>
        <small>Sổ Bán　/　04</small>
        <h2>{t("Mức đạt chỉ tiêu", "Sales target")}</h2>
      </header>
      <div className="vx-dial" key={index}>
        <i
          style={{ transform: "rotate(" + (values[index] * 1.8 - 90) + "deg)" }}
        />
      </div>
      <div className="vx-big">{values[index]}%</div>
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
