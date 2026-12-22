import React from "react";

export interface SessionLogProps {
  locale?: "vi" | "en";
}
export function SessionLog({ locale = "vi" }: SessionLogProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Desktop", "Mobile", "Tablet"]
      : ["Desktop", "Mobile", "Tablet"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [errors, set] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-session-log vx-box vx-layout-logs"
      lang={locale}
    >
      <header>
        <small>Dòng Khách　/　04</small>
        <h2>{t("Nhật ký phiên", "Session log")}</h2>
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
      <div className="vx-log">
        {[200, 204, 408, 200, 503].map((code, i) =>
          errors && code < 400 ? null : (
            <p key={i} data-error={code >= 400}>
              11:0{i + index}　{label}　{code}
            </p>
          ),
        )}
      </div>
      <label className="vx-row">
        <input
          type="checkbox"
          checked={errors}
          onChange={(e) => set(e.target.checked)}
        />
        {t("Chỉ xem lỗi", "Errors only")}
      </label>
    </section>
  );
}
