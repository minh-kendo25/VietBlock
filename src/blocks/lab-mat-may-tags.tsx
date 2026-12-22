import React from "react";
export function LabMatMayTags({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Labels" : "Phân loại";
  const [list, setList] = React.useState<number[]>([1, 0, 0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Round" : "Tròn",
    en ? "Hard" : "Cứng",
    en ? "Clear" : "Trong",
    en ? "Metal" : "Kim loại",
    en ? "Soft" : "Mềm",
  ];

  return (
    <section
      className="vb-root vb-lab-mat-may-tags vb-instrument"
      data-kind="tags"
      data-face="0"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Scanner" : "Mắt Máy"} / 02</small>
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
