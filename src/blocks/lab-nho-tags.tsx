import React from "react";
export function LabNhoTags({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Tasting notes" : "Hương vị";
  const [list, setList] = React.useState<number[]>([1, 0, 0, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Berry" : "Dâu",
    en ? "Herbs" : "Cỏ",
    en ? "Oak" : "Gỗ",
    en ? "Floral" : "Hoa",
    en ? "Citrus" : "Cam",
  ];

  return (
    <section
      className="vb-root vb-lab-nho-tags vb-instrument"
      data-kind="tags"
      data-face="4"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Vineyard" : "Nho Chín"} / 02</small>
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
