import React from "react";
export function LabTanSauCross({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Crossfade" : "Bàn trộn";
  const [a, setA] = React.useState(42);
  const labels = [en ? "Rain" : "Mưa", en ? "Forest" : "Rừng"];

  return (
    <section
      className="vb-root vb-lab-tan-sau-cross vb-instrument"
      data-kind="cross"
      data-face="5"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Deep mix" : "Tần Sâu"} / 01</small>
      <h3>{heading}</h3>
      <div
        className="vb-glint"
        style={{
          background:
            "linear-gradient(108deg,var(--beam) " +
            a +
            "%,var(--spark) " +
            a +
            "%)",
        }}
      />
      <label>
        <span>{heading}</span>
        <input
          aria-label={heading}
          type="range"
          min={0}
          max={100}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <output>
        {labels[0] + " " + a + "% · " + labels[1] + " " + (100 - a) + "%"}
      </output>
    </section>
  );
}
