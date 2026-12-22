import React from "react";
export function LabBuomSteps({
  locale = "vi",
  onPhase,
}: {
  locale?: "vi" | "en";
  onPhase?: (i: number) => void;
}) {
  const en = locale === "en",
    heading = en ? "Life cycle" : "Biến thái";
  const [a, setValue] = React.useState(0);
  function setA(i: number) {
    setValue(i);
    onPhase?.(i);
  }
  const labels = [
    en ? "Caterpillar" : "Sâu",
    en ? "Pupa" : "Nhộng",
    en ? "Butterfly" : "Bướm",
  ];

  return (
    <section
      className="vb-root vb-lab-buom-steps vb-instrument"
      data-kind="steps"
      data-face="3"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Butterfly" : "Lột Xác"} / 01</small>
      <h3>{heading}</h3>
      <p aria-live="polite">
        {
          (en
            ? [
                "A caterpillar feeds on leaves and moults as it grows.",
                "Inside the chrysalis, adult wings and legs develop.",
                "The adult expands its wings and lets them dry before flight.",
              ]
            : [
                "Sâu non ăn lá và lột da nhiều lần để lớn lên.",
                "Trong lớp vỏ nhộng, cánh và chân của bướm trưởng thành dần hình thành.",
                "Khi ra khỏi vỏ nhộng, bướm bơm dịch vào gân cánh rồi đợi cánh khô trước khi bay.",
              ])[a]
        }
      </p>
      <progress aria-label={heading} value={a + 1} max={3} />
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
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {a === 2 ? "↺" : "→"} {labels[(a + 1) % 3]}
      </button>
    </section>
  );
}
