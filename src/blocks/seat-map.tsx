import React, { useState } from "react";
export interface SeatMapProps {
  cinema?: boolean;
  locale?: "vi" | "en";
  onPick?: (list: string[]) => void;
}
export function SeatMap({
  cinema = false,
  locale = "vi",
  onPick,
}: SeatMapProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [picked, set] = useState<string[]>(["B4", "B5"]);
  return (
    <section className="vb-root vb-print vb-seat-map" lang={locale}>
      <small>
        {cinema
          ? t("SUẤT KHUYA  /  VÉ MẪU", "LATE SCREENING  /  DEMO TICKETS")
          : t("ĐÊM HỘI  /  VÉ MẪU", "NIGHT SHOW  /  DEMO TICKETS")}
      </small>
      <h2>
        {t("Chọn ghế", "Pick seats")}{" "}
        <span>{(picked.length * 120000).toLocaleString("vi-VN")} ₫</span>
      </h2>
      <div className="vb-stage-light">
        {cinema ? t("MÀN CHIẾU", "SCREEN") : t("SÂN KHẤU", "STAGE")}
      </div>
      <div className="vb-seat-grid">
        {Array.from({ length: 32 }, (_, i) => {
          const id = "ABCD"[Math.floor(i / 8)] + ((i % 8) + 1),
            active = picked.includes(id);
          return (
            <button
              type="button"
              key={id}
              disabled={[2, 3, 7, 17, 22, 26].includes(i)}
              aria-pressed={active}
              onClick={() => {
                const next = active
                  ? picked.filter((n) => n !== id)
                  : [...picked, id];
                set(next);
                onPick?.(next);
              }}
            >
              {id}
            </button>
          );
        })}
      </div>
      <output aria-live="polite">
        {t("Đã chọn", "Selected")} ({picked.length})　{picked.join(" · ")}
      </output>
    </section>
  );
}
