import React from "react";
export function LabBangTuLoop({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Loop region" : "Vùng lặp";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(210);

  return (
    <section
      className="vb-root vb-lab-bang-tu-loop vb-instrument"
      data-kind="loop"
      data-face="0"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cassette" : "Băng Từ"} / 01</small>
      <h3>{heading}</h3>
      <label>
        <span>{en ? "Start" : "Từ"}</span>
        <input
          aria-label={en ? "Start" : "Từ"}
          type="range"
          min={0}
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
          max={210}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <output>{b - a + " s"}</output>
    </section>
  );
}
