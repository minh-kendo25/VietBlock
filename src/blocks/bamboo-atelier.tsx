import React, { useState } from "react";

const materials = [
  {
    id: "grove",
    name: { vi: "Tre xanh", en: "Green bamboo" },
    description: { vi: "Sắc lá non, thân tre vươn thẳng và bóng râm mát.", en: "Fresh leaves, upright stems and cool shade." },
  },
  {
    id: "smoked",
    name: { vi: "Tre hun", en: "Smoked bamboo" },
    description: { vi: "Tông nâu mật với đốt tre sẫm và bề mặt ấm.", en: "Honey-brown tones, dark joints and a warm finish." },
  },
  {
    id: "woven",
    name: { vi: "Nan đan", en: "Woven strips" },
    description: { vi: "Nan tre đan chéo, bắt sáng ở những chỗ giao nhau.", en: "Crossed bamboo strips catch the light where they overlap." },
  },
] as const;

const grove = [
  { x: "10%", w: "7%", angle: "-10deg", opacity: 0.48 },
  { x: "23%", w: "6%", angle: "7deg", opacity: 0.74 },
  { x: "38%", w: "11%", angle: "-5deg", opacity: 0.91 },
  { x: "54%", w: "6%", angle: "11deg", opacity: 0.64 },
  { x: "68%", w: "8%", angle: "3deg", opacity: 0.88 },
  { x: "81%", w: "6%", angle: "-10deg", opacity: 0.62 },
] as const;

export interface BambooAtelierProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function BambooAtelier({ locale = "vi", preview = false }: BambooAtelierProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const material = materials[selected];

  return (
    <section className="vb-root vb-heritage vb-bamboo" lang={locale} data-material={material.id} data-preview={preview}>
      <div className="vb-bamboo-art" aria-hidden="true">
        {material.id === "woven" ? <i className="vb-bamboo-weave" /> : grove.map(({ x, w, angle, opacity }, index) => (
          <div
            key={x}
            className="vb-bamboo-stem"
            style={{ "--stem-x": x, "--stem-w": w, "--stem-angle": angle, "--stem-delay": `-${index * 0.75}s`, opacity } as React.CSSProperties}
          >
            <span className="vb-bamboo-leaves"><i /><i /><i /></span>
          </div>
        ))}
      </div>
      <div className="vb-bamboo-copy">
        <p className="vb-heritage-kicker">{en ? "Vietnamese materials" : "Chất liệu Việt"}</p>
        <h2>{en ? "Bamboo atelier" : "Xưởng tre"}</h2>
        <p>{en ? "From the bamboo grove to the weaving table." : "Từ bóng lũy tre đến mặt nan đan."}</p>
        <div className="vb-heritage-options" role="group" aria-label={en ? "Bamboo finishes" : "Chọn chất liệu tre"}>
          {materials.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {item.name[locale]}
            </button>
          ))}
        </div>
        <p className="vb-heritage-reading" aria-live="polite">{material.description[locale]}</p>
      </div>
    </section>
  );
}
