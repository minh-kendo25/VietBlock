import React from "react";
export function LabXeDapMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Stations" : "Trạm xe";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Opera" : "Nhà hát",
    en ? "Pier" : "Bến",
    en ? "Market" : "Chợ",
  ];
  const values = [14, 7, 22];

  return (
    <section
      className="vb-root vb-lab-xe-dap-map vb-instrument"
      data-kind="map"
      data-face="5"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bikes" : "Đạp Phố"} / 01</small>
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
      <output>{values[a] + " "}</output>
    </section>
  );
}
