import React from "react";
export function LabBeCaTank({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Tank volume" : "Thể tích bể";
  const [a, setA] = React.useState(60);
  const [b, setB] = React.useState(35);

  return (
    <section
      className="vb-root vb-lab-be-ca-tank vb-instrument"
      data-kind="tank"
      data-face="1"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Aquarium" : "Bể Xanh"} / 02</small>
      <h3>{heading}</h3>
      <output>
        {Number(((a * b * 40) / 1000).toFixed(2)) + " L · D 40cm"}
      </output>
      <label>
        <span>{"W"}</span>
        <input
          aria-label={"W"}
          type="range"
          min={1}
          max={180}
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
          max={105}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
