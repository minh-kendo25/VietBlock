import React from "react";

export interface SalesLeadersProps {
  locale?: "vi" | "en";
}
export function SalesLeaders({ locale = "vi" }: SalesLeadersProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trà nhài", "Latte", "Soda"]
      : ["Jasmine", "Latte", "Soda"];
  const values = [64, 92, 37];
  const [share, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-sales-leaders vx-box vx-layout-bars"
      lang={locale}
    >
      <header>
        <small>Sổ Bán　/　03</small>
        <h2>{t("Xếp hạng sản phẩm", "Product leaders")}</h2>
      </header>
      {names.map((n, i) => (
        <div key={n} className="vx-meter">
          <span style={{ width: values[i] + "%" }} />
          {n}
          <b>
            {share
              ? Math.round((values[i] * 100) / values.reduce((a, b) => a + b)) +
                "%"
              : values[i] + ""}
          </b>
        </div>
      ))}
      <button type="button" aria-pressed={share} onClick={() => set(!share)}>
        {t("Tỷ trọng", "Share")} %
      </button>
    </section>
  );
}
