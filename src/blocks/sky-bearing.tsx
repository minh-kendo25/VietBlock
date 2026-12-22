import React from "react";

export interface SkyBearingProps {
  locale?: "vi" | "en";
}
export function SkyBearing({ locale = "vi" }: SkyBearingProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đông", "Nam", "Tây Bắc"]
      : ["East", "South", "Northwest"];
  const values = [90, 180, 315];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-sky-bearing vx-box vx-layout-compass"
      lang={locale}
    >
      <header>
        <small>Lịch Trăng　/　02</small>
        <h2>{t("Góc ngắm bầu trời", "Sky bearing")}</h2>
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
