import React from "react";
export function LabTrenMayRoute({
  locale = "vi",
  stop,
  onStop,
}: {
  locale?: "vi" | "en";
  stop?: number;
  onStop?: (next: number) => void;
}) {
  const en = locale === "en",
    heading = en ? "Flight legs" : "Điểm dừng";
  const [local, setLocal] = React.useState(0);
  const a = stop ?? local;
  function setA(i: number) {
    setLocal(i);
    onStop?.(i);
  }
  const labels = [
    en ? "Hà Nội" : "Hà Nội",
    en ? "Đà Nẵng" : "Đà Nẵng",
    en ? "Phú Quốc" : "Phú Quốc",
  ];
  const values = [0, 80, 185];

  return (
    <section
      className="vb-root vb-lab-tren-may-route vb-instrument"
      data-kind="route"
      data-face="4"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Flight" : "Trên Mây"} / 01</small>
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
      <output>{labels[a] + " · " + values[a] + (en ? " min" : " phút")}</output>
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {en ? "Next" : "Tiếp theo"} →
      </button>
    </section>
  );
}
