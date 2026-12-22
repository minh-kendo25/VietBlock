import React from "react";

export interface CakeStepsProps {
  locale?: "vi" | "en";
}
export function CakeSteps({ locale = "vi" }: CakeStepsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trộn bột", "Nướng", "Trang trí"]
      : ["Mix", "Bake", "Decorate"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-cake-steps vx-box vx-layout-steps"
      lang={locale}
    >
      <header>
        <small>Lò Bánh　/　04</small>
        <h2>{t("Tiến độ làm bánh", "Baking stages")}</h2>
      </header>
      <progress max={3} value={index + 1} />
      <div className="vx-big" key={index}>
        {label}
      </div>
      <div className="vx-row">
        <button
          type="button"
          disabled={!index}
          onClick={() => setIndex(index - 1)}
        >
          ← {t("Trước", "Back")}
        </button>
        <span />
        <button type="button" onClick={() => setIndex((index + 1) % 3)}>
          {index === 2 ? t("Làm lại", "Reset") : t("Tiếp →", "Next →")}
        </button>
      </div>
    </section>
  );
}
