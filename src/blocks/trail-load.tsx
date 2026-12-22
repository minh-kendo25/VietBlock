import React from "react";

export interface TrailLoadProps {
  locale?: "vi" | "en";
}
export function TrailLoad({ locale = "vi" }: TrailLoadProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Nước", "Bản đồ", "Áo mưa"]
      : ["Water", "Map", "Raincoat"];
  const [done, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-trail-load vx-box vx-layout-list"
      lang={locale}
    >
      <header>
        <small>Đường Mòn　/　03</small>
        <h2>{t("Đồ đi bộ", "Hiking checklist")}</h2>
      </header>
      <progress value={done.length} max={names.length} />
      {names.map((n, i) => (
        <label className="vx-row" key={n}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() =>
              set(done.includes(i) ? done.filter((k) => k !== i) : [...done, i])
            }
          />
          {done.includes(i) ? <s>{n}</s> : n}
        </label>
      ))}
      <output>
        {t("Hoàn tất", "Ready")}
        <b>
          {done.length}/{names.length}
        </b>
      </output>
    </section>
  );
}
