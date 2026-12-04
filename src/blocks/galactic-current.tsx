import React, { useState } from "react";
import { CosmicCanvas } from "./star-atlas";

export interface GalacticCurrentProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function GalacticCurrent({
  locale = "vi",
  preview = false,
}: GalacticCurrentProps) {
  const en = locale === "en";
  const [shape, setShape] = useState(0);
  const [formation, setFormation] = useState<"auto" | "gather" | "release">(
    "auto",
  );
  const gathered = formation === "gather";
  const labels = en ? ["Spiral", "Halo"] : ["Xoắn ốc", "Vòng sáng"];

  return (
    <section
      className="vb-root vb-cosmos vb-cosmos-current"
      data-preview={preview}
      lang={locale}
      aria-label={
        en ? "Interactive galactic current" : "Dòng ngân hà tương tác"
      }
    >
      <CosmicCanvas
        mode="galaxy"
        variant={shape}
        formation={formation}
        preview={preview}
      />
      <div className="vb-cosmos-content">
        <h2>{en ? "Galactic current" : "Dòng ngân hà"}</h2>
        <p>
          {en
            ? "Send stardust into orbit or draw it toward the core."
            : "Đưa bụi sao vào quỹ đạo hoặc kéo chúng về lõi sáng."}
        </p>
        {!preview && (
          <div className="vb-cosmos-tools">
            <div
              className="vb-current-choices"
              role="group"
              aria-label={en ? "Orbit shape" : "Dáng quỹ đạo"}
            >
              {labels.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === shape}
                  onClick={() => setShape(index)}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              className="vb-cosmos-action"
              type="button"
              onClick={() => setFormation(gathered ? "release" : "gather")}
            >
              <span aria-hidden="true">✦</span>
              {gathered
                ? en
                  ? "Release dust"
                  : "Tản bụi sao"
                : en
                  ? "Gather dust"
                  : "Gom bụi sao"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
