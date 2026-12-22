import React from "react";

export interface TideWindowProps {
  locale?: "vi" | "en";
}
export function TideWindow({ locale = "vi" }: TideWindowProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["05:40 · Nước lên", "11:10 · Đỉnh triều", "18:30 · Nước ròng"]
      : ["05:40 · Rising", "11:10 · High", "18:30 · Low"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-tide-window vx-box vx-layout-timeline"
      lang={locale}
    >
      <header>
        <small>Gió Biển　/　04</small>
        <h2>{t("Mốc thủy triều", "Tide events")}</h2>
      </header>
      <div className="vx-line">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {n.split(" · ")[0]}
          </button>
        ))}
      </div>
      <div className="vx-big" key={index}>
        {label.split(" · ")[1]}
      </div>
      <div className="vx-row">
        <button
          type="button"
          aria-label={t("Trước", "Previous")}
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <span>{index + 1} / 3</span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </div>
    </section>
  );
}
