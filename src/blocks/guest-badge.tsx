import React from "react";

export interface GuestBadgeProps {
  locale?: "vi" | "en";
}
export function GuestBadge({ locale = "vi" }: GuestBadgeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Khách mời", "Báo chí", "Đối tác"]
      : ["Guest", "Press", "Partner"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [text, set] = React.useState("");
  return (
    <section
      className="vb-root vb-card vb-guest-badge vx-box vx-layout-stamp"
      lang={locale}
    >
      <header>
        <small>Bật Sóng　/　03</small>
        <h2>{t("Thẻ khách mời", "Guest badge")}</h2>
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
