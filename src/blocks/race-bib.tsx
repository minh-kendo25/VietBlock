import React, { useState } from "react";
export interface RaceBibProps {
  locale?: "vi" | "en";
}
export function RaceBib({ locale = "vi" }: RaceBibProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [name, rename] = useState("MINH"),
    [num, number] = useState("0525"),
    [back, flip] = useState(false);
  return (
    <section className="vb-root vb-print vb-race-bib" lang={locale}>
      <button
        className="vb-turn"
        type="button"
        aria-label={t("Lật số đeo", "Flip race bib")}
        aria-pressed={back}
        onClick={() => flip(!back)}
      >
        <span aria-hidden={back}>
          <b>ĐÀ NẴNG　/　CITY RUN</b>
          <strong>{num || "0000"}</strong>
          <em>{name || "RUNNER"}　↻</em>
        </span>
        <span aria-hidden={!back}>
          <b>{t("GIỜ XUẤT PHÁT", "START TIME")}</b>
          <strong>05:30</strong>
          <em>{t("Cầu Rồng", "Dragon Bridge")}　↻</em>
        </span>
      </button>
      <div className="vb-bib-inputs">
        <label>
          {t("Tên", "Name")}
          <input
            value={name}
            maxLength={16}
            onChange={(e) => {
              rename(e.target.value);
              flip(false);
            }}
          />
        </label>
        <label>
          {t("Số đeo", "Number")}
          <input
            inputMode="numeric"
            value={num}
            maxLength={4}
            onChange={(e) => {
              number(e.target.value.replace(/\D/g, ""));
              flip(false);
            }}
          />
        </label>
      </div>
    </section>
  );
}
