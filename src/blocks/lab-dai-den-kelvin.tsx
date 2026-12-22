import React from "react";
export function LabDaiDenKelvin({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Light temperature" : "Nhiệt độ đèn";
  const [a, setA] = React.useState(4100);

  return (
    <section
      className="vb-root vb-lab-dai-den-kelvin vb-instrument"
      data-kind="kelvin"
      data-face="1"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "LED" : "Dải Đèn"} / 01</small>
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
