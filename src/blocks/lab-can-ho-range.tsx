import React from "react";
export function LabCanHoRange({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Area" : "Diện tích";
  const [a, setA] = React.useState(28);
  const [b, setB] = React.useState(160);

  return (
    <section
      className="vb-root vb-lab-can-ho-range vb-instrument"
      data-kind="range"
      data-face="3"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Apartment" : "Căn Hộ 07"} / 01</small>
      <h3>{heading}</h3>
      <label>
        <span>{en ? "Start" : "Từ"}</span>
        <input
          aria-label={en ? "Start" : "Từ"}
          type="range"
          min={28}
          max={b}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "End" : "Đến"}</span>
        <input
          aria-label={en ? "End" : "Đến"}
          type="range"
          min={a}
          max={160}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <output>{b - a + " m²"}</output>
    </section>
  );
}
