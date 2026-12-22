import React from "react";

export interface OrbitQuestionProps {
  locale?: "vi" | "en";
}
export function OrbitQuestion({ locale = "vi" }: OrbitQuestionProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Sao Thủy", "Sao Kim", "Trái Đất"]
      : ["Mercury", "Venus", "Earth"];
  const [answer, set] = React.useState(-1);
  return (
    <section
      className="vb-root vb-card vb-orbit-question vx-box vx-layout-quiz"
      lang={locale}
    >
      <header>
        <small>Hành Tinh　/　04</small>
        <h2>{t("Hành tinh gần Mặt Trời nhất", "Closest planet to the Sun")}</h2>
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
