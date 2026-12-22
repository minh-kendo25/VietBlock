import React from "react";
export function LabUomMamSteps({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Growth stages" : "Tiến độ vườn";
  const [a, setA] = React.useState(0);
  const labels = [en ? "Seed" : "Hạt", en ? "Roots" : "Rễ", en ? "Leaf" : "Lá"];

  return (
    <section
      className="vb-root vb-lab-uom-mam-steps vb-instrument"
      data-kind="steps"
      data-face="2"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Sprout" : "Ươm Mầm"} / 01</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a + 1} max={3} />
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {a === 2 ? "↺" : "→"} {labels[(a + 1) % 3]}
      </button>
    </section>
  );
}
