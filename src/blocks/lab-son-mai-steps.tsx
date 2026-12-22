import React from "react";
export function LabSonMaiSteps({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Finishing" : "Quy trình mài";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Coat" : "Phủ",
    en ? "Sand" : "Mài",
    en ? "Buff" : "Bóng",
  ];

  return (
    <section
      className="vb-root vb-lab-son-mai-steps vb-instrument"
      data-kind="steps"
      data-face="3"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lacquer" : "Vàng Son"} / 02</small>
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
