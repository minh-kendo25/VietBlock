import React from "react";
export function LabDongMucMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Stations" : "Trạm đo";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "East" : "Đông",
    en ? "South" : "Nam",
    en ? "West" : "Tây",
  ];
  const values = [21, 16, 13];

  return (
    <section
      className="vb-root vb-lab-dong-muc-map vb-instrument"
      data-kind="map"
      data-face="5"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Contours" : "Đồng Mức"} / 02</small>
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
      <output>{values[a] + " °C"}</output>
    </section>
  );
}
