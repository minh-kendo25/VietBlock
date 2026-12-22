import React from "react";

export interface DeskOptionsProps {
  locale?: "vi" | "en";
}
export function DeskOptions({ locale = "vi" }: DeskOptionsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Nâng điện", "Máng dây", "Kệ màn hình"]
      : ["Power lift", "Cable tray", "Riser"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-desk-options vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Xưởng Bàn　/　03</small>
        <h2>{t("Tiện ích bàn", "Desk options")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          key={n}
          className="vx-row vx-switch"
          role="switch"
          aria-checked={on[i]}
          onClick={() => set(on.map((x, k) => (k === i ? !x : x)))}
        >
          <span>{n}</span>
          <i />
        </button>
      ))}
      <output>
        {t("Đang bật", "Enabled")}
        <b>
          {on.filter(Boolean).length}/{on.length}
        </b>
      </output>
    </section>
  );
}
