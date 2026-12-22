import React from "react";

export interface HeadphoneSpecProps {
  locale?: "vi" | "en";
}
export function HeadphoneSpec({ locale = "vi" }: HeadphoneSpecProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Lite", "Studio", "Max"] : ["Lite", "Studio", "Max"];
  const values = [22, 36, 48];
  const [left, setLeft] = React.useState(0),
    [right, setRight] = React.useState(1);
  return (
    <section
      className="vb-root vb-card vb-headphone-spec vx-box vx-layout-compare"
      lang={locale}
    >
      <header>
        <small>Stereo　/　02</small>
        <h2>{t("So sánh thời lượng pin", "Battery comparison")}</h2>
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
            <strong>{values[v]} h</strong>
            <progress max={Math.max(...values)} value={values[v]} />
          </div>
        ))}
      </div>
      <output>
        Δ <b>{Math.abs(values[left] - values[right])} h</b>
      </output>
    </section>
  );
}
