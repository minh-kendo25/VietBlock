import React from "react";

export interface MarketReceiptProps {
  items?: { name: string; price: number; qty: number }[];
  pickup?: string;
  locale?: "vi" | "en";
}
export function MarketReceipt({
  locale = "vi",
  items,
  pickup,
}: MarketReceiptProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = items
    ? items.map((row) => row.name + " × " + row.qty)
    : locale === "vi"
      ? ["Hành", "Ngô", "Xoài"]
      : ["Onions", "Corn", "Mango"];
  const values = items
    ? items.map((row) => (row.price * row.qty) / 1000)
    : [12, 21, 46];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [off, set] = React.useState(false);
  const sum = values.reduce((a, b) => a + b, 0);
  const [receipt, ack] = React.useState("");
  const snapshot = JSON.stringify([items, pickup, off]);
  React.useEffect(() => {
    ack("");
  }, [snapshot]);
  return (
    <section
      className="vb-root vb-card vb-market-receipt vx-box vx-layout-receipt"
      lang={locale}
    >
      <header>
        <small>Chợ Sáng　/　04</small>
        <h2>{t("Hóa đơn đi chợ", "Grocery receipt")}</h2>
      </header>
      {pickup && (
        <b>
          {t("Lấy hàng lúc ", "Pickup at ")}
          {pickup}
        </b>
      )}
      {!names.length && <p>{t("Chưa chọn món nào", "Your bag is empty")}</p>}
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
      {items && (
        <button
          type="button"
          disabled={!sum || snapshot === receipt}
          onClick={() => ack(snapshot)}
        >
          {snapshot === receipt
            ? t("Đã tạo đơn mẫu", "Demo order ready")
            : t("Xác nhận đơn mẫu", "Confirm demo order")}
        </button>
      )}
    </section>
  );
}
