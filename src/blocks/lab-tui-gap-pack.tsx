import React from "react";
export function LabTuiGapPack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Capacity" : "Sức chứa";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Camera" : "Camera",
    en ? "Jacket" : "Áo",
    en ? "Flask" : "Nước",
  ];
  const values = [3, 4, 2];

  return (
    <section
      className="vb-root vb-lab-tui-gap-pack vb-instrument"
      data-kind="pack"
      data-face="2"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bags" : "Túi Gấp"} / 01</small>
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
        {list.reduce((sum, v, i) => sum + v * values[i], 0) + " L"}
      </output>
    </section>
  );
}
