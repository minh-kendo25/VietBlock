import React from "react";
export function LabLuaBayDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Silk dye" : "Màu sợi";
  const [a, setA] = React.useState(0);
  const labels = [en ? "Sky" : "Trời", en ? "Clay" : "Đất", en ? "Lime" : "Sả"];
  const values = ["61bccd", "df755f", "b2c957"];

  return (
    <section
      className="vb-root vb-lab-lua-bay-dye vb-instrument"
      data-kind="dye"
      data-face="1"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Silk" : "Lụa Bay"} / 01</small>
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
