import React from "react";

export interface PlanetScaleProps {
  locale?: "vi" | "en";
}
export function PlanetScale({ locale = "vi" }: PlanetScaleProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Sao Thủy", "Trái Đất", "Sao Hỏa"]
      : ["Mercury", "Earth", "Mars"];
  const values = [4879, 12742, 6779];
  const [left, setLeft] = React.useState(0),
    [right, setRight] = React.useState(1);
  return (
    <section
      className="vb-root vb-card vb-planet-scale vx-box vx-layout-compare"
      lang={locale}
    >
      <header>
        <small>Hành Tinh　/　02</small>
        <h2>{t("Đường kính hành tinh", "Planet diameter")}</h2>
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
            <strong>{values[v]} km</strong>
            <progress max={Math.max(...values)} value={values[v]} />
          </div>
        ))}
      </div>
      <output>
        Δ <b>{Math.abs(values[left] - values[right])} km</b>
      </output>
    </section>
  );
}
