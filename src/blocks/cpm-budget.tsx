import React from "react";

export interface CpmBudgetProps {
  locale?: "vi" | "en";
}
export function CpmBudget({ locale = "vi" }: CpmBudgetProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Banner", "Video", "Story"]
      : ["Banner", "Video", "Story"];
  const values = [28, 53, 37];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const [amount, set] = React.useState(2);
  return (
    <section
      className="vb-root vb-card vb-cpm-budget vx-box vx-layout-scale"
      lang={locale}
    >
      <header>
        <small>Độ Phủ　/　02</small>
        <h2>{t("Chi phí mỗi nghìn lượt", "Cost per thousand")}</h2>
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
        aria-label={t("nghìn lượt", "thousand views")}
        type="range"
        min={1}
        max={50}
        value={amount}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {amount} {t("nghìn lượt", "thousand views")}
        <b>× {cash(values[index])}</b>
      </output>
    </section>
  );
}
