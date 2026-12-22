import React from "react";

export interface SignalQuizProps {
  locale?: "vi" | "en";
}
export function SignalQuiz({ locale = "vi" }: SignalQuizProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Hertz", "Watt", "Volt"] : ["Hertz", "Watt", "Volt"];
  const [answer, set] = React.useState(-1);
  return (
    <section
      className="vb-root vb-card vb-signal-quiz vx-box vx-layout-quiz"
      lang={locale}
    >
      <header>
        <small>Mạch Số　/　04</small>
        <h2>{t("Đơn vị tần số", "Frequency unit")}</h2>
      </header>
      {[2, 0, 1].map((i) => (
        <button
          type="button"
          className="vx-row"
          aria-pressed={answer === i}
          key={i}
          onClick={() => set(i)}
        >
          {names[i]}
        </button>
      ))}
      <output>
        {answer < 0
          ? t("Chọn một đáp án", "Pick one")
          : answer === 0
            ? t("✓ Chính xác", "✓ Correct")
            : t("Thử lại", "Try again")}
      </output>
    </section>
  );
}
