import React from "react";

export interface WorkloadMixProps {
  locale?: "vi" | "en";
}
export function WorkloadMix({ locale = "vi" }: WorkloadMixProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Họp", "Thiết kế", "Nghiên cứu"]
      : ["Meetings", "Design", "Research"];
  const [mix, set] = React.useState([35, 78, 53]);
  return (
    <section
      className="vb-root vb-card vb-workload-mix vx-box vx-layout-mixer"
      lang={locale}
    >
      <header>
        <small>Hiệu Suất　/　02</small>
        <h2>{t("Phân bổ giờ", "Hours allocation")}</h2>
      </header>
      {names.map((n, i) => (
        <label key={n} className="vx-row">
          <span>{n}</span>
          <input
            aria-label={n}
            type="range"
            value={mix[i]}
            onChange={(e) =>
              set(mix.map((v, j) => (j === i ? +e.target.value : v)))
            }
          />
          <b>{mix[i]}</b>
        </label>
      ))}
      <button type="button" onClick={() => set([50, 50, 50])}>
        {t("Cân bằng", "Balance")}
      </button>
    </section>
  );
}
