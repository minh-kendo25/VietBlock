import React from "react";
export function LabDauChanRoute({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Walking" : "Đi dạo";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Home" : "Nhà",
    en ? "Park" : "Công viên",
    en ? "Lake" : "Hồ",
  ];
  const values = [0, 8, 17];

  return (
    <section
      className="vb-root vb-lab-dau-chan-route vb-instrument"
      data-kind="route"
      data-face="5"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Dog walk" : "Dấu Chân"} / 01</small>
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
