import React from "react";
export function LabDayDanGoal({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Travel fund" : "Quỹ đi xa";
  const [a, setA] = React.useState(2400);

  return (
    <section
      className="vb-root vb-lab-day-dan-goal vb-instrument"
      data-kind="goal"
      data-face="4"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Savings" : "Đầy Dần"} / 01</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={8000} />
      <output>{a + " / 8000"}</output>
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={8000}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
