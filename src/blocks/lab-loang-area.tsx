import React from "react";
export function LabLoangArea({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Print size" : "Khổ tranh";
  const [a, setA] = React.useState(24);
  const [b, setB] = React.useState(36);

  return (
    <section
      className="vb-root vb-lab-loang-area vb-instrument"
      data-kind="area"
      data-face="3"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Ink wash" : "Loang"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " cm²"}</output>
      <label>
        <span>{"W"}</span>
        <input
          aria-label={"W"}
          type="range"
          min={1}
          max={72}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"H"}</span>
        <input
          aria-label={"H"}
          type="range"
          min={1}
          max={108}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <div
        className="vb-sample-box"
        style={{ width: 25 + a * 1.6, height: 25 + b * 1.6 }}
      />
    </section>
  );
}
