import React from "react";

export interface CloudCostProps {
  locale?: "vi" | "en";
}
export function CloudCost({ locale = "vi" }: CloudCostProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Nano", "Micro", "Pro"] : ["Nano", "Micro", "Pro"];
  const values = [75, 155, 320];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const [amount, set] = React.useState(2);
  return (
    <section
      className="vb-root vb-card vb-cloud-cost vx-box vx-layout-scale"
      lang={locale}
    >
      <header>
        <small>Cloud Nine　/　01</small>
        <h2>{t("Dự toán máy chủ", "Server estimate")}</h2>
      </header>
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
      <div className="vx-big" key={index}>
        {cash(values[index] * amount)}
      </div>
      <input
        aria-label={t("máy", "servers")}
        type="range"
        min={1}
        max={20}
        value={amount}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {amount} {t("máy", "servers")}
        <b>× {cash(values[index])}</b>
      </output>
    </section>
  );
}
