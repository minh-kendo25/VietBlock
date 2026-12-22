import React from "react";

export interface NewsWireProps {
  locale?: "vi" | "en";
}
export function NewsWire({ locale = "vi" }: NewsWireProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["07:20 · Mở đường", "09:10 · Khai mạc", "16:45 · Diễu hành"]
      : ["07:20 · Open streets", "09:10 · Opening ceremony", "16:45 · Parade"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-news-wire vx-box vx-layout-timeline"
      lang={locale}
    >
      <header>
        <small>Nhịp Phố　/　01</small>
        <h2>{t("Dòng tin trong ngày", "Live news wire")}</h2>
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
