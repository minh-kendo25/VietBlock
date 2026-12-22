import React from "react";
export function LabThienMix({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Soundscape" : "Cảnh âm";
  const [list, setList] = React.useState<number[]>([20, 45, 60]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Wind" : "Gió",
    en ? "Birds" : "Chim",
    en ? "Stream" : "Suối",
  ];

  return (
    <section
      className="vb-root vb-lab-thien-mix vb-instrument"
      data-kind="mix"
      data-face="1"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Stillness" : "Tĩnh"} / 01</small>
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
            <b>{list[i]}%</b>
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
