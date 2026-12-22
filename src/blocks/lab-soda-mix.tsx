import React from "react";
export function LabSodaMix({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Blend" : "Pha vị";
  const [list, setList] = React.useState<number[]>([25, 18, 44]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Berry" : "Dâu",
    en ? "Lime" : "Chanh",
    en ? "Peach" : "Đào",
  ];

  return (
    <section
      className="vb-root vb-lab-soda-mix vb-instrument"
      data-kind="mix"
      data-face="1"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Soda" : "Sủi"} / 01</small>
      <h3>{heading}</h3>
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
            <b>{list[i]}ml</b>
          </label>
        ))}
      </div>
      <div className="vb-plan">
        {list.map((v, i) => (
          <i key={i} style={{ flex: v, opacity: 1 - i * 0.32 }} />
        ))}
      </div>
    </section>
  );
}
