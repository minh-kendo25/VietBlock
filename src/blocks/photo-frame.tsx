import React from "react";

export interface PhotoFrameProps {
  locale?: "vi" | "en";
}
export function PhotoFrame({ locale = "vi" }: PhotoFrameProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = locale === "vi" ? ["3:2", "1:1", "2:3"] : ["3:2", "1:1", "2:3"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-photo-frame vx-box vx-layout-ratio"
      lang={locale}
    >
      <header>
        <small>Tiêu Cự　/　02</small>
        <h2>{t("Khung ảnh", "Photo crop")}</h2>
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
