import React from "react";
export function LabDongMucCompare({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Relief" : "Chênh cao";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Base" : "Chân",
    en ? "Saddle" : "Yên",
    en ? "Peak" : "Đỉnh",
  ];
  const values = [220, 780, 1520];

  return (
    <section
      className="vb-root vb-lab-dong-muc-compare vb-instrument"
      data-kind="compare"
      data-face="4"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Contours" : "Đồng Mức"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-plot">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            <i style={{ height: 8 + (70 * values[i]) / Math.max(...values) }} />
            {s}
          </button>
        ))}
      </div>
      <output>{values[a] + " m"}</output>
    </section>
  );
}
