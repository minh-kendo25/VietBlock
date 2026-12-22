import React from "react";

export interface LunarCycleProps {
  locale?: "vi" | "en";
}
export function LunarCycle({ locale = "vi" }: LunarCycleProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trăng non", "Bán nguyệt", "Trăng tròn"]
      : ["New moon", "Quarter", "Full moon"];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-lunar-cycle vx-box vx-layout-moon"
      lang={locale}
    >
      <header>
        <small>Lịch Trăng　/　01</small>
        <h2>{t("Chu kỳ mặt trăng", "Lunar phases")}</h2>
      </header>
      <div className="vx-night">
        <div
          style={{ boxShadow: "inset " + [1, 78, 156][index] + "px 0 #ffe5a1" }}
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
