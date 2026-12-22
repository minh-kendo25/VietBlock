import React from "react";
export function LabTanBangRange({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Years" : "Năm quan sát";
  const [a, setA] = React.useState(1980);
  const [b, setB] = React.useState(2025);

  return (
    <section
      className="vb-root vb-lab-tan-bang-range vb-instrument"
      data-kind="range"
      data-face="5"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Glacier" : "Băng Tan"} / 02</small>
      <h3>{heading}</h3>
      <label>
        <span>{en ? "Start" : "Từ"}</span>
        <input
          aria-label={en ? "Start" : "Từ"}
          type="range"
          min={1980}
          max={b}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "End" : "Đến"}</span>
        <input
          aria-label={en ? "End" : "Đến"}
          type="range"
          min={a}
          max={2025}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <output>{b - a + " "}</output>
    </section>
  );
}
