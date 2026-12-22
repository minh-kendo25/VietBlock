import React from "react";
export function LabLuaBayQty({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Silk roll" : "Cuộn lụa";
  const [a, setA] = React.useState(3);
  const [b, setB] = React.useState(275);

  return (
    <section
      className="vb-root vb-lab-lua-bay-qty vb-instrument"
      data-kind="qty"
      data-face="2"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Silk" : "Lụa Bay"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " m"}</output>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
          type="range"
          min={1}
          max={9}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"m"}</span>
        <input
          aria-label={"m"}
          type="range"
          min={1}
          max={825}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
