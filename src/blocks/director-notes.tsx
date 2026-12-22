import React from "react";

export interface DirectorNotesProps {
  locale?: "vi" | "en";
}
export function DirectorNotes({ locale = "vi" }: DirectorNotesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? [
          "Ánh sáng kể chuyện trước cả lời thoại.",
          "Tôi dựng phim theo nhịp mưa.",
          "Một khoảng lặng cũng là âm thanh.",
        ]
      : [
          "Light speaks before dialogue.",
          "Rain set the rhythm of the edit.",
          "Silence is a sound.",
        ];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-director-notes vx-box vx-layout-quote"
      lang={locale}
    >
      <header>
        <small>Phim Độc Lập　/　04</small>
        <h2>{t("Ghi chú đạo diễn", "Director notes")}</h2>
      </header>
      <blockquote key={index}>“{label}”</blockquote>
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
