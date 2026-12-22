import React from "react";
export function LabNhaLaLayers({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Pot layers" : "Chậu cây";
  const [list, setList] = React.useState<number[]>([18, 58, 24]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Pebbles" : "Sỏi",
    en ? "Soil" : "Đất",
    en ? "Moss" : "Rêu",
  ];

  return (
    <section
      className="vb-root vb-lab-nha-la-layers vb-instrument"
      data-kind="layers"
      data-face="1"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Terrarium" : "Vườn Kín"} / 01</small>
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
