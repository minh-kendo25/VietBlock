import React from "react";
export function LabLapPhuongArea({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Rectangle" : "Mặt chữ nhật";
  const [a, setA] = React.useState(6);
  const [b, setB] = React.useState(8);

  return (
    <section
      className="vb-root vb-lab-lap-phuong-area vb-instrument"
      data-kind="area"
      data-face="0"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cubes" : "Lập Phương"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " cm²"}</output>
      <label>
        <span>{"W"}</span>
        <input
          aria-label={"W"}
          type="range"
          min={1}
          max={18}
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
          max={24}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <div
        className="vb-sample-box"
        style={{ width: 25 + a * 1.6, height: 25 + b * 1.6 }}
      />
    </section>
  );
}
