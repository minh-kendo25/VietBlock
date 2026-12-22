import React from "react";

export interface CampaignToneProps {
  locale?: "vi" | "en";
}
export function CampaignTone({ locale = "vi" }: CampaignToneProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["#f84e26", "#154fa1", "#248262"]
      : ["#f84e26", "#154fa1", "#248262"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-campaign-tone vx-box vx-layout-palette"
      lang={locale}
    >
      <header>
        <small>Áp Phích　/　02</small>
        <h2>{t("Màu chiến dịch", "Campaign palette")}</h2>
      </header>
      <div className="vx-swatch" key={index} style={{ background: label }}>
        <svg viewBox="0 0 220 120" aria-hidden="true">
          <path
            d="M55 45H97L166 15V102L97 76H55ZM66 76L76 104H95L85 76M179 58H200M177 40L193 30"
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
