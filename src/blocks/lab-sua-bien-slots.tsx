import React from "react";
export function LabSuaBienSlots({
  locale = "vi",
  onTime,
}: {
  locale?: "vi" | "en";
  onTime?: (time: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Tours" : "Suất tham quan";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "09:30" : "09:30",
    en ? "13:15" : "13:15",
    en ? "17:00" : "17:00",
  ];

  return (
    <section
      className="vb-root vb-lab-sua-bien-slots vb-instrument"
      data-kind="slots"
      data-face="2"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Jellyfish" : "Trôi"} / 01</small>
      <h3>{heading}</h3>
      <svg
        viewBox="0 0 390 110"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            opacity={0.18 + i * 0.046}
            d={
              "M0 " +
              (55 + i * 3) +
              "C95 " +
              (i * 6 - 65) +
              " 229 " +
              (i * 4 + 92) +
              " 390 " +
              (i * 6 + 13)
            }
          />
        ))}
        {[65, 195, 325].map((x, i) => (
          <g
            key={x}
            transform={"translate(" + x + " " + [41, 59, 75][i] + ")"}
            opacity={a === i ? 1 : 0.48}
          >
            <circle r={a === i ? 16 : 9} fill="#0b374b" />
            <circle r="4" fill="currentColor" />
          </g>
        ))}
      </svg>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => {
              setA(i);
              onTime?.(labels[i]);
            }}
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
