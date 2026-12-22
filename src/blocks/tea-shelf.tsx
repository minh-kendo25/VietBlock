import React from "react";

export interface TeaShelfProps {
  locale?: "vi" | "en";
}
export function TeaShelf({ locale = "vi" }: TeaShelfProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Shan Tuyết", "Lài", "Hoa cúc"]
      : ["Shan Tuyết", "Jasmine", "Chamomile"];
  const [saved, set] = React.useState([1]);
  const [only, filter] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-tea-shelf vx-box vx-layout-save"
      lang={locale}
    >
      <header>
        <small>Hiên Trà　/　03</small>
        <h2>{t("Trà yêu thích", "Favourite teas")}</h2>
      </header>
      <button type="button" aria-pressed={only} onClick={() => filter(!only)}>
        {t("Đã lưu", "Saved")} · {saved.length}
      </button>
      {names.map((n, i) =>
        !only || saved.includes(i) ? (
          <button
            className="vx-row"
            key={n}
            type="button"
            aria-pressed={saved.includes(i)}
            onClick={() =>
              set(
                saved.includes(i)
                  ? saved.filter((k) => k !== i)
                  : [...saved, i],
              )
            }
          >
            <span>{n}</span>
            {saved.includes(i) ? "♥" : "♡"}
          </button>
        ) : null,
      )}
      {only && !saved.length && <p>{t("Chưa lưu mục nào", "Nothing saved")}</p>}
    </section>
  );
}
