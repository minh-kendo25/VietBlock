import React from "react";
export function LabThuNangBars({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Yield" : "Hiệu suất";
  const [a, setA] = React.useState(0);
  const labels = [en ? "09h" : "09h", en ? "12h" : "12h", en ? "16h" : "16h"];
  const values = [64, 96, 38];

  return (
    <section
      className="vb-root vb-lab-thu-nang-bars vb-instrument"
      data-kind="bars"
      data-face="5"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Solar" : "Thu Nắng"} / 02</small>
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
      <output>{values[a] + " %"}</output>
    </section>
  );
}
