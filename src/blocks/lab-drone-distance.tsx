import React from "react";
export function LabDroneDistance({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Range" : "Quãng bay";
  const [a, setA] = React.useState(85);
  const [b, setB] = React.useState(12);

  return (
    <section
      className="vb-root vb-lab-drone-distance vb-instrument"
      data-kind="distance"
      data-face="0"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Drone" : "Cánh Quạt"} / 01</small>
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
          max={36}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
