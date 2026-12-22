import React from "react";

export interface PrizeWalletProps {
  locale?: "vi" | "en";
}
export function PrizeWallet({ locale = "vi" }: PrizeWalletProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Túi vải", "Bình giữ nhiệt", "Sổ tay"]
      : ["Tote", "Flask", "Notebook"];
  const [saved, set] = React.useState([1]);
  const [only, filter] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-prize-wallet vx-box vx-layout-save"
      lang={locale}
    >
      <header>
        <small>Bật Sóng　/　04</small>
        <h2>{t("Quà quan tâm", "Prize wishlist")}</h2>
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
