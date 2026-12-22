import React from "react";

export interface SauceMixProps {
  locale?: "vi" | "en";
}
export function SauceMix({ locale = "vi" }: SauceMixProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Cay", "Chua", "Ngọt"] : ["Spicy", "Sour", "Sweet"];
  const [mix, set] = React.useState([35, 78, 53]);
  return (
    <section
      className="vb-root vb-card vb-sauce-mix vx-box vx-layout-mixer"
      lang={locale}
    >
      <header>
        <small>Bếp Phố　/　02</small>
        <h2>{t("Gia vị", "Seasoning")}</h2>
      </header>
      {names.map((n, i) => (
        <label key={n} className="vx-row">
          <span>{n}</span>
          <input
            aria-label={n}
            type="range"
            value={mix[i]}
            onChange={(e) =>
              set(mix.map((v, j) => (j === i ? +e.target.value : v)))
            }
          />
          <b>{mix[i]}</b>
        </label>
      ))}
      <button type="button" onClick={() => set([50, 50, 50])}>
        {t("Cân bằng", "Balance")}
      </button>
    </section>
  );
}
