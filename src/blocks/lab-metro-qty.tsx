import React from "react";
export function LabMetroQty({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Single tickets" : "Vé lượt";
  const [a, setA] = React.useState(4);
  const [b, setB] = React.useState(12);

  return (
    <section
      className="vb-root vb-lab-metro-qty vb-instrument"
      data-kind="qty"
      data-face="1"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Metro" : "Tuyến Xanh"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " ×"}</output>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
          type="range"
          min={1}
          max={12}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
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
