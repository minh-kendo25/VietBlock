import React from "react";

export interface HumidityBarsProps {
  locale?: "vi" | "en";
  city?: number;
}
export function HumidityBars({ locale = "vi", city }: HumidityBarsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Sáng", "Trưa", "Tối"] : ["Morning", "Noon", "Night"];
  const values = [
    [86, 56, 77],
    [72, 51, 66],
    [94, 74, 89],
  ][city ?? 0] ?? [86, 56, 77];
  const [share, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-humidity-bars vx-box vx-layout-bars"
      lang={locale}
    >
      <header>
        <small>Trời Nay　/　03</small>
        <h2>{t("Độ ẩm tương đối", "Humidity levels")}</h2>
      </header>
      {names.map((n, i) => (
        <div key={n} className="vx-meter">
          <span style={{ width: values[i] + "%" }} />
          {n}
          <b>
            {share
              ? Math.round((values[i] * 100) / values.reduce((a, b) => a + b)) +
                "%"
              : values[i] + " %"}
          </b>
        </div>
      ))}
      <button type="button" aria-pressed={share} onClick={() => set(!share)}>
        {t("Tỷ trọng", "Share")} %
      </button>
    </section>
  );
}
