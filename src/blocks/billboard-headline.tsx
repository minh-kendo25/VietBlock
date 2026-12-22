import React from "react";

export interface BillboardHeadlineProps {
  locale?: "vi" | "en";
}
export function BillboardHeadline({
  locale = "vi",
}: BillboardHeadlineProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Rực rỡ", "Bừng sáng", "Khác biệt"]
      : ["Be bold", "Shine", "Stand out"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [text, set] = React.useState("");
  return (
    <section
      className="vb-root vb-card vb-billboard-headline vx-box vx-layout-stamp"
      lang={locale}
    >
      <header>
        <small>Áp Phích　/　01</small>
        <h2>{t("Biển chữ quảng cáo", "Billboard headline")}</h2>
      </header>
      <div className="vx-stamp" key={index}>
        <small>{label} / 026</small>
        <strong>{text || label}</strong>
        <i />
      </div>
      <input
        maxLength={24}
        placeholder={t("Nhập chữ…", "Type here…")}
        aria-label={t("Nội dung", "Text")}
        value={text}
        onChange={(e) => set(e.target.value)}
      />
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  );
}
