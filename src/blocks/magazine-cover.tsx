import React from "react";

export interface MagazineCoverProps {
  locale?: "vi" | "en";
}
export function MagazineCover({ locale = "vi" }: MagazineCoverProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Rạn san hô", "Gió biển", "Hải đăng"]
      : ["Coral", "Sea breeze", "Beacon"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-magazine-cover vx-box vx-layout-poster"
      lang={locale}
    >
      <header>
        <small>Tạp Chí Đảo　/　01</small>
        <h2>{t("Bìa chuyên đề", "Issue covers")}</h2>
      </header>
      <div
        className="vx-poster"
        key={index}
        style={{ "--turn": index * 63 + "deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 160 156" aria-hidden="true">
          <circle cx="78" cy="76" r="60" fill="#ffd888" />
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={
                "M0 " +
                (105 + i * 5) +
                "Q65 " +
                (6 + i * 10 + index * 21) +
                " 160 " +
                (99 + i * 5)
              }
              fill="none"
              stroke="#ed5538"
              strokeWidth="4"
            />
          ))}
        </svg>
        <b>{label}</b>
        <small>0{index + 1} / 03</small>
      </div>
      <div className="vx-row">
        <button
          type="button"
          aria-label={t("Trước", "Previous")}
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <span>{index + 1} / 3</span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </div>
    </section>
  );
}
