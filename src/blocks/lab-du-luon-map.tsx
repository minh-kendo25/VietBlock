import React from "react";
export function LabDuLuonMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Launch sites" : "Bãi cất cánh";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Pass" : "Đèo",
    en ? "Valley" : "Thung lũng",
    en ? "Hill" : "Đồi",
  ];
  const values = [640, 480, 980];

  return (
    <section
      className="vb-root vb-lab-du-luon-map vb-instrument"
      data-kind="map"
      data-face="5"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Paragliding" : "Dù Lượn"} / 01</small>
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
      <output>{values[a] + " m"}</output>
    </section>
  );
}
