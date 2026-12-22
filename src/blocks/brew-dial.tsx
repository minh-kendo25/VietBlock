import React, { useState } from "react";
export interface BrewDialProps {
  locale?: "vi" | "en";
}
export function BrewDial({ locale = "vi" }: BrewDialProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [grams, weigh] = useState(18),
    [ratio, setRatio] = useState(5);
  return (
    <section className="vb-root vb-print vb-brew-dial" lang={locale}>
      <div className="vb-cup-stage">
        <div className="vb-cup">
          <div
            style={{ transform: "rotate(" + (grams * 7 + ratio * 9) + "deg)" }}
          >
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                style={{ transform: "rotate(" + i * 36 + "deg)" }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="vb-print-tools">
        <small>
          {t("QUẦY PHA", "BREW BAR")}　/　1 ∶ {ratio}
        </small>
        <h2 aria-live="polite">{ratio * grams} ml</h2>
        <div className="vb-pick">
          {[5, 15, 17].map((r, i) => (
            <button
              type="button"
              key={r}
              aria-pressed={r === ratio}
              onClick={() => setRatio(r)}
            >
              {["Phin", "V60", "Press"][i]}
            </button>
          ))}
        </div>
        <label>
          {t("Lượng cà phê", "Dose")} · {grams} g
          <input
            type="range"
            min="10"
            max="50"
            value={grams}
            onChange={(e) => weigh(+e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
