import React from "react";

export interface CakeBundleProps {
  locale?: "vi" | "en";
}
export function CakeBundle({ locale = "vi" }: CakeBundleProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Nhỏ", "Vừa", "Tiệc"] : ["Small", "Medium", "Party"];
  const values = [120, 210, 360];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-cake-bundle vx-box vx-layout-plans"
      lang={locale}
    >
      <header>
        <small>Lò Bánh　/　01</small>
        <h2>{t("Hộp bánh", "Cake bundles")}</h2>
      </header>
      <div className="vx-plans">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <small>{"0" + (i + 1)}</small>
            <strong>{n}</strong>
            <b>{cash(values[i])}</b>
            {i === index ? "✓" : "○"}
          </button>
        ))}
      </div>
      <output>
        {t("Lựa chọn", "Selection")}
        <b>{label}</b>
      </output>
    </section>
  );
}
