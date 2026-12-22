import React from "react";
export function LabDongTienBars({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Spending" : "Nhóm chi";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Rent" : "Nhà",
    en ? "Transit" : "Xe",
    en ? "Food" : "Ăn",
  ];
  const values = [6300, 1200, 5100];

  return (
    <section
      className="vb-root vb-lab-dong-tien-bars vb-instrument"
      data-kind="bars"
      data-face="0"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cash flow" : "Dòng Tiền"} / 02</small>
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
      <output>{values[a] + " k"}</output>
    </section>
  );
}
