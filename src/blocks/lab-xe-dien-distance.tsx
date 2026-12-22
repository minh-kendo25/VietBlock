import React from "react";
export function LabXeDienDistance({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Range" : "Tầm chạy";
  const [a, setA] = React.useState(72);
  const [b, setB] = React.useState(410);

  return (
    <section
      className="vb-root vb-lab-xe-dien-distance vb-instrument"
      data-kind="distance"
      data-face="5"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Electric car" : "Lướt"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number(((a * b) / 100).toFixed(2)) + " km"}</output>
      <label>
        <span>{"%"}</span>
        <input
          aria-label={"%"}
          type="range"
          min={1}
          max={100}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"km"}</span>
        <input
          aria-label={"km"}
          type="range"
          min={1}
          max={1230}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
