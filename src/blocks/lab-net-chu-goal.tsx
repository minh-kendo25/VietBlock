import React from "react";
export function LabNetChuGoal({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Vocabulary" : "Từ mới";
  const [a, setA] = React.useState(14);

  return (
    <section
      className="vb-root vb-lab-net-chu-goal vb-instrument"
      data-kind="goal"
      data-face="5"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Writing" : "Nét Chữ"} / 02</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={40} />
      <output>{a + " / 40"}</output>
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={40}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
