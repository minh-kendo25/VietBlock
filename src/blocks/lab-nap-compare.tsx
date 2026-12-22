import React from "react";
export function LabNapCompare({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Charger" : "Công suất trụ";
  const [a, setA] = React.useState(0);
  const labels = [en ? "AC" : "AC", en ? "DC" : "DC", en ? "Rapid" : "Nhanh"];
  const values = [11, 50, 150];

  return (
    <section
      className="vb-root vb-lab-nap-compare vb-instrument"
      data-kind="compare"
      data-face="0"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Charging" : "Nạp"} / 02</small>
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
      <output>{values[a] + " kW"}</output>
    </section>
  );
}
