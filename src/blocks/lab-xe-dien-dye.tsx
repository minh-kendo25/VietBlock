import React from "react";
export function LabXeDienDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Exterior paint" : "Sơn xe";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Silver" : "Bạc",
    en ? "Red" : "Đỏ",
    en ? "Blue" : "Lam",
  ];
  const values = ["9aafbe", "c82435", "0073b6"];

  return (
    <section
      className="vb-root vb-lab-xe-dien-dye vb-instrument"
      data-kind="dye"
      data-face="4"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Electric car" : "Lướt"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-glint" style={{ backgroundColor: "#" + values[a] }} />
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
      <output>{"#" + values[a]}</output>
    </section>
  );
}
