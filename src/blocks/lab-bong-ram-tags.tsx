import React from "react";
export function LabBongRamTags({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Embroidery" : "Họa tiết thêu";
  const [list, setList] = React.useState<number[]>([1, 0, 0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Leaf" : "Lá",
    en ? "Sea" : "Biển",
    en ? "Star" : "Sao",
    en ? "Stripes" : "Sọc",
    en ? "Text" : "Chữ",
  ];

  return (
    <section
      className="vb-root vb-lab-bong-ram-tags vb-instrument"
      data-kind="tags"
      data-face="1"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Hats" : "Bóng Râm"} / 02</small>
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
