import React from "react";

export interface ConversionPathProps {
  locale?: "vi" | "en";
}
export function ConversionPath({ locale = "vi" }: ConversionPathProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Truy cập", "Xem hàng", "Mua hàng"]
      : ["Visits", "Products", "Orders"];
  const values = [100, 64, 19];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-conversion-path vx-box vx-layout-layers"
      lang={locale}
    >
      <header>
        <small>Dòng Khách　/　03</small>
        <h2>{t("Phễu chuyển đổi", "Conversion funnel")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          className="vx-layer"
          key={n}
          aria-pressed={index === i}
          onClick={() => setIndex(i)}
          style={{ width: 60 + values[i] * 0.4 + "%" }}
        >
          {n}
        </button>
      ))}
      <output>
        {label}
        <b>{values[index]}%</b>
      </output>
    </section>
  );
}
