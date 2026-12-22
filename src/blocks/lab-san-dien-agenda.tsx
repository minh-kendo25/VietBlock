import React from "react";
export function LabSanDienAgenda({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Show planner" : "Lịch diễn";
  const [a, setA] = React.useState(0);
  const [list, setList] = React.useState<number[]>([0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Silk" : "Lụa",
    en ? "Denim" : "Denim",
    en ? "Gala" : "Dạ hội",
  ];
  const values = [15, 17, 20];

  return (
    <section
      className="vb-root vb-lab-san-dien-agenda vb-instrument"
      data-kind="agenda"
      data-face="3"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Runway" : "Sàn Diễn"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output>{values[a] + " :00"}</output>
      <button
        type="button"
        aria-pressed={!!list[a]}
        onClick={() => edit(a, +!list[a])}
      >
        {list[a]
          ? en
            ? "Scheduled ✓"
            : "Đã hẹn ✓"
          : en
            ? "Schedule"
            : "Đặt lịch"}
      </button>
    </section>
  );
}
