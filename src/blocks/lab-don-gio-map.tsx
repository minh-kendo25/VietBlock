import React from "react";
export function LabDonGioMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Turbines" : "Cụm tua bin";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Hill" : "Đồi",
    en ? "Coast" : "Biển",
    en ? "Ridge" : "Thềm",
  ];
  const values = [76, 84, 61];

  return (
    <section
      className="vb-root vb-lab-don-gio-map vb-instrument"
      data-kind="map"
      data-face="0"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Wind farm" : "Đón Gió"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-pin">
        {labels.map((s, i) => (
          <button
            type="button"
            style={{ left: [4, 36, 65][i] + "%", top: [50, 12, 58][i] + "%" }}
            aria-pressed={a === i}
            key={s}
            onClick={() => setA(i)}
          >
            ⌖ {s}
          </button>
        ))}
      </div>
      <output>{values[a] + " %"}</output>
    </section>
  );
}
