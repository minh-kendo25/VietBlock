import React from "react";

export interface ResortDayProps {
  locale?: "vi" | "en";
  onAgenda?: (ids: number[]) => void;
}
export function ResortDay({ locale = "vi", onAgenda }: ResortDayProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["07:30 · Yoga", "10:00 · Chèo thuyền", "16:00 · Trà chiều"]
      : ["07:30 · Yoga", "Kayak", "Tea"];
  const [agenda, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-resort-day vx-box vx-layout-agenda"
      lang={locale}
    >
      <header>
        <small>Trốn Phố　/　03</small>
        <h2>{t("Lịch nghỉ dưỡng", "Resort day")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          className="vx-row"
          type="button"
          aria-pressed={agenda.includes(i)}
          key={n}
          onClick={() => {
            const next = agenda.includes(i)
              ? agenda.filter((k) => k !== i)
              : [...agenda, i];
            set(next);
            onAgenda?.(next);
          }}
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
