import React from "react";
export function LabTanSauMix({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Sound mix" : "Phòng nghe";
  const [list, setList] = React.useState<number[]>([72, 50, 30]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Voice" : "Giọng",
    en ? "Backing" : "Nền",
    en ? "Echo" : "Vang",
  ];

  return (
    <section
      className="vb-root vb-lab-tan-sau-mix vb-instrument"
      data-kind="mix"
      data-face="0"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Deep mix" : "Tần Sâu"} / 02</small>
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
