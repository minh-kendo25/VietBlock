import React from "react";
export function LabMeoSlots({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Visit" : "Ghé trạm";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "09:15" : "09:15",
    en ? "11:00" : "11:00",
    en ? "15:00" : "15:00",
  ];

  return (
    <section
      className="vb-root vb-lab-meo-slots vb-instrument"
      data-kind="slots"
      data-face="5"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cats" : "Mèo Nhà"} / 02</small>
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
      <output>
        {a < 0 ? (en ? "Choose a time" : "Chọn giờ") : "✓ " + labels[a]}
      </output>
    </section>
  );
}
