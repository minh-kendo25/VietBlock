import React from "react";
export function LabButTocPace({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Run time" : "Thời gian chạy";
  const [a, setA] = React.useState(5);
  const [b, setB] = React.useState(6);

  return (
    <section
      className="vb-root vb-lab-but-toc-pace vb-instrument"
      data-kind="pace"
      data-face="2"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Running" : "Bứt Tốc"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " min"}</output>
      <label>
        <span>{"km"}</span>
        <input
          aria-label={"km"}
          type="range"
          min={1}
          max={15}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"min/km"}</span>
        <input
          aria-label={"min/km"}
          type="range"
          min={1}
          max={18}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
