import React from "react";

export interface FocalPreviewProps {
  locale?: "vi" | "en";
}
export function FocalPreview({ locale = "vi" }: FocalPreviewProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["24 mm", "50 mm", "85 mm"] : ["24 mm", "50 mm", "85 mm"];
  const values = [1, 2, 3];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-focal-preview vx-box vx-layout-zoom"
      lang={locale}
    >
      <header>
        <small>Tiêu Cự　/　01</small>
        <h2>{t("Góc nhìn ống kính", "Lens preview")}</h2>
      </header>
      <div className="vx-lens">
        <div
          className="vx-art"
          style={{ transform: "scale(" + values[index] + ")" }}
        />
      </div>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  );
}
