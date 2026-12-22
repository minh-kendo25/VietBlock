import React from "react";

export interface PageMarkerProps {
  locale?: "vi" | "en";
}
export function PageMarker({ locale = "vi" }: PageMarkerProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["trang", "trang", "trang"] : ["page", "page", "page"];
  const values = [160, 240, 360];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [pct, set] = React.useState(60);
  return (
    <section
      className="vb-root vb-card vb-page-marker vx-box vx-layout-ruler"
      lang={locale}
    >
      <header>
        <small>Mọt Sách　/　03</small>
        <h2>{t("Trang đang đọc", "Bookmark position")}</h2>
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
      <div className="vx-ruler">
        <i style={{ left: pct + "%" }} />
      </div>
      <input
        type="range"
        aria-label={t("Vị trí", "Position")}
        value={pct}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {pct}%
        <b>
          {Math.round((values[index] * pct) / 100)} {label}
        </b>
      </output>
    </section>
  );
}
