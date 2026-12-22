import React from "react";
export function LabVetDemCrop({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Crop" : "Cắt khung";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Portrait" : "Dọc",
    en ? "Square" : "Vuông",
    en ? "Wide" : "Ngang",
  ];

  return (
    <section
      className="vb-root vb-lab-vet-dem-crop vb-instrument"
      data-kind="crop"
      data-face="3"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Light trails" : "Vệt Đêm"} / 02</small>
      <h3>{heading}</h3>
      <div
        className="vb-sample-box"
        style={{ width: [78, 110, 145][a], height: [130, 110, 81][a] }}
      />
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
    </section>
  );
}
