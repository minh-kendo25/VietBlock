import React from "react";

export interface ResortInboxProps {
  locale?: "vi" | "en";
  onMessage?: (text: string) => void;
}
export function ResortInbox({
  locale = "vi",
  onMessage,
}: ResortInboxProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Nhận phòng", "Hành lý", "Yêu cầu riêng"]
      : ["Arrival", "Luggage", "Requests"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [note, set] = React.useState("");
  const [view, toggle] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-resort-inbox vx-box vx-layout-compose"
      lang={locale}
    >
      <header>
        <small>Trốn Phố　/　04</small>
        <h2>{t("Lời nhắn lễ tân", "Reception message")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              onMessage?.(note ? names[i] + " · " + note : "");
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {view ? (
        <blockquote>{note}</blockquote>
      ) : (
        <textarea
          maxLength={240}
          aria-label={label}
          placeholder={label + "…"}
          value={note}
          onChange={(e) => {
            set(e.target.value);
            onMessage?.(e.target.value ? label + " · " + e.target.value : "");
          }}
        />
      )}
      <div className="vx-row">
        <span>{note.length}/240</span>
        <button
          type="button"
          disabled={!note.trim()}
          onClick={() => toggle(!view)}
        >
          {view ? t("Sửa", "Edit") : t("Xem trước", "Preview")}
        </button>
      </div>
    </section>
  );
}
