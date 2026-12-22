import React from "react";
export function LabKhiCauCart({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "View deck" : "Đài quan sát";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Seat" : "Ghế",
    en ? "Roof" : "Mái",
    en ? "Scope" : "Ống nhòm",
  ];
  const values = [90, 160, 20];

  return (
    <section
      className="vb-root vb-lab-khi-cau-cart vb-instrument"
      data-kind="cart"
      data-face="1"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Balloon" : "Rực Trời"} / 02</small>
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
