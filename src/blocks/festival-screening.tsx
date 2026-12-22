import React from "react";

export interface FestivalScreeningProps {
  locale?: "vi" | "en";
}
export function FestivalScreening({
  locale = "vi",
}: FestivalScreeningProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["10:00 · Mưa", "14:30 · Cánh đồng", "20:00 · Giao lưu"]
      : ["Rain", "Fields", "Q&A"];
  const [agenda, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-festival-screening vx-box vx-layout-agenda"
      lang={locale}
    >
      <header>
        <small>Phim Độc Lập　/　01</small>
        <h2>{t("Lịch liên hoan phim", "Festival planner")}</h2>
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
