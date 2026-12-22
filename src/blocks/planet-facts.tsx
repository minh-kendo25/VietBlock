import React from "react";

export interface PlanetFactsProps {
  locale?: "vi" | "en";
}
export function PlanetFacts({ locale = "vi" }: PlanetFactsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Mars", "Venus", "Saturn"] : ["Mars", "Venus", "Saturn"];
  const definitions =
    locale === "vi"
      ? ["Hành tinh đỏ", "Sao Kim", "Vành đai băng"]
      : ["Red planet", "Evening star", "Icy rings"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [open, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-planet-facts vx-box vx-layout-flip"
      lang={locale}
    >
      <header>
        <small>Hành Tinh　/　03</small>
        <h2>{t("Thẻ hành tinh", "Planet facts")}</h2>
      </header>
      <button
        type="button"
        className="vx-flip"
        aria-pressed={open}
        onClick={() => set(!open)}
      >
        <small>↻</small>
        <strong key={index + ":" + open}>
          {open ? definitions[index] : label}
        </strong>
      </button>
      <div className="vx-row">
        <button
          type="button"
          aria-label={t("Trước", "Previous")}
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <span>{index + 1} / 3</span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </div>
    </section>
  );
}
