import React from "react";
export function LabXeDapQty({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Rental" : "Thuê xe";
  const [a, setA] = React.useState(25);
  const [b, setB] = React.useState(2);

  return (
    <section
      className="vb-root vb-lab-xe-dap-qty vb-instrument"
      data-kind="qty"
      data-face="0"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bikes" : "Đạp Phố"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " min"}</output>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
          type="range"
          min={1}
          max={75}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"min"}</span>
        <input
          aria-label={"min"}
          type="range"
          min={1}
          max={6}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
