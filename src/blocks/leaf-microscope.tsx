import React from "react";

export interface LeafMicroscopeProps {
  locale?: "vi" | "en";
}
export function LeafMicroscope({ locale = "vi" }: LeafMicroscopeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = locale === "vi" ? ["×10", "×20", "×40"] : ["×10", "×20", "×40"];
  const values = [1, 2, 4];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-leaf-microscope vx-box vx-layout-zoom"
      lang={locale}
    >
      <header>
        <small>Vi Cảnh　/　01</small>
        <h2>{t("Kính soi thực vật", "Botanical scope")}</h2>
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
