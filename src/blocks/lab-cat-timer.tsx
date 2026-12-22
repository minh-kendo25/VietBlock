import React from "react";
export function LabCatTimer({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Focus sprint" : "Phiên tập trung";
  const [a, setA] = React.useState(30);
  const [b, setB] = React.useState(0);
  const values = [30, 60, 90];
  React.useEffect(() => {
    if (!b || !a) return;
    const timer = setTimeout(() => setA(a - 1), 1000);
    return () => clearTimeout(timer);
  }, [a, b]);
  return (
    <section
      className="vb-root vb-lab-cat-timer vb-instrument"
      data-kind="timer"
      data-face="1"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Focus" : "Cát Thời Gian"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {values.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => {
              setA(v);
              setB(0);
            }}
          >
            {v}s
          </button>
        ))}
      </div>
      <output>{a + " s"}</output>
      <button type="button" disabled={!a} onClick={() => setB(+!b)}>
        {b ? "Ⅱ" : "▷"}
      </button>
    </section>
  );
}
