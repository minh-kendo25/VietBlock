import React from "react";

export interface StargazingLogProps {
  locale?: "vi" | "en";
}
export function StargazingLog({ locale = "vi" }: StargazingLogProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Mặt Trăng", "Sao băng", "Tinh vân"]
      : ["Moon", "Meteor", "Nebula"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [note, set] = React.useState("");
  const [view, toggle] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-stargazing-log vx-box vx-layout-compose"
      lang={locale}
    >
      <header>
        <small>Lịch Trăng　/　03</small>
        <h2>{t("Sổ ngắm sao", "Stargazing log")}</h2>
      </header>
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
      {view ? (
        <blockquote>{note}</blockquote>
      ) : (
        <textarea
          maxLength={240}
          aria-label={label}
          placeholder={label + "…"}
          value={note}
          onChange={(e) => set(e.target.value)}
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
