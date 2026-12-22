import React from "react";
export function LabMatKinhExtras({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Frames" : "Gọng kính";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Lens" : "Tròng",
    en ? "Tint" : "Màu",
    en ? "Case" : "Hộp",
  ];
  const values = [620, 120, 85];

  return (
    <section
      className="vb-root vb-lab-mat-kinh-extras vb-instrument"
      data-kind="extras"
      data-face="0"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lenses" : "Trong Veo"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={!!list[i]}
            onClick={() => edit(i, +!list[i])}
          >
            {list[i] ? "✓ " : ""}
            {s}
          </button>
        ))}
      </div>
      <output>
        {list.reduce((sum, v, i) => sum + v * values[i], 0) + " k ₫"}
      </output>
    </section>
  );
}
