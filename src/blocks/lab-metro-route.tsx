import React from "react";
export function LabMetroRoute({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Next stop" : "Ga kế tiếp";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Bến Thành" : "Bến Thành",
    en ? "Opera" : "Nhà hát",
    en ? "Ba Son" : "Ba Son",
  ];
  const values = [2, 4, 7];

  return (
    <section
      className="vb-root vb-lab-metro-route vb-instrument"
      data-kind="route"
      data-face="0"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Metro" : "Tuyến Xanh"} / 01</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={2} />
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
      <output>{labels[a] + " · " + values[a] + " min"}</output>
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {en ? "Next" : "Tiếp theo"} →
      </button>
    </section>
  );
}
