import React from "react";

export interface WoodGrainProps {
  locale?: "vi" | "en";
}
export function WoodGrain({ locale = "vi" }: WoodGrainProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["#905a36", "#ceaa77", "#543533"]
      : ["#905a36", "#ceaa77", "#543533"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-wood-grain vx-box vx-layout-palette"
      lang={locale}
    >
      <header>
        <small>Xưởng Bàn　/　01</small>
        <h2>{t("Bề mặt gỗ", "Wood finishes")}</h2>
      </header>
      <div className="vx-swatch" key={index} style={{ background: label }}>
        <svg viewBox="0 0 220 120" aria-hidden="true">
          <path
            d="M23 50L64 22H193L157 50ZM23 50V100M157 50V100M193 22V75M64 50V86"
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
