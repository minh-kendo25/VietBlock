import React from "react";
export function LabPhaLeBeat({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Drum pattern" : "Nhịp trống";
  const [list, setList] = React.useState<number[]>([
    1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0,
  ]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [en ? "Kick" : "Trầm", en ? "Clap" : "Vỗ", en ? "Hat" : "Hat"];

  return (
    <section
      className="vb-root vb-lab-pha-le-beat vb-instrument"
      data-kind="beat"
      data-face="5"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Crystal" : "Pha Lê"} / 02</small>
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
