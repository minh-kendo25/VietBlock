import React from "react";
export function LabSanDienVote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Favorite look" : "Thiết kế yêu thích";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "Mono" : "Đơn",
    en ? "Print" : "Hoa",
    en ? "Pleats" : "Xếp ly",
  ];
  const values = [65, 29, 38];

  return (
    <section
      className="vb-root vb-lab-san-dien-vote vb-instrument"
      data-kind="vote"
      data-face="4"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Runway" : "Sàn Diễn"} / 02</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={a === i}
          onClick={() => setA(a === i ? -1 : i)}
        >
          {s} · {values[i] + +(a === i)}
          <progress
            max={Math.max(...values) + 1}
            value={values[i] + +(a === i)}
          />
        </button>
      ))}
    </section>
  );
}
