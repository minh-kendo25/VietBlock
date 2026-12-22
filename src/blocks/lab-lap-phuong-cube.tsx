import React from "react";
export function LabLapPhuongCube({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Volume" : "Cạnh và thể tích";
  const [a, setA] = React.useState(4);

  return (
    <section
      className="vb-root vb-lab-lap-phuong-cube vb-instrument"
      data-kind="cube"
      data-face="5"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cubes" : "Lập Phương"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a ** 3).toFixed(2)) + " cm³"}</output>
      <label>
        <span>{"cm"}</span>
        <input
          aria-label={"cm"}
          type="range"
          min={1}
          max={12}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <div
        className="vb-sample-box"
        style={{ width: 25 + a * 1.6, height: 25 + a * 1.6 }}
      />
    </section>
  );
}
