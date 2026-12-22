import React from "react";

export interface CampaignPlanProps {
  locale?: "vi" | "en";
}
export function CampaignPlan({ locale = "vi" }: CampaignPlanProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["08:00 · Ga tàu", "13:00 · Sảnh", "18:00 · Phố đi bộ"]
      : ["Station", "Lobby", "Plaza"];
  const [agenda, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-campaign-plan vx-box vx-layout-agenda"
      lang={locale}
    >
      <header>
        <small>Áp Phích　/　04</small>
        <h2>{t("Lịch chạy quảng cáo", "Ad schedule")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          className="vx-row"
          type="button"
          aria-pressed={agenda.includes(i)}
          key={n}
          onClick={() =>
            set(
              agenda.includes(i)
                ? agenda.filter((k) => k !== i)
                : [...agenda, i],
            )
          }
        >
          <b>{n.slice(0, 5)}</b>
          <span>{n.slice(8)}</span>
          {agenda.includes(i) ? "✓" : "+"}
        </button>
      ))}
      <output>
        {t("Lịch của bạn", "Your schedule")}
        <b>
          {agenda
            .map((i) => names[i].slice(0, 5))
            .sort()
            .join(" · ") || "—"}
        </b>
      </output>
    </section>
  );
}
