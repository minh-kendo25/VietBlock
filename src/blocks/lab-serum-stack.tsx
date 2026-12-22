import React from "react";
export function LabSerumStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Vanity" : "Ngăn chăm sóc";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Cleanser" : "Rửa",
    en ? "Serum" : "Serum",
    en ? "Cream" : "Kem",
  ];

  return (
    <section
      className="vb-root vb-lab-serum-stack vb-instrument"
      data-kind="stack"
      data-face="2"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Serum" : "Giọt Mềm"} / 01</small>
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
