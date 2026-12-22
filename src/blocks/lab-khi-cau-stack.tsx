import React from "react";
export function LabKhiCauStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Launch order" : "Thứ tự bay";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Cloud" : "Mây",
    en ? "Gull" : "Hải âu",
    en ? "Star" : "Sao",
  ];

  return (
    <section
      className="vb-root vb-lab-khi-cau-stack vb-instrument"
      data-kind="stack"
      data-face="0"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Balloon" : "Rực Trời"} / 01</small>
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
