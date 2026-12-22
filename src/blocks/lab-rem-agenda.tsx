import React from "react";
export function LabRemAgenda({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Schedule" : "Hẹn mở rèm";
  const [a, setA] = React.useState(0);
  const [list, setList] = React.useState<number[]>([0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Kitchen" : "Bếp",
    en ? "Hall" : "Sảnh",
    en ? "Study" : "Phòng đọc",
  ];
  const values = [6, 8, 10];

  return (
    <section
      className="vb-root vb-lab-rem-agenda vb-instrument"
      data-kind="agenda"
      data-face="2"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Blinds" : "Nắng Qua Rèm"} / 01</small>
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
