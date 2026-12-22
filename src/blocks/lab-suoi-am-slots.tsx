import React from "react";
export function LabSuoiAmSlots({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Arrival" : "Giờ đón khách";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "10:15" : "10:15",
    en ? "12:30" : "12:30",
    en ? "16:45" : "16:45",
  ];

  return (
    <section
      className="vb-root vb-lab-suoi-am-slots vb-instrument"
      data-kind="slots"
      data-face="4"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Spa" : "Suối Ấm"} / 02</small>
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
