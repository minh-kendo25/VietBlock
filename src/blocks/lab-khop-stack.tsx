import React from "react";
export function LabKhopStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Commands" : "Chuỗi lệnh";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Grab" : "Gắp",
    en ? "Lift" : "Nâng",
    en ? "Drop" : "Thả",
  ];

  return (
    <section
      className="vb-root vb-lab-khop-stack vb-instrument"
      data-kind="stack"
      data-face="5"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Robot arm" : "Khớp Nối"} / 02</small>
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
