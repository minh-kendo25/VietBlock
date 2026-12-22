import React from "react";

export interface DeviceSwitchesProps {
  locale?: "vi" | "en";
}
export function DeviceSwitches({ locale = "vi" }: DeviceSwitchesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đèn LED", "Cảm biến", "Bộ đếm"]
      : ["LED", "Sensor", "Counter"];
  const [on, set] = React.useState([true, false, true]);
  return (
    <section
      className="vb-root vb-card vb-device-switches vx-box vx-layout-toggles"
      lang={locale}
    >
      <header>
        <small>Mạch Số　/　02</small>
        <h2>{t("Công tắc thiết bị", "Device switches")}</h2>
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
