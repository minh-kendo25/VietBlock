import React from "react";
export function LabNgoaiCanhAgenda({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Shooting plan" : "Lịch chụp";
  const [a, setA] = React.useState(0);
  const [list, setList] = React.useState<number[]>([0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "River" : "Sông",
    en ? "Bridge" : "Cầu",
    en ? "Market" : "Chợ",
  ];
  const values = [6, 12, 16];

  return (
    <section
      className="vb-root vb-lab-ngoai-canh-agenda vb-instrument"
      data-kind="agenda"
      data-face="3"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Locations" : "Ngoại Cảnh"} / 01</small>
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
