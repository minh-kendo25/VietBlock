import React from "react";
export function LabNhipTayBeat({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Beat pad" : "Bàn phím nhịp";
  const [list, setList] = React.useState<number[]>([
    1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0,
  ]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Left" : "Trái",
    en ? "Mid" : "Giữa",
    en ? "Right" : "Phải",
  ];

  return (
    <section
      className="vb-root vb-lab-nhip-tay-beat vb-instrument"
      data-kind="beat"
      data-face="5"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Rhythm" : "Bắt Nhịp"} / 01</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <div className="vb-pattern" key={i}>
          <span>{s}</span>
          {Array.from({ length: 6 }, (_, j) => i * 6 + j).map((n) => (
            <button
              type="button"
              key={n}
              aria-label={s + " " + ((n % 6) + 1)}
              aria-pressed={!!list[n]}
              onClick={() => edit(n, +!list[n])}
            >
              {list[n] ? "●" : "·"}
            </button>
          ))}
        </div>
      ))}
    </section>
  );
}
