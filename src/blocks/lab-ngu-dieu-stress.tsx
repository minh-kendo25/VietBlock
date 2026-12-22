import React from "react";
export function LabNguDieuStress({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Word stress" : "Trọng âm";
  const [a, setA] = React.useState(-1);
  const labels = [en ? "com" : "com", en ? "pu" : "pu", en ? "ter" : "ter"];

  return (
    <section
      className="vb-root vb-lab-ngu-dieu-stress vb-instrument"
      data-kind="stress"
      data-face="5"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Pitch" : "Ngữ Điệu"} / 01</small>
      <h3>{heading}</h3>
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
      <output>{a < 0 ? "…" : a === 1 ? "✓" : "↺"}</output>
    </section>
  );
}
