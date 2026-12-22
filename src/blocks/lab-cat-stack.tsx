import React from "react";
export function LabCatStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Priority" : "Việc ưu tiên";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Sketch" : "Phác thảo",
    en ? "Build" : "Dựng",
    en ? "Review" : "Đánh giá",
  ];

  return (
    <section
      className="vb-root vb-lab-cat-stack vb-instrument"
      data-kind="stack"
      data-face="2"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Focus" : "Cát Thời Gian"} / 02</small>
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
