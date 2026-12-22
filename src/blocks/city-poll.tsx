import React from "react";

export interface CityPollProps {
  locale?: "vi" | "en";
}
export function CityPoll({ locale = "vi" }: CityPollProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Vỉa hè", "Xe buýt", "Cây xanh"]
      : ["Sidewalks", "Buses", "Trees"];
  const values = [53, 39, 68];
  const [pick, set] = React.useState(-1);
  const total = values.reduce((a, b) => a + b) + Number(pick >= 0);
  return (
    <section
      className="vb-root vb-card vb-city-poll vx-box vx-layout-vote"
      lang={locale}
    >
      <header>
        <small>Nhịp Phố　/　03</small>
        <h2>{t("Ưu tiên đô thị", "Urban priorities")}</h2>
      </header>
      {names.map((n, i) => {
        const share = Math.round(
          (100 * (values[i] + Number(i === pick))) / total,
        );
        return (
          <button
            type="button"
            className="vx-meter"
            key={n}
            aria-pressed={pick === i}
            onClick={() => set(i === pick ? -1 : i)}
          >
            <span style={{ width: share + "%" }} />
            {n}
            <b>{share}%</b>
          </button>
        );
      })}
      <small>
        {total} {t("phiếu mẫu", "demo votes")}
      </small>
    </section>
  );
}
