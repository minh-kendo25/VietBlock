import React from "react";
export function LabTaiCheMatch({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Sort waste" : "Phân loại";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [
    en ? "Bottle" : "Chai",
    en ? "PET" : "PET",
    en ? "Box" : "Hộp",
    en ? "Cardboard" : "Bìa",
    en ? "Can" : "Lon",
    en ? "Aluminum" : "Nhôm",
  ];

  return (
    <section
      className="vb-root vb-lab-tai-che-match vb-instrument"
      data-kind="match"
      data-face="5"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Recycling" : "Vòng Đời"} / 01</small>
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
