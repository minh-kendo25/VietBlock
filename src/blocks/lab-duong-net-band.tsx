import React from "react";
export function LabDuongNetBand({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Span" : "Chiều rộng mái";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Porch" : "Hiên",
    en ? "Lobby" : "Sảnh",
    en ? "Studio" : "Xưởng",
  ];
  const values = [2, 5, 9];

  return (
    <section
      className="vb-root vb-lab-duong-net-band vb-instrument"
      data-kind="band"
      data-face="2"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Folded roof" : "Nếp Gấp"} / 01</small>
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
      <output>{values[a] + " m"}</output>
      <progress
        aria-label={heading}
        value={values[a]}
        max={Math.max(...values)}
      />
    </section>
  );
}
