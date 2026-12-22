import React from "react";
export function LabDieuCompass({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Wind bearing" : "Hướng gió";
  const [a, setA] = React.useState(56);

  return (
    <section
      className="vb-root vb-lab-dieu-compass vb-instrument"
      data-kind="compass"
      data-face="5"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Kites" : "Cánh Diều"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-compass" style={{ transform: "rotate(" + a + "deg)" }}>
        ↑
      </div>
      <label>
        <span>{"°"}</span>
        <input
          aria-label={"°"}
          type="range"
          min={0}
          max={359}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
