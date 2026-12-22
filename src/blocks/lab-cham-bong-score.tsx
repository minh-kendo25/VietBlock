import React from "react";
export function LabChamBongScore({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Scoreboard" : "Bảng tỷ số";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [en ? "Home" : "Chủ nhà", en ? "Away" : "Khách"];

  return (
    <section
      className="vb-root vb-lab-cham-bong-score vb-instrument"
      data-kind="score"
      data-face="2"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Football" : "Chạm Bóng"} / 02</small>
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
