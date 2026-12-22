import React from "react";
export function LabTrangSucDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Gems" : "Đá quý";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Jade" : "Ngọc",
    en ? "Amber" : "Hổ phách",
    en ? "Ruby" : "Ruby",
  ];
  const values = ["13927e", "ff981f", "c33051"];

  return (
    <section
      className="vb-root vb-lab-trang-suc-dye vb-instrument"
      data-kind="dye"
      data-face="4"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Jewelry" : "Mặt Cắt"} / 01</small>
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
