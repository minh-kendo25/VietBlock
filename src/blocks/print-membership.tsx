import React from "react";

export interface PrintMembershipProps {
  locale?: "vi" | "en";
}
export function PrintMembership({ locale = "vi" }: PrintMembershipProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Bản giấy", "Bản số", "Song bản"]
      : ["Print", "Digital", "Bundle"];
  const values = [48, 25, 58];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const [amount, set] = React.useState(2);
  return (
    <section
      className="vb-root vb-card vb-print-membership vx-box vx-layout-scale"
      lang={locale}
    >
      <header>
        <small>Tạp Chí Đảo　/　03</small>
        <h2>{t("Đặt báo theo kỳ", "Print subscription")}</h2>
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
        aria-label={t("tháng", "months")}
        type="range"
        min={1}
        max={12}
        value={amount}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {amount} {t("tháng", "months")}
        <b>× {cash(values[index])}</b>
      </output>
    </section>
  );
}
