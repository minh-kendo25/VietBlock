import React from "react";

export interface KitchenTicketProps {
  locale?: "vi" | "en";
}
export function KitchenTicket({ locale = "vi" }: KitchenTicketProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Mì", "Rau", "Trà"] : ["Noodles", "Greens", "Tea"];
  const values = [45, 20, 15];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [off, set] = React.useState(false);
  const sum = values.reduce((a, b) => a + b);
  return (
    <section
      className="vb-root vb-card vb-kitchen-ticket vx-box vx-layout-receipt"
      lang={locale}
    >
      <header>
        <small>Bếp Phố　/　03</small>
        <h2>{t("Phiếu tính tiền", "Restaurant bill")}</h2>
      </header>
      {names.map((n, i) => (
        <div key={n} className="vx-row">
          <span>{n}</span>
          {cash(values[i])}
        </div>
      ))}
      <label className="vx-row">
        <input
          type="checkbox"
          checked={off}
          onChange={(e) => set(e.target.checked)}
        />
        −10%
      </label>
      <output>
        {t("Tổng", "Total")}
        <b key={String(off)}>{cash(sum * (off ? 0.9 : 1))}</b>
      </output>
    </section>
  );
}
