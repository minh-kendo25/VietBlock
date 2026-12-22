import React from "react";
export function LabParabolJoystick({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Coordinates" : "Tọa độ";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);

  return (
    <section
      className="vb-root vb-lab-parabol-joystick vb-instrument"
      data-kind="joystick"
      data-face="5"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Parabola" : "Đường Cong"} / 02</small>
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
