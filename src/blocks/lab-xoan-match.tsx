import React from "react";
export function LabXoanMatch({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Terms" : "Thuật ngữ";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [
    en ? "Cell" : "Tế bào",
    en ? "Cellula" : "Cellula",
    en ? "Tissue" : "Mô",
    en ? "Tela" : "Tela",
    en ? "Organ" : "Cơ quan",
    en ? "Organum" : "Organum",
  ];

  return (
    <section
      className="vb-root vb-lab-xoan-match vb-instrument"
      data-kind="match"
      data-face="1"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Helix" : "Mã Sống"} / 01</small>
      <h3>{heading}</h3>
      <output>{labels[a * 2]}</output>
      <div className="vb-choices">
        {[3, 5, 1].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              if (i === a * 2 + 1) {
                setA((a + 1) % 3);
                setB(1);
              } else setB(-1);
            }}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      <output>{b === 1 ? "✓" : b === -1 ? "↺" : "…"}</output>
    </section>
  );
}
