import React from "react";

export interface DishPollProps {
  locale?: "vi" | "en";
}
export function DishPoll({ locale = "vi" }: DishPollProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Bánh cuốn", "Bún riêu", "Cơm tấm"]
      : ["Rice rolls", "Crab noodles", "Broken rice"];
  const values = [26, 19, 31];
  const [pick, set] = React.useState(-1);
  const total = values.reduce((a, b) => a + b) + Number(pick >= 0);
  return (
    <section
      className="vb-root vb-card vb-dish-poll vx-box vx-layout-vote"
      lang={locale}
    >
      <header>
        <small>Bếp Phố　/　04</small>
        <h2>{t("Món mới tuần sau", "Next week's special")}</h2>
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
