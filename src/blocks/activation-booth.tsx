import React from "react";

export interface ActivationBoothProps {
  locale?: "vi" | "en";
}
export function ActivationBooth({ locale = "vi" }: ActivationBoothProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Chụp ảnh", "Thử mẫu", "Đổi quà"]
      : ["Photo wall", "Sampling", "Gifts"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-activation-booth vx-box vx-layout-map"
      lang={locale}
    >
      <header>
        <small>Bật Sóng　/　01</small>
        <h2>{t("Bản đồ gian hàng", "Activation map")}</h2>
      </header>
      <div className="vx-map">
        <svg
          viewBox="0 0 500 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-10 60Q130 170 310 72T510 98"
            stroke="currentColor"
            strokeWidth="26"
            opacity=".2"
            fill="none"
          />
          <path
            d="M95 70L255 120L403 43"
            stroke="currentColor"
            strokeDasharray="5 6"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        {names.map((n, i) => (
          <button
            type="button"
            style={{ left: [19, 51, 81][i] + "%", top: [39, 67, 24][i] + "%" }}
            key={n}
            aria-label={n}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            0{i + 1}
          </button>
        ))}
      </div>
      <output>
        0{index + 1}
        <b>{label}</b>
      </output>
    </section>
  );
}
