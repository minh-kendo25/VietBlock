import React, { useState } from "react";

const materials = [
  {
    id: "jelly",
    vi: "Thạch mơ",
    en: "Apricot jelly",
    hex: "#ff955f",
  },
  {
    id: "chrome",
    vi: "Chrome tím",
    en: "Violet chrome",
    hex: "#a6a3ff",
  },
  {
    id: "ceramic",
    vi: "Men ngọc",
    en: "Celadon glaze",
    hex: "#4acfae",
  },
] as const;

const shapes = [
  { id: "sphere", vi: "Tròn", en: "Sphere" },
  { id: "drop", vi: "Giọt", en: "Droplet" },
  { id: "lens", vi: "Dẹt", en: "Lens" },
] as const;

function followPointer(event: React.PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch") return;
  const scene = event.currentTarget;
  const bounds = scene.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  scene.style.setProperty("--bubble-yaw", `${x * 30}deg`);
  scene.style.setProperty("--bubble-pitch", `${y * -24}deg`);
  scene.style.setProperty("--bubble-light-x", `${32 + x * 24}%`);
  scene.style.setProperty("--bubble-light-y", `${21 + y * 20}%`);
}

function resetLight(event: React.PointerEvent<HTMLDivElement>) {
  const style = event.currentTarget.style;
  style.removeProperty("--bubble-yaw");
  style.removeProperty("--bubble-pitch");
  style.removeProperty("--bubble-light-x");
  style.removeProperty("--bubble-light-y");
}

export interface MaterialLabProps {
  locale?: "vi" | "en";
  onSelect?: (hex: string) => void;
}

export function MaterialLab({ locale = "vi", onSelect }: MaterialLabProps) {
  const en = locale === "en";
  const [material, setMaterial] = useState<(typeof materials)[number]>(
    materials[0],
  );
  const [shape, setShape] = useState<(typeof shapes)[number]["id"]>("sphere");
  return (
    <section
      className="vb-root vb-experiment vb-materials"
      lang={locale}
      data-material={material.id}
      data-shape={shape}
      style={{ "--material": material.hex } as React.CSSProperties}
    >
      <header className="vb-material-header">
        <h2>{en ? "Material lab" : "Xưởng vật liệu"}</h2>
        <output aria-live="polite">
          <span aria-hidden="true" />
          {material.hex}
        </output>
      </header>
      <div
        className="vb-material-scene"
        aria-hidden="true"
        onPointerMove={followPointer}
        onPointerLeave={resetLight}
      >
        <div className="vb-material-caustic" />
        <div className="vb-material-float">
          <div className="vb-material-orb-track">
            <div className="vb-material-orb">
              <div className="vb-material-film" />
            </div>
          </div>
        </div>
      </div>
      <div className="vb-material-controls">
        <div className="vb-material-control">
          <span className="vb-material-label">{en ? "Shape" : "Hình dáng"}</span>
          <div
            className="vb-material-options"
            role="group"
            aria-label={en ? "Shape" : "Hình dáng"}
          >
            {shapes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={shape === item.id}
                onClick={() => setShape(item.id)}
              >
                <span
                  className="vb-material-form-icon"
                  data-profile={item.id}
                  aria-hidden="true"
                />
                {item[locale]}
              </button>
            ))}
          </div>
        </div>
        <div className="vb-material-control">
          <span className="vb-material-label">{en ? "Finish" : "Vật liệu"}</span>
          <div
            className="vb-material-options"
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
                <span
                  className="vb-material-swatch"
                  style={{ background: item.hex }}
                  aria-hidden="true"
                />
                {item[locale]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
