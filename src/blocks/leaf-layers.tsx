import React from "react";

export interface LeafLayersProps {
  locale?: "vi" | "en";
}
export function LeafLayers({ locale = "vi" }: LeafLayersProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Gân lá", "Lưới ô", "Đánh dấu"]
      : ["Veins", "Grid", "Markers"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-leaf-layers vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Vi Cảnh　/　03</small>
        <h2>{t("Lớp ảnh thực vật", "Leaf overlays")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          key={n}
          className="vx-row vx-switch"
          role="switch"
          aria-checked={on[i]}
          onClick={() => set(on.map((x, k) => (k === i ? !x : x)))}
        >
          <span>{n}</span>
          <i />
        </button>
      ))}
      <output>
        {t("Đang bật", "Enabled")}
        <b>
          {on.filter(Boolean).length}/{on.length}
        </b>
      </output>
    </section>
  );
}
