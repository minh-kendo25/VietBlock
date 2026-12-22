import React from "react";

export interface NightEquipmentProps {
  locale?: "vi" | "en";
}
export function NightEquipment({ locale = "vi" }: NightEquipmentProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Ống nhòm", "Chân đế", "Bản đồ sao"]
      : ["Binoculars", "Mount", "Sky chart"];
  const [done, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-night-equipment vx-box vx-layout-list"
      lang={locale}
    >
      <header>
        <small>Lịch Trăng　/　04</small>
        <h2>{t("Bộ dụng cụ thiên văn", "Sky kit")}</h2>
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
