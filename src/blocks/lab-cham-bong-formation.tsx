import React from "react";
export function LabChamBongFormation({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Formation" : "Đội hình";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "4–4–2" : "4–4–2",
    en ? "4–3–3" : "4–3–3",
    en ? "3–5–2" : "3–5–2",
  ];

  return (
    <section
      className="vb-root vb-lab-cham-bong-formation vb-instrument"
      data-kind="formation"
      data-face="1"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Football" : "Chạm Bóng"} / 01</small>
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
      <div className="vb-field">
        {[1, ...labels[a].split("–").map(Number)].map((n, i) => (
          <span key={i}>{" ● ".repeat(n)}</span>
        ))}
      </div>
    </section>
  );
}
