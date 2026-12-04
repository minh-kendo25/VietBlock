import React, { useState } from "react";

const materials = [
  {
    id: "jelly",
    vi: "Thạch mơ",
    en: "Apricot jelly",
    hex: "#ff955f",
    shadow: "#7d2e28",
  },
  {
    id: "chrome",
    vi: "Chrome tím",
    en: "Violet chrome",
    hex: "#a6a3ff",
    shadow: "#21204f",
  },
  {
    id: "ceramic",
    vi: "Men ngọc",
    en: "Celadon glaze",
    hex: "#4acfae",
    shadow: "#12483e",
  },
] as const;

export interface MaterialLabProps {
  locale?: "vi" | "en";
  onSelect?: (hex: string) => void;
}

export function MaterialLab({ locale = "vi", onSelect }: MaterialLabProps) {
  const en = locale === "en";
  const [material, setMaterial] = useState<(typeof materials)[number]>(
    materials[0],
  );
  return (
    <section
      className="vb-root vb-experiment vb-materials"
      lang={locale}
      data-material={material.id}
      style={
        {
          "--material": material.hex,
          "--material-shadow": material.shadow,
        } as React.CSSProperties
      }
    >
      <header>
        <h2>{en ? "Material lab" : "Xưởng vật liệu"}</h2>
        <output aria-live="polite">{material.hex}</output>
      </header>
      <div className="vb-material-scene" aria-hidden="true">
        <div className="vb-material-object" />
        <div className="vb-material-plinth" />
      </div>
      <div
        className="vb-material-swatches"
        role="group"
        aria-label={en ? "Materials" : "Vật liệu"}
      >
        {materials.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={material === item}
            onClick={() => {
              setMaterial(item);
              onSelect?.(item.hex);
            }}
          >
            <span style={{ background: item.hex }} />
            {item[locale]}
          </button>
        ))}
      </div>
    </section>
  );
}
