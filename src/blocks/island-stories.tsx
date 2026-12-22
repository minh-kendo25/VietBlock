import React from "react";

export interface IslandStoriesProps {
  locale?: "vi" | "en";
}
export function IslandStories({ locale = "vi" }: IslandStoriesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? [
          "Ở cuối con dốc là biển.",
          "Đêm rực lên màu mực.",
          "Đảo thức khi tàu về.",
        ]
      : [
          "The road ends at the sea.",
          "The night glows like ink.",
          "The island wakes to the boats.",
        ];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-island-stories vx-box vx-layout-quote"
      lang={locale}
    >
      <header>
        <small>Tạp Chí Đảo　/　02</small>
        <h2>{t("Trích đoạn ký sự", "Travel writing")}</h2>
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
