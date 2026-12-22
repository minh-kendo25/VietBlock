import React from "react";
export function LabMatOngCompare({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Jars" : "Khối lượng lọ";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Small" : "Nhỏ",
    en ? "Mid" : "Vừa",
    en ? "Large" : "Lớn",
  ];
  const values = [120, 250, 480];

  return (
    <section
      className="vb-root vb-lab-mat-ong-compare vb-instrument"
      data-kind="compare"
      data-face="2"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Honey" : "Mật Vàng"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-plot">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            <i style={{ height: 8 + (70 * values[i]) / Math.max(...values) }} />
            {s}
          </button>
        ))}
      </div>
      <output>{values[a] + " g"}</output>
    </section>
  );
}
