import React from "react";
export function LabXacSuatDice({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Dice" : "Xúc xắc";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);

  return (
    <section
      className="vb-root vb-lab-xac-suat-dice vb-instrument"
      data-kind="dice"
      data-face="1"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Probability" : "Cơ Hội"} / 02</small>
      <h3>{heading}</h3>
      <output>{"⚀⚁⚂⚃⚄⚅"[a]}</output>
      <p aria-live="polite">
        {en ? "Attempts" : "Số lần thử"} · {b}
      </p>
      <button
        type="button"
        onClick={() => {
          setB(b + 1);
          setA(Math.floor(Math.random() * 6));
        }}
      >
        {en ? "Roll" : "Gieo xúc xắc"}
      </button>
    </section>
  );
}
