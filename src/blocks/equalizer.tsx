import React from "react";

export interface EqualizerProps {
  locale?: "vi" | "en";
}
export function Equalizer({ locale = "vi" }: EqualizerProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Bass", "Mid", "Treble"] : ["Bass", "Mid", "Treble"];
  const [mix, set] = React.useState([35, 78, 53]);
  return (
    <section
      className="vb-root vb-card vb-equalizer vx-box vx-layout-mixer"
      lang={locale}
    >
      <header>
        <small>Stereo　/　03</small>
        <h2>{t("Bộ chỉnh âm", "Equalizer")}</h2>
      </header>
      {names.map((n, i) => (
        <label key={n} className="vx-row">
          <span>{n}</span>
          <input
            aria-label={n}
            type="range"
            value={mix[i]}
            onChange={(e) =>
              set(mix.map((v, j) => (j === i ? +e.target.value : v)))
            }
          />
          <b>{mix[i]}</b>
        </label>
      ))}
      <button type="button" onClick={() => set([50, 50, 50])}>
        {t("Cân bằng", "Balance")}
      </button>
    </section>
  );
}
