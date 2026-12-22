import React from "react";
export function LabVanHoaStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Layer order" : "Thứ tự lớp";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Glass" : "Kính",
    en ? "Mirror" : "Gương",
    en ? "Ink" : "Mực",
  ];

  return (
    <section
      className="vb-root vb-lab-van-hoa-stack vb-instrument"
      data-kind="stack"
      data-face="0"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Kaleidoscope" : "Vạn Hoa"} / 01</small>
      <h3>{heading}</h3>
      {list.map((n, i) => (
        <button
          type="button"
          key={n}
          disabled={!i}
          onClick={() => setList([n, ...list.filter((j) => j !== n)])}
        >
          {i + 1} · {labels[n]} {i > 0 ? "↑" : ""}
        </button>
      ))}
    </section>
  );
}
