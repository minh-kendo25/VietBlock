import React from "react";
export function LabSonMaiLayers({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Coats" : "Lớp sơn";
  const [list, setList] = React.useState<number[]>([50, 32, 18]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Base" : "Vóc",
    en ? "Red" : "Son",
    en ? "Gold" : "Vàng",
  ];

  return (
    <section
      className="vb-root vb-lab-son-mai-layers vb-instrument"
      data-kind="layers"
      data-face="2"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lacquer" : "Vàng Son"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-plan">
        {list.map((v, i) => (
          <i key={i} style={{ flex: v, opacity: 1 - i * 0.32 }} />
        ))}
      </div>
      <div>
        {labels.map((s, i) => (
          <label key={s}>
            {s}
            <input
              aria-label={s}
              type="range"
              min="0"
              max="100"
              value={list[i]}
              onChange={(e) => edit(i, e.currentTarget.valueAsNumber)}
            />
            <b>{list[i]}</b>
          </label>
        ))}
      </div>
      <output>
        {list.reduce((sum, v) => sum + v, 0) + (en ? " units" : " đơn vị")}
      </output>
    </section>
  );
}
