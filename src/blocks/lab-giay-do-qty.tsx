import React from "react";
export function LabGiayDoQty({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Paper pack" : "Tập giấy";
  const [a, setA] = React.useState(12);
  const [b, setB] = React.useState(6);

  return (
    <section
      className="vb-root vb-lab-giay-do-qty vb-instrument"
      data-kind="qty"
      data-face="4"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Paper" : "Giấy Dó"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " ×"}</output>
      <label>
        <span>{"×"}</span>
        <input
          aria-label={"×"}
          type="range"
          min={1}
          max={36}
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
          max={18}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
