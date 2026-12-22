import React from "react";
export function LabNhoMap({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Plots" : "Vườn nho";
  const [a, setA] = React.useState(0);
  const labels = [en ? "Lake" : "Hồ", en ? "West" : "Tây", en ? "Hill" : "Đồi"];
  const values = [250, 420, 610];

  return (
    <section
      className="vb-root vb-lab-nho-map vb-instrument"
      data-kind="map"
      data-face="3"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Vineyard" : "Nho Chín"} / 01</small>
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
