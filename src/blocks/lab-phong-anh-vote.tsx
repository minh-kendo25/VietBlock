import React from "react";
export function LabPhongAnhVote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Audience award" : "Giải khán giả";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "Bridge" : "Cầu",
    en ? "Dawn" : "Sớm",
    en ? "Rain" : "Mưa",
  ];
  const values = [28, 41, 76];

  return (
    <section
      className="vb-root vb-lab-phong-anh-vote vb-instrument"
      data-kind="vote"
      data-face="3"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Gallery" : "Phòng Ảnh"} / 02</small>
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
