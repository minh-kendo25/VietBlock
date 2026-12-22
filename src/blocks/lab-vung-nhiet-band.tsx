import React from "react";
export function LabVungNhietBand({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Climate" : "Chế độ phòng";
  const [a, setA] = React.useState(0);
  const labels = [en ? "Cool" : "Mát", en ? "Quiet" : "Êm", en ? "Warm" : "Ấm"];
  const values = [19, 24, 28];

  return (
    <section
      className="vb-root vb-lab-vung-nhiet-band vb-instrument"
      data-kind="band"
      data-face="3"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Thermostat" : "Vùng Nhiệt"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output>{values[a] + " °C"}</output>
      <progress
        aria-label={heading}
        value={values[a]}
        max={Math.max(...values)}
      />
    </section>
  );
}
