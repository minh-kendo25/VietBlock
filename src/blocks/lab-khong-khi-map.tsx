import React from "react";
export function LabKhongKhiMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Sensors" : "Mạng trạm";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "North" : "Bắc",
    en ? "West" : "Tây",
    en ? "East" : "Đông",
  ];
  const values = [45, 62, 21];

  return (
    <section
      className="vb-root vb-lab-khong-khi-map vb-instrument"
      data-kind="map"
      data-face="1"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Air" : "Không Khí"} / 02</small>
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
      <output>{values[a] + " AQI"}</output>
    </section>
  );
}
