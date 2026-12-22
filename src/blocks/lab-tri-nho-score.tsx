import React from "react";
export function LabTriNhoScore({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Rounds" : "Tỷ số ván";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [en ? "Team A" : "Đội A", en ? "Team B" : "Đội B"];

  return (
    <section
      className="vb-root vb-lab-tri-nho-score vb-instrument"
      data-kind="score"
      data-face="1"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Memory" : "Lật Thẻ"} / 02</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <button
          type="button"
          key={i}
          onClick={() => (i ? setB(b + 1) : setA(a + 1))}
        >
          {s} ＋
        </button>
      ))}
      <output>{a + " : " + b}</output>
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
