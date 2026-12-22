import React from "react";

export interface PickupClockProps {
  onPickup?: (time: string) => void;
  locale?: "vi" | "en";
}
export function PickupClock({
  locale = "vi",
  onPickup,
}: PickupClockProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["06:00", "06:30", "07:00", "07:30", "08:00", "08:30"]
      : ["06:00", "06:30", "07:00", "07:30", "08:00", "08:30"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-pickup-clock vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>Chợ Sáng　/　03</small>
        <h2>{t("Giờ lấy hàng", "Pickup hours")}</h2>
      </header>
      <div className="vx-grid">
        {names.map((n, i) => (
          <button
            type="button"
            disabled={i === 2}
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              onPickup?.(n);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <output>
        {t("Đã chọn", "Selected")} <b>{label}</b>
      </output>
    </section>
  );
}
