import React from "react";
export function LabLanXanhLaps({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Lap counter" : "Đếm lượt bơi";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [en ? "25" : "25", en ? "50" : "50"];
  const values = [25, 50];

  return (
    <section
      className="vb-root vb-lab-lan-xanh-laps vb-instrument"
      data-kind="laps"
      data-face="3"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Swimming" : "Làn Xanh"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output>{b * values[a] + " m"}</output>
      <button type="button" onClick={() => setB(b + 1)}>
        ＋ {b}
      </button>
      <button
        type="button"
        onClick={() => {
          setA(0);
          setB(0);
        }}
      >
        ↺ {en ? "Reset" : "Đặt lại"}
      </button>
    </section>
  );
}
