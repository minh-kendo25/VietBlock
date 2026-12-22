import React from "react";
export function LabHuongSomMix({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Fragrance" : "Tháp hương";
  const [list, setList] = React.useState<number[]>([15, 30, 20]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Citrus" : "Cam",
    en ? "Jasmine" : "Nhài",
    en ? "Wood" : "Gỗ",
  ];

  return (
    <section
      className="vb-root vb-lab-huong-som-mix vb-instrument"
      data-kind="mix"
      data-face="1"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Perfume" : "Hương Sớm"} / 01</small>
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
