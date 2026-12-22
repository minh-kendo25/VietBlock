import React from "react";

export interface ManuscriptFlowProps {
  locale?: "vi" | "en";
}
export function ManuscriptFlow({ locale = "vi" }: ManuscriptFlowProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đề cương", "Bản nháp", "Bình duyệt"]
      : ["Outline", "Draft", "Review"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-manuscript-flow vx-box vx-layout-steps"
      lang={locale}
    >
      <header>
        <small>Học Xá　/　03</small>
        <h2>{t("Tiến độ bản thảo", "Manuscript stages")}</h2>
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
