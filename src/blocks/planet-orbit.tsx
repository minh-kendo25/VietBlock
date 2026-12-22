import React from "react";

export interface PlanetOrbitProps {
  locale?: "vi" | "en";
}
export function PlanetOrbit({ locale = "vi" }: PlanetOrbitProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Thủy tinh", "Trái Đất", "Hỏa tinh"]
      : ["Mercury", "Earth", "Mars"];
  const values = [88, 365, 687];
  const [index, setIndex] = React.useState(0);
  const [day, set] = React.useState(21);
  return (
    <section
      className="vb-root vb-card vb-planet-orbit vx-box vx-layout-orbit"
      lang={locale}
    >
      <header>
        <small>Hành Tinh　/　01</small>
        <h2>{t("Vòng quay hành tinh", "Planet orbits")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              set(0);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="vx-orbit">
        <i
          style={{
            transform: "rotate(" + (360 * day) / values[index] + "deg)",
          }}
        />
      </div>
      <input
        type="range"
        aria-label={t("Ngày", "Day")}
        min={0}
        max={values[index]}
        value={Math.min(day, values[index])}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {Math.min(day, values[index])} / {values[index]} {t("ngày", "days")}
      </output>
    </section>
  );
}
