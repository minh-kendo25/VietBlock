import React from "react";
export function LabDonGioCheck({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Station check" : "Kiểm tra trạm";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Sensor" : "Cảm biến",
    en ? "Link" : "Kết nối",
    en ? "Signal" : "Tín hiệu",
  ];

  return (
    <section
      className="vb-root vb-lab-don-gio-check vb-instrument"
      data-kind="check"
      data-face="1"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Wind farm" : "Đón Gió"} / 02</small>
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
