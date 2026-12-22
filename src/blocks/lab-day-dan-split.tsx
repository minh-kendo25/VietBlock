import React from "react";
export function LabDayDanSplit({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Budget" : "Ngân sách";
  const [list, setList] = React.useState<number[]>([50, 30, 20]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Fixed" : "Cố định",
    en ? "Flexible" : "Khác",
    en ? "Save" : "Để dành",
  ];

  return (
    <section
      className="vb-root vb-lab-day-dan-split vb-instrument"
      data-kind="split"
      data-face="5"
      style={
        {
          "--night": "#511832",
          "--beam": "#ffab65",
          "--spark": "#ff7090",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Savings" : "Đầy Dần"} / 02</small>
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
