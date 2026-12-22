import React from "react";
export function LabSacMoiDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Shades" : "Tông son";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Plum" : "Mận",
    en ? "Clay" : "Đất",
    en ? "Scarlet" : "Đỏ",
  ];
  const values = ["83304f", "b45034", "e12639"];

  return (
    <section
      className="vb-root vb-lab-sac-moi-dye vb-instrument"
      data-kind="dye"
      data-face="3"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lip colors" : "Sắc Môi"} / 01</small>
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
