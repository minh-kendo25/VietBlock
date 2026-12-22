import React from "react";

export interface MediaFormatProps {
  locale?: "vi" | "en";
}
export function MediaFormat({ locale = "vi" }: MediaFormatProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["16:9", "4:5", "1:1"] : ["16:9", "4:5", "1:1"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-media-format vx-box vx-layout-ratio"
      lang={locale}
    >
      <header>
        <small>Áp Phích　/　03</small>
        <h2>{t("Tỷ lệ biển quảng cáo", "Billboard aspect")}</h2>
      </header>
      <div className="vx-mat">
        <div
          className="vx-art"
          style={{ aspectRatio: label.replace(":", "/"), height: 132 }}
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
