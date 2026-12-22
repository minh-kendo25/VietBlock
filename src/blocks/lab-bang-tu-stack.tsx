import React from "react";
export function LabBangTuStack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Playlist" : "Hàng đợi";
  const [list, setList] = React.useState<number[]>([0, 1, 2]);
  const labels = [
    en ? "Lights" : "Đèn",
    en ? "Night" : "Đêm",
    en ? "Bloom" : "Hoa",
  ];

  return (
    <section
      className="vb-root vb-lab-bang-tu-stack vb-instrument"
      data-kind="stack"
      data-face="1"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Cassette" : "Băng Từ"} / 02</small>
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
