import React from "react";
export function LabXacSuatCoin({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Toss" : "Tung đồng xu";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);

  return (
    <section
      className="vb-root vb-lab-xac-suat-coin vb-instrument"
      data-kind="coin"
      data-face="0"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Probability" : "Cơ Hội"} / 01</small>
      <h3>{heading}</h3>
      <output>
        {!b ? "◉" : a ? (en ? "Heads" : "Ngửa") : en ? "Tails" : "Sấp"}
      </output>
      <p aria-live="polite">
        {en ? "Attempts" : "Số lần thử"} · {b}
      </p>
      <button
        type="button"
        onClick={() => {
          setB(b + 1);
          setA(Math.floor(Math.random() * 2));
        }}
      >
        {en ? "Flip coin" : "Tung xu"}
      </button>
    </section>
  );
}
