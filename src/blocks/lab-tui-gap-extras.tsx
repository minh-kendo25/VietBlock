import React from "react";
export function LabTuiGapExtras({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Accessories" : "Tùy biến túi";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [en ? "Bag" : "Túi", en ? "Strap" : "Dây", en ? "Tag" : "Thẻ"];
  const values = [760, 90, 35];

  return (
    <section
      className="vb-root vb-lab-tui-gap-extras vb-instrument"
      data-kind="extras"
      data-face="3"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bags" : "Túi Gấp"} / 02</small>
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
