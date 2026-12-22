import React from "react";

export interface WindVaneProps {
  locale?: "vi" | "en";
}
export function WindVane({ locale = "vi" }: WindVaneProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Bắc", "Đông Nam", "Tây"]
      : ["North", "Southeast", "West"];
  const values = [0, 135, 270];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-wind-vane vx-box vx-layout-compass"
      lang={locale}
    >
      <header>
        <small>Gió Biển　/　02</small>
        <h2>{t("Hướng gió", "Wind bearing")}</h2>
      </header>
      <div className="vx-compass">
        <i style={{ transform: "rotate(" + values[index] + "deg)" }} />
        <b>{values[index]}°</b>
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
