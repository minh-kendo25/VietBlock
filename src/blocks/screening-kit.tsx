import React from "react";

export interface ScreeningKitProps {
  locale?: "vi" | "en";
}
export function ScreeningKit({ locale = "vi" }: ScreeningKitProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Vé điện tử", "Áo khoác", "Bình nước"]
      : ["Digital ticket", "Jacket", "Water bottle"];
  const [done, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-screening-kit vx-box vx-layout-list"
      lang={locale}
    >
      <header>
        <small>Rạp Trên Mây　/　04</small>
        <h2>{t("Túi đồ đi xem phim", "Movie night kit")}</h2>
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
