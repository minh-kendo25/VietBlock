import React from "react";

export interface MineralHardnessProps {
  locale?: "vi" | "en";
}
export function MineralHardness({ locale = "vi" }: MineralHardnessProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Calcite", "Quartz", "Topaz"]
      : ["Calcite", "Quartz", "Topaz"];
  const values = [3, 7, 8];
  const [left, setLeft] = React.useState(0),
    [right, setRight] = React.useState(1);
  return (
    <section
      className="vb-root vb-card vb-mineral-hardness vx-box vx-layout-compare"
      lang={locale}
    >
      <header>
        <small>Địa Tầng　/　02</small>
        <h2>{t("Độ cứng khoáng vật", "Mineral hardness")}</h2>
      </header>
      <div className="vx-duo">
        {[left, right].map((v, i) => (
          <div key={i}>
            <select
              aria-label={i ? "B" : "A"}
              value={v}
              onChange={(e) => (i ? setRight : setLeft)(+e.target.value)}
            >
              {names.map((n, k) => (
                <option value={k} key={k}>
                  {n}
                </option>
              ))}
            </select>
            <strong>{values[v]}</strong>
            <progress max={Math.max(...values)} value={values[v]} />
          </div>
        ))}
      </div>
      <output>
        Δ <b>{Math.abs(values[left] - values[right])}</b>
      </output>
    </section>
  );
}
