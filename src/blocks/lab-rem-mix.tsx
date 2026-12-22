import React from "react";
export function LabRemMix({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Shades" : "Rèm theo phòng";
  const [list, setList] = React.useState<number[]>([12, 56, 97]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Left" : "Trái",
    en ? "Mid" : "Giữa",
    en ? "Right" : "Phải",
  ];

  return (
    <section
      className="vb-root vb-lab-rem-mix vb-instrument"
      data-kind="mix"
      data-face="3"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Blinds" : "Nắng Qua Rèm"} / 02</small>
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
