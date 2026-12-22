import React from "react";
export function LabVetDemKelvin({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "White balance" : "Cân bằng trắng";
  const [a, setA] = React.useState(4100);

  return (
    <section
      className="vb-root vb-lab-vet-dem-kelvin vb-instrument"
      data-kind="kelvin"
      data-face="2"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Light trails" : "Vệt Đêm"} / 01</small>
      <h3>{heading}</h3>
      <div
        className="vb-glint"
        style={{
          background:
            "color-mix(in srgb,#ffae47 " + (9000 - a) / 70 + "%,#89caff)",
        }}
      />
      <label>
        <span>{"K"}</span>
        <input
          aria-label={"K"}
          type="range"
          min={2000}
          max={9000}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
    </section>
  );
}
