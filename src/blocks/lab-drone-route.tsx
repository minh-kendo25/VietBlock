import React from "react";
export function LabDroneRoute({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Waypoints" : "Điểm khảo sát";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Field" : "Đồng",
    en ? "Forest" : "Rừng",
    en ? "Lake" : "Hồ",
  ];
  const values = [1, 4, 8];

  return (
    <section
      className="vb-root vb-lab-drone-route vb-instrument"
      data-kind="route"
      data-face="1"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Drone" : "Cánh Quạt"} / 02</small>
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
      <output>{labels[a] + " · " + values[a] + " km"}</output>
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {en ? "Next" : "Tiếp theo"} →
      </button>
    </section>
  );
}
