import React from "react";
export function LabNapSpeed({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Charging time" : "Thời gian nạp";
  const [a, setA] = React.useState(60);
  const [b, setB] = React.useState(22);

  return (
    <section
      className="vb-root vb-lab-nap-speed vb-instrument"
      data-kind="speed"
      data-face="5"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Charging" : "Nạp"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a / b).toFixed(2)) + " h"}</output>
      <label>
        <span>{"kWh"}</span>
        <input
          aria-label={"kWh"}
          type="range"
          min={1}
          max={180}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"kW"}</span>
        <input
          aria-label={"kW"}
          type="range"
          min={1}
          max={66}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
