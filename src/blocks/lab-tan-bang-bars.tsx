import React from "react";
export function LabTanBangBars({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Ice area" : "Diện tích băng";
  const [a, setA] = React.useState(0);
  const labels = [en ? "I" : "I", en ? "II" : "II", en ? "III" : "III"];
  const values = [88, 76, 59];

  return (
    <section
      className="vb-root vb-lab-tan-bang-bars vb-instrument"
      data-kind="bars"
      data-face="4"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Glacier" : "Băng Tan"} / 01</small>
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
      <output>{values[a] + " km²"}</output>
    </section>
  );
}
