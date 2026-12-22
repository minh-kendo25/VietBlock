import React from "react";
export function LabGhimTags({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Tags" : "Nhãn ghi chú";
  const [list, setList] = React.useState<number[]>([1, 0, 0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Urgent" : "Gấp",
    en ? "Later" : "Hẹn",
    en ? "Personal" : "Riêng",
    en ? "Team" : "Nhóm",
    en ? "Read" : "Đọc",
  ];

  return (
    <section
      className="vb-root vb-lab-ghim-tags vb-instrument"
      data-kind="tags"
      data-face="3"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Notes" : "Bảng Ghim"} / 02</small>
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
