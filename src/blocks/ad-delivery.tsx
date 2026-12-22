import React from "react";

export interface AdDeliveryProps {
  locale?: "vi" | "en";
}
export function AdDelivery({ locale = "vi" }: AdDeliveryProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Báo chí", "Mạng xã hội", "Tìm kiếm"]
      : ["Press", "Social", "Search"];
  const values = [72, 91, 61];
  const [share, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-ad-delivery vx-box vx-layout-bars"
      lang={locale}
    >
      <header>
        <small>Độ Phủ　/　04</small>
        <h2>{t("Hiển thị theo kênh", "Channel impressions")}</h2>
      </header>
      {names.map((n, i) => (
        <div key={n} className="vx-meter">
          <span style={{ width: values[i] + "%" }} />
          {n}
          <b>
            {share
              ? Math.round((values[i] * 100) / values.reduce((a, b) => a + b)) +
                "%"
              : values[i] + " k"}
          </b>
        </div>
      ))}
      <button type="button" aria-pressed={share} onClick={() => set(!share)}>
        {t("Tỷ trọng", "Share")} %
      </button>
    </section>
  );
}
