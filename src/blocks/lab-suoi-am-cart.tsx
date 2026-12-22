import React from "react";
export function LabSuoiAmCart({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Spa menu" : "Gói thư giãn";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Bath" : "Tắm",
    en ? "Sauna" : "Sauna",
    en ? "Tea" : "Trà",
  ];
  const values = [150, 85, 28];

  return (
    <section
      className="vb-root vb-lab-suoi-am-cart vb-instrument"
      data-kind="cart"
      data-face="3"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Spa" : "Suối Ấm"} / 01</small>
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
