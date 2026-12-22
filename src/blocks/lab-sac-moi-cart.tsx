import React from "react";
export function LabSacMoiCart({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Kit" : "Bộ son";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Matte" : "Lì",
    en ? "Gloss" : "Bóng",
    en ? "Balm" : "Dưỡng",
  ];
  const values = [195, 135, 95];

  return (
    <section
      className="vb-root vb-lab-sac-moi-cart vb-instrument"
      data-kind="cart"
      data-face="4"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Lip colors" : "Sắc Môi"} / 02</small>
      <h3>{heading}</h3>
      {labels.map((s, i) => (
        <div key={s} className="vb-choices">
          <span>
            {s} · {values[i]}k
          </span>
          <button
            type="button"
            aria-label={"− " + s}
            disabled={!list[i]}
            onClick={() => edit(i, list[i] - 1)}
          >
            −
          </button>
          {list[i]}
          <button
            type="button"
            aria-label={"+ " + s}
            onClick={() => edit(i, list[i] + 1)}
          >
            ＋
          </button>
        </div>
      ))}
      <output>
        {list.reduce((sum, v, i) => sum + v * values[i], 0) + "k ₫"}
      </output>
    </section>
  );
}
