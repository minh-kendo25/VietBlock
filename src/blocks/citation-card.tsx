import React from "react";

export interface CitationCardProps {
  locale?: "vi" | "en";
}
export function CitationCard({ locale = "vi" }: CitationCardProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["APA", "MLA", "IEEE"] : ["APA", "MLA", "IEEE"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const refs = [
    "An, M. (2025). Đồng bằng. VietBlock.",
    "An, Minh. Đồng bằng. VietBlock, 2025.",
    "M. An, “Đồng bằng,” VietBlock, 2025.",
  ];
  return (
    <section
      className="vb-root vb-card vb-citation-card vx-box vx-layout-citation"
      lang={locale}
    >
      <header>
        <small>Học Xá　/　02</small>
        <h2>{t("Trích dẫn nhanh", "Citation builder")}</h2>
      </header>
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
      <textarea
        aria-label={label}
        readOnly
        value={refs[index]}
        onFocus={(e) => e.currentTarget.select()}
      />
      <small>
        {t(
          "Chọn để sao chép trích dẫn mẫu",
          "Select to copy the sample citation",
        )}
      </small>
    </section>
  );
}
