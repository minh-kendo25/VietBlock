import React from "react";

export interface RainVolumeProps {
  locale?: "vi" | "en";
}
export function RainVolume({ locale = "vi" }: RainVolumeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Cao nguyên", "Đồng bằng", "Ven biển"]
      : ["Plateau", "Plains", "Coast"];
  const values = [180, 124, 146];
  const [left, setLeft] = React.useState(0),
    [right, setRight] = React.useState(1);
  return (
    <section
      className="vb-root vb-card vb-rain-volume vx-box vx-layout-compare"
      lang={locale}
    >
      <header>
        <small>Mùa Mưa　/　02</small>
        <h2>{t("Lượng mưa theo vùng", "Regional rainfall")}</h2>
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
            <strong>{values[v]} mm</strong>
            <progress max={Math.max(...values)} value={values[v]} />
          </div>
        ))}
      </div>
      <output>
        Δ <b>{Math.abs(values[left] - values[right])} mm</b>
      </output>
    </section>
  );
}
