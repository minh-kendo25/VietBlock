import React from "react";

export interface IssuePriorityProps {
  locale?: "vi" | "en";
}
export function IssuePriority({ locale = "vi" }: IssuePriorityProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trễ đồng bộ", "Vỡ bố cục", "Thiếu nhãn"]
      : ["Sync delay", "Layout shift", "Missing label"];
  const [order, set] = React.useState([0, 1, 2]);
  function shift(i: number, j: number) {
    const next = order.slice();
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  }
  return (
    <section
      className="vb-root vb-card vb-issue-priority vx-box vx-layout-rank"
      lang={locale}
    >
      <header>
        <small>Ship Log　/　03</small>
        <h2>{t("Xếp ưu tiên lỗi", "Issue priority")}</h2>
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
