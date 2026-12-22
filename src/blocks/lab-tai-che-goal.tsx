import React from "react";
export function LabTaiCheGoal({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Collection" : "Thu gom";
  const [a, setA] = React.useState(26);

  return (
    <section
      className="vb-root vb-lab-tai-che-goal vb-instrument"
      data-kind="goal"
      data-face="0"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Recycling" : "Vòng Đời"} / 02</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={75} />
      <output>{a + " / 75"}</output>
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={75}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
