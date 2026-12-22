import React from "react";
export function LabCanHoSlots({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Viewings" : "Lịch xem nhà";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "08:45" : "08:45",
    en ? "10:30" : "10:30",
    en ? "14:00" : "14:00",
  ];

  return (
    <section
      className="vb-root vb-lab-can-ho-slots vb-instrument"
      data-kind="slots"
      data-face="4"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Apartment" : "Căn Hộ 07"} / 02</small>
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
