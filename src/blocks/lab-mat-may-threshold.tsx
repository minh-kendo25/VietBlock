import React from "react";
export function LabMatMayThreshold({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Threshold" : "Ngưỡng lọc";
  const [a, setA] = React.useState(58);
  const labels = [
    en ? "Box" : "Hộp",
    en ? "Bottle" : "Chai",
    en ? "Label" : "Nhãn",
  ];
  const values = [95, 64, 82];

  return (
    <section
      className="vb-root vb-lab-mat-may-threshold vb-instrument"
      data-kind="threshold"
      data-face="5"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Scanner" : "Mắt Máy"} / 01</small>
      <h3>{heading}</h3>
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={100}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      {labels.map((s, i) => (
        <span key={s}>
          {values[i] >= a ? "●" : "○"} {s} · {values[i]}
        </span>
      ))}
    </section>
  );
}
