import React from "react";
export function LabDanTreArea({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Size" : "Kích thước phên";
  const [a, setA] = React.useState(48);
  const [b, setB] = React.useState(62);

  return (
    <section
      className="vb-root vb-lab-dan-tre-area vb-instrument"
      data-kind="area"
      data-face="2"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Basketry" : "Đan Tre"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " cm²"}</output>
      <label>
        <span>{"W"}</span>
        <input
          aria-label={"W"}
          type="range"
          min={1}
          max={144}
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
          max={186}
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
