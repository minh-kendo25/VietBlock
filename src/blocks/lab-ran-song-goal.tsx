import React from "react";
export function LabRanSongGoal({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Nursery" : "Ươm san hô";
  const [a, setA] = React.useState(48);

  return (
    <section
      className="vb-root vb-lab-ran-song-goal vb-instrument"
      data-kind="goal"
      data-face="4"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Reef" : "Rạn Sống"} / 02</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={120} />
      <output>{a + " / 120"}</output>
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={120}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
