import React from "react";
export function LabKhopJoystick({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Position" : "Vị trí";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);

  return (
    <section
      className="vb-root vb-lab-khop-joystick vb-instrument"
      data-kind="joystick"
      data-face="4"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Robot arm" : "Khớp Nối"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-field">
        <i style={{ transform: "translate(" + a + "px," + b + "px)" }}>✥</i>
      </div>
      <label>
        <span>{"X"}</span>
        <input
          aria-label={"X"}
          type="range"
          min={-80}
          max={80}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"Y"}</span>
        <input
          aria-label={"Y"}
          type="range"
          min={-40}
          max={40}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
