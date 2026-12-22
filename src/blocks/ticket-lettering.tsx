import React from "react";

export interface TicketLetteringProps {
  locale?: "vi" | "en";
}
export function TicketLettering({ locale = "vi" }: TicketLetteringProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Phố lên đèn", "Gió mùa", "Đêm sao"]
      : ["City lights", "Monsoon", "Starry night"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [text, set] = React.useState("");
  return (
    <section
      className="vb-root vb-card vb-ticket-lettering vx-box vx-layout-stamp"
      lang={locale}
    >
      <header>
        <small>Rạp Trên Mây　/　03</small>
        <h2>{t("In tên lên vé", "Ticket lettering")}</h2>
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
