import React from "react";
export function LabKemVote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Flavor" : "Vị mới";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "Lychee" : "Vải",
    en ? "Coconut" : "Dừa",
    en ? "Guava" : "Ổi",
  ];
  const values = [63, 47, 58];

  return (
    <section
      className="vb-root vb-lab-kem-vote vb-instrument"
      data-kind="vote"
      data-face="4"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Gelato" : "Mát Lạnh"} / 02</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={a === i}
          onClick={() => setA(a === i ? -1 : i)}
        >
          {s} · {values[i] + +(a === i)}
          <progress
            max={Math.max(...values) + 1}
            value={values[i] + +(a === i)}
          />
        </button>
      ))}
    </section>
  );
}
