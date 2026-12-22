import React from "react";

export interface TeaNotesProps {
  locale?: "vi" | "en";
}
export function TeaNotes({ locale = "vi" }: TeaNotesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? [
          "Chậm một nhịp để cảm nhận hương.",
          "Nước trong làm vị trà sáng.",
          "Lá trà giữ hơi sương.",
        ]
      : [
          "Slow down to find the aroma.",
          "Clear water brightens tea.",
          "Leaves hold the mist.",
        ];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-tea-notes vx-box vx-layout-quote"
      lang={locale}
    >
      <header>
        <small>Hiên Trà　/　04</small>
        <h2>{t("Lời người làm trà", "Tea makers")}</h2>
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
