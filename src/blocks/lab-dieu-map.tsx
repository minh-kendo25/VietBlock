import React from "react";
export function LabDieuMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Locations" : "Bãi thả diều";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Dune" : "Cát",
    en ? "Pier" : "Cầu",
    en ? "Field" : "Đồng",
  ];
  const values = [9, 6, 8];

  return (
    <section
      className="vb-root vb-lab-dieu-map vb-instrument"
      data-kind="map"
      data-face="0"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Kites" : "Cánh Diều"} / 02</small>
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
      <output>{values[a] + " m/s"}</output>
    </section>
  );
}
