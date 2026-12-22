import React from "react";
export function LabNhaLaSwitch({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Greenhouse" : "Nhà ươm";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Mist" : "Sương",
    en ? "Light" : "Đèn",
    en ? "Fan" : "Quạt",
  ];

  return (
    <section
      className="vb-root vb-lab-nha-la-switch vb-instrument"
      data-kind="switch"
      data-face="2"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Terrarium" : "Vườn Kín"} / 02</small>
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
    </section>
  );
}
