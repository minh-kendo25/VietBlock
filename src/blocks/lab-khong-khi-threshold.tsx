import React from "react";
export function LabKhongKhiThreshold({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Limit" : "Ngưỡng cảm biến";
  const [a, setA] = React.useState(58);
  const labels = [
    en ? "School" : "Trường",
    en ? "Garden" : "Vườn",
    en ? "Station" : "Ga",
  ];
  const values = [57, 32, 82];

  return (
    <section
      className="vb-root vb-lab-khong-khi-threshold vb-instrument"
      data-kind="threshold"
      data-face="0"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Air" : "Không Khí"} / 01</small>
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
