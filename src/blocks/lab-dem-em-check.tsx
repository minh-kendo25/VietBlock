import React from "react";
export function LabDemEmCheck({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Bedtime routine" : "Nghi thức tối";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Read" : "Đọc",
    en ? "Alarm" : "Báo thức",
    en ? "Lights off" : "Tắt đèn",
  ];

  return (
    <section
      className="vb-root vb-lab-dem-em-check vb-instrument"
      data-kind="check"
      data-face="3"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bedtime" : "Đêm Êm"} / 02</small>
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
      <progress
        aria-label={heading}
        value={list.filter(Boolean).length}
        max={3}
      />
    </section>
  );
}
