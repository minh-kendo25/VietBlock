import React from "react";
export function LabBuongToiWipe({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Negative" : "Ảnh âm bản";
  const [a, setA] = React.useState(42);

  return (
    <section
      className="vb-root vb-lab-buong-toi-wipe vb-instrument"
      data-kind="wipe"
      data-face="1"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Darkroom" : "Buồng Tối"} / 01</small>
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
    </section>
  );
}
