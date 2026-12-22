import React from "react";

export interface ShoeDyeProps {
  locale?: "vi" | "en";
}
export function ShoeDye({ locale = "vi" }: ShoeDyeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["#ca3737", "#1753aa", "#c09253"]
      : ["#ca3737", "#1753aa", "#c09253"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-shoe-dye vx-box vx-layout-palette"
      lang={locale}
    >
      <header>
        <small>Bước Nhẹ　/　02</small>
        <h2>{t("Màu giày", "Shoe colour")}</h2>
      </header>
      <div className="vx-swatch" key={index} style={{ background: label }}>
        <svg viewBox="0 0 220 120" aria-hidden="true">
          <path
            d="M22 45L56 60L92 29Q135 70 181 74Q208 78 197 95H22ZM24 84H190M97 48L82 61M114 58L99 71"
            fill="none"
            stroke="white"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>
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
