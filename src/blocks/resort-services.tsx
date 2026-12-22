import React from "react";

export interface ResortServicesProps {
  locale?: "vi" | "en";
  onServices?: (flags: boolean[]) => void;
}
export function ResortServices({
  locale = "vi",
  onServices,
}: ResortServicesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Ăn sáng", "Đón khách", "Xe đạp"]
      : ["Breakfast", "Transfer", "Bike"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-resort-services vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Trốn Phố　/　02</small>
        <h2>{t("Dịch vụ lưu trú", "Stay extras")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          key={n}
          className="vx-row vx-switch"
          role="switch"
          aria-checked={on[i]}
          onClick={() => {
            const next = on.map((x, k) => (k === i ? !x : x));
            set(next);
            onServices?.(next);
          }}
        >
          <span>
            {n}
            <small>{["85.000 ₫", "180.000 ₫", "40.000 ₫"][i]}</small>
          </span>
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
