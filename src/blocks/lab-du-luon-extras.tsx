import React from "react";
export function LabDuLuonExtras({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Tandem" : "Bay đôi";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Flight" : "Bay",
    en ? "Photo" : "Ảnh",
    en ? "Pickup" : "Xe",
  ];
  const values = [1600, 240, 130];

  return (
    <section
      className="vb-root vb-lab-du-luon-extras vb-instrument"
      data-kind="extras"
      data-face="0"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Paragliding" : "Dù Lượn"} / 02</small>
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
