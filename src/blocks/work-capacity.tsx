import React from "react";

export interface WorkCapacityProps {
  locale?: "vi" | "en";
}
export function WorkCapacity({ locale = "vi" }: WorkCapacityProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Thiết kế", "Kỹ thuật", "Nội dung"]
      : ["Design", "Engineering", "Content"];
  const values = [78, 65, 56];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-work-capacity vx-box vx-layout-gauge"
      lang={locale}
    >
      <header>
        <small>Hiệu Suất　/　01</small>
        <h2>{t("Công suất nhóm", "Team capacity")}</h2>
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
