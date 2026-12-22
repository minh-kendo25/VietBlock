import React from "react";
export function LabDongTienBalance({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Ledger" : "Sổ tháng";
  const [a, setA] = React.useState(19000);
  const [b, setB] = React.useState(12600);

  return (
    <section
      className="vb-root vb-lab-dong-tien-balance vb-instrument"
      data-kind="balance"
      data-face="5"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cash flow" : "Dòng Tiền"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a - b).toFixed(2)) + " k ₫"}</output>
      <label>
        <span>{"Thu / In"}</span>
        <input
          aria-label={"Thu / In"}
          type="range"
          min={1}
          max={57000}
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
          max={37800}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
