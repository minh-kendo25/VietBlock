import React from "react";
export function LabLoangDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Inks" : "Mực in";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Indigo" : "Chàm",
    en ? "Red" : "Son",
    en ? "Coal" : "Than",
  ];
  const values = ["153576", "ba3923", "2f2d30"];

  return (
    <section
      className="vb-root vb-lab-loang-dye vb-instrument"
      data-kind="dye"
      data-face="4"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Ink wash" : "Loang"} / 02</small>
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
