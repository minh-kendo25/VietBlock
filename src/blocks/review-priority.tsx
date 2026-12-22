import React from "react";

export interface ReviewPriorityProps {
  locale?: "vi" | "en";
}
export function ReviewPriority({ locale = "vi" }: ReviewPriorityProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Tóm tắt", "Phương pháp", "Kết quả"]
      : ["Abstract", "Methods", "Results"];
  const [order, set] = React.useState([0, 1, 2]);
  function shift(i: number, j: number) {
    const next = order.slice();
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  }
  return (
    <section
      className="vb-root vb-card vb-review-priority vx-box vx-layout-rank"
      lang={locale}
    >
      <header>
        <small>Học Xá　/　04</small>
        <h2>{t("Thứ tự phản biện", "Review queue")}</h2>
      </header>
      {order.map((k, i) => (
        <div className="vx-row" key={k}>
          <small>0{i + 1}</small>
          <span>{names[k]}</span>
          <button
            type="button"
            disabled={!i}
            aria-label={"↑ " + names[k]}
            onClick={() => shift(i, i - 1)}
          >
            ↑
          </button>
          <button
            type="button"
            disabled={i === order.length - 1}
            aria-label={"↓ " + names[k]}
            onClick={() => shift(i, i + 1)}
          >
            ↓
          </button>
        </div>
      ))}
    </section>
  );
}
