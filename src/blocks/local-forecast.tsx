import React from "react";

export interface LocalForecastProps {
  locale?: "vi" | "en";
  temperature?: number;
  onUnit?: (imperial: boolean) => void;
  onCity?: (i: number) => void;
}
export function LocalForecast({
  locale = "vi",
  onCity,
  temperature,
  onUnit,
}: LocalForecastProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Hà Nội", "Đà Nẵng", "Đà Lạt"]
      : ["Hanoi", "Da Nang", "Da Lat"];
  const values = [25, 30, 19];
  const [index, setIndex] = React.useState(0);
  const current = temperature ?? values[index];
  const [imperial, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-local-forecast vx-box vx-layout-weather"
      lang={locale}
    >
      <header>
        <small>Trời Nay　/　01</small>
        <h2>{t("Dự báo thành phố", "City forecast")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              onCity?.(i);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="vx-weather" data-sky={index}>
        <strong key={index}>
          {["☁", "☀", "☂"][index]}{" "}
          {imperial ? Math.round(current * 1.8 + 32) : Math.round(current)}°
        </strong>
        <button
          type="button"
          onClick={() => {
            set(!imperial);
            onUnit?.(!imperial);
          }}
        >
          {imperial ? "°F" : "°C"} ⇄
        </button>
      </div>
    </section>
  );
}
