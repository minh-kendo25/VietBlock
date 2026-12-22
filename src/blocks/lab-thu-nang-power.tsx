import React from "react";
export function LabThuNangPower({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Solar output" : "Điện mặt trời";
  const [a, setA] = React.useState(8);
  const [b, setB] = React.useState(450);

  return (
    <section
      className="vb-root vb-lab-thu-nang-power vb-instrument"
      data-kind="power"
      data-face="4"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Solar" : "Thu Nắng"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " W"}</output>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
          type="range"
          min={1}
          max={24}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"W"}</span>
        <input
          aria-label={"W"}
          type="range"
          min={1}
          max={1350}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
