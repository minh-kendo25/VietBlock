import React from "react";
export function LabThuyAmBand({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Bands" : "Dải âm";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Deep" : "Đáy",
    en ? "Reef" : "Rạn",
    en ? "Surface" : "Mặt",
  ];
  const values = [85, 210, 370];

  return (
    <section
      className="vb-root vb-lab-thuy-am-band vb-instrument"
      data-kind="band"
      data-face="1"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Sonar" : "Thủy Âm"} / 01</small>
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
      <output>{values[a] + " Hz"}</output>
      <progress
        aria-label={heading}
        value={values[a]}
        max={Math.max(...values)}
      />
    </section>
  );
}
