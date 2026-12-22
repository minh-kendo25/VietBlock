import React from "react";
export function LabMatNaTags({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Costume" : "Phục trang";
  const [list, setList] = React.useState<number[]>([1, 0, 0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Cape" : "Áo",
    en ? "Gloves" : "Găng",
    en ? "Hat" : "Mũ",
    en ? "Flowers" : "Hoa",
    en ? "Fan" : "Quạt",
  ];

  return (
    <section
      className="vb-root vb-lab-mat-na-tags vb-instrument"
      data-kind="tags"
      data-face="0"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Masks" : "Hóa Trang"} / 01</small>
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
    </section>
  );
}
