import React from "react";
export function LabDuHocBalance({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Student budget" : "Sinh hoạt phí";
  const [a, setA] = React.useState(850);
  const [b, setB] = React.useState(670);

  return (
    <section
      className="vb-root vb-lab-du-hoc-balance vb-instrument"
      data-kind="balance"
      data-face="1"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Admissions" : "Mở Lối"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a - b).toFixed(2)) + " k ₫"}</output>
      <label>
        <span>{"Thu / In"}</span>
        <input
          aria-label={"Thu / In"}
          type="range"
          min={1}
          max={2550}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"Chi / Out"}</span>
        <input
          aria-label={"Chi / Out"}
          type="range"
          min={1}
          max={2010}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
