import React from "react";
export function LabDuHocCheck({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Documents" : "Hồ sơ nhập học";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Transcript" : "Học bạ",
    en ? "Offer" : "Thư mời",
    en ? "Certificate" : "Chứng chỉ",
  ];

  return (
    <section
      className="vb-root vb-lab-du-hoc-check vb-instrument"
      data-kind="check"
      data-face="0"
      style={
        {
          "--night": "#093945",
          "--beam": "#4cd3ac",
          "--spark": "#efbb7c",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Admissions" : "Mở Lối"} / 01</small>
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
