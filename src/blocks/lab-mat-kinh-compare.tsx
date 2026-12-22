import React from "react";
export function LabMatKinhCompare({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Lens depth" : "Độ dày tròng";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Thick" : "Dày",
    en ? "Slim" : "Mỏng",
    en ? "Ultra" : "Ultra",
  ];
  const values = [6, 4, 3];

  return (
    <section
      className="vb-root vb-lab-mat-kinh-compare vb-instrument"
      data-kind="compare"
      data-face="5"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lenses" : "Trong Veo"} / 01</small>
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
      <output>{values[a] + " mm"}</output>
    </section>
  );
}
