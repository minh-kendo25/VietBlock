import React from "react";
export function LabButTocBars({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Splits" : "Chia chặng";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Start" : "Đầu",
    en ? "Mid" : "Giữa",
    en ? "Finish" : "Cuối",
  ];
  const values = [312, 339, 296];

  return (
    <section
      className="vb-root vb-lab-but-toc-bars vb-instrument"
      data-kind="bars"
      data-face="3"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Running" : "Bứt Tốc"} / 02</small>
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
      <output>{values[a] + " s"}</output>
    </section>
  );
}
