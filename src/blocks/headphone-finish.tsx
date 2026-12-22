import React from "react";

export interface HeadphoneFinishProps {
  locale?: "vi" | "en";
}
export function HeadphoneFinish({ locale = "vi" }: HeadphoneFinishProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["#fe6040", "#228c8b", "#27283b"]
      : ["#fe6040", "#228c8b", "#27283b"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-headphone-finish vx-box vx-layout-palette"
      lang={locale}
    >
      <header>
        <small>Stereo　/　01</small>
        <h2>{t("Màu tai nghe", "Headphone finish")}</h2>
      </header>
      <div className="vx-swatch" key={index} style={{ background: label }}>
        <svg viewBox="0 0 220 120" aria-hidden="true">
          <path
            d="M54 70V60A56 49 0 0 1 166 60V70M54 60H76V104H54ZM166 60H144V104H166Z"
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
