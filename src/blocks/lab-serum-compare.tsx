import React from "react";
export function LabSerumCompare({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Bottles" : "Dung tích chai";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Mini" : "Mini",
    en ? "Regular" : "Vừa",
    en ? "Large" : "Lớn",
  ];
  const values = [10, 30, 60];

  return (
    <section
      className="vb-root vb-lab-serum-compare vb-instrument"
      data-kind="compare"
      data-face="3"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Serum" : "Giọt Mềm"} / 02</small>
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
      <output>{values[a] + " ml"}</output>
    </section>
  );
}
