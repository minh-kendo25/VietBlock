import React from "react";
export function LabNhomVote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Meeting time" : "Giờ họp";
  const [a, setA] = React.useState(-1);
  const labels = [en ? "09h" : "09h", en ? "12h" : "12h", en ? "16h" : "16h"];
  const values = [3, 7, 6];

  return (
    <section
      className="vb-root vb-lab-nhom-vote vb-instrument"
      data-kind="vote"
      data-face="3"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Team" : "Chung Nhịp"} / 01</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={a === i}
          onClick={() => setA(a === i ? -1 : i)}
        >
          {s} · {values[i] + +(a === i)}
          <progress
            max={Math.max(...values) + 1}
            value={values[i] + +(a === i)}
          />
        </button>
      ))}
    </section>
  );
}
