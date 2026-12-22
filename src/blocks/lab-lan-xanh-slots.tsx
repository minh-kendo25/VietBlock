import React from "react";
export function LabLanXanhSlots({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Lanes" : "Làn còn trống";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "06:00" : "06:00",
    en ? "08:00" : "08:00",
    en ? "17:30" : "17:30",
  ];

  return (
    <section
      className="vb-root vb-lab-lan-xanh-slots vb-instrument"
      data-kind="slots"
      data-face="4"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Swimming" : "Làn Xanh"} / 02</small>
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
