import React from "react";

export interface RainWatchProps {
  locale?: "vi" | "en";
}
export function RainWatch({ locale = "vi" }: RainWatchProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Mưa", "Gió", "Nắng nóng"] : ["Rain", "Wind", "Heat"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-rain-watch vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Trời Nay　/　04</small>
        <h2>{t("Theo dõi thời tiết", "Forecast alerts")}</h2>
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
