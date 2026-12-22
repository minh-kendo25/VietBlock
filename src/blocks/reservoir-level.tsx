import React from "react";

export interface ReservoirLevelProps {
  locale?: "vi" | "en";
}
export function ReservoirLevel({ locale = "vi" }: ReservoirLevelProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Hồ Tây", "Hồ Nam", "Hồ Đông"]
      : ["West lake", "South lake", "East lake"];
  const values = [72, 43, 65];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-reservoir-level vx-box vx-layout-gauge"
      lang={locale}
    >
      <header>
        <small>Mùa Mưa　/　03</small>
        <h2>{t("Mực nước hồ", "Reservoir level")}</h2>
      </header>
      <div className="vx-dial" key={index}>
        <i
          style={{ transform: "rotate(" + (values[index] * 1.8 - 90) + "deg)" }}
        />
      </div>
      <div className="vx-big">{values[index]}%</div>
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
