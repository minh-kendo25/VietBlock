import React, { useState } from "react";
export interface LanternRiverProps {
  locale?: "vi" | "en";
}
export function LanternRiver({ locale = "vi" }: LanternRiverProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [draft, write] = useState(""),
    [lit, light] = useState({ text: "", count: 0 });
  return (
    <section lang={locale} className="vb-root vb-lantern-river vb-print">
      <div className="vb-dusk">
        {Array.from({ length: 46 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 173) % 100) + "%",
              top: ((i * 27.13 + i * i * 2.1) % 70) + "%",
              animationDelay: -i * 0.7 + "s",
            }}
          />
        ))}
        <b className="vb-night-moon" />
        {[6, 17, 28, 77, 89, 94].map((left, i) => (
          <span
            className="vb-far-lamp"
            key={i}
            style={{
              left: left + "%",
              top: 25 + ((i * 33) % 46) + "%",
              animationDelay: -i * 1.2 + "s",
            }}
          />
        ))}
        <div key={lit.count} className="vb-wish">
          {t("SÔNG HOÀI", "HOÀI RIVER")}　 /　
          {String(lit.count).padStart(2, "0")}
          <h2 aria-live="polite">
            {lit.text || t("Một điều ước", "Make a wish")}
          </h2>
        </div>
        <svg
          className="vb-old-town"
          aria-hidden="true"
          viewBox="0 0 780 80"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 20 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                i * 40 +
                " " +
                (30 + Math.sin(i * 29) * 10 + Math.cos(i * 8) * 8) +
                ")"
              }
            >
              <path
                fill={i % 2 ? "#331f36" : "#42243a"}
                d="M0 10L20 -4L40 10V80H0Z"
              />
              <path d="M-4 11L20 -5L44 11Z" fill="#221d34" />
              <path
                fill="#ffb262"
                opacity={i % 3 ? 0.64 : 0.29}
                d="M6 16h4v9H6zM12 16h4v9h-4zM24 16h10v9H24zM8 33h22v14H8z"
              />
            </g>
          ))}
        </svg>
        <div className="vb-water-lines">
          {Array.from({ length: 20 }, (_, i) => (
            <span
              key={i}
              style={{
                width: 18 + ((i * 17) % 62) + "%",
                animationDelay: -i * 0.31 + "s",
              }}
            />
          ))}
        </div>
        <div className="vb-bloom" key={"lamp" + lit.count}>
          <i />
          {[-78, 78, -57, 57, -34, 34, 0].map((a) => (
            <b key={a} style={{ transform: "rotate(" + a + "deg)" }} />
          ))}
        </div>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) return;
          light({ text: draft.trim(), count: lit.count + 1 });
          write("");
        }}
      >
        <input
          maxLength={36}
          value={draft}
          onChange={(e) => write(e.target.value)}
          aria-label={t("Điều ước", "Your wish")}
          placeholder={t("Viết điều ước…", "Write a wish…")}
        />
        <button disabled={!draft.trim()}>{t("Thả đèn", "Float")} ↗</button>
      </form>
    </section>
  );
}
