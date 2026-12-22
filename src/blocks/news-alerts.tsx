import React from "react";

export interface NewsAlertsProps {
  locale?: "vi" | "en";
}
export function NewsAlerts({ locale = "vi" }: NewsAlertsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Thời sự", "Giao thông", "Giáo dục"]
      : ["Headlines", "Traffic", "Education"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-news-alerts vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Nhịp Phố　/　04</small>
        <h2>{t("Chủ đề nhận tin", "News alerts")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          key={n}
          className="vx-row vx-switch"
          role="switch"
          aria-checked={on[i]}
          onClick={() => set(on.map((x, k) => (k === i ? !x : x)))}
        >
          <span>{n}</span>
          <i />
        </button>
      ))}
      <output>
        {t("Đang bật", "Enabled")}
        <b>
          {on.filter(Boolean).length}/{on.length}
        </b>
      </output>
    </section>
  );
}
