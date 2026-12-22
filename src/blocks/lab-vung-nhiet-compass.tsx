import React from "react";
export function LabVungNhietCompass({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Fan direction" : "Hướng gió quạt";
  const [a, setA] = React.useState(56);

  return (
    <section
      className="vb-root vb-lab-vung-nhiet-compass vb-instrument"
      data-kind="compass"
      data-face="4"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Thermostat" : "Vùng Nhiệt"} / 02</small>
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
