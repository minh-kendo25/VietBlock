import React from "react";
export function LabDauChanCheck({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Walk kit" : "Túi đi dạo";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Water" : "Nước",
    en ? "Leash" : "Dây",
    en ? "Ball" : "Bóng",
  ];

  return (
    <section
      className="vb-root vb-lab-dau-chan-check vb-instrument"
      data-kind="check"
      data-face="0"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Dog walk" : "Dấu Chân"} / 02</small>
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
      <output>{list.filter(Boolean).length + " / " + labels.length}</output>
      <progress
        aria-label={heading}
        value={list.filter(Boolean).length}
        max={3}
      />
    </section>
  );
}
