import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  OrdersTable,
  type Order,
  type OrdersTableProps,
} from "./vietblock/orders-table/orders-table";
import "./vietblock/orders-table/styles.css";
import "./app.css";

const seed: Order[] = [
  { id: "MOC1048", customer: "Nguyễn Minh Anh", phone: "0900 100 200", amount: 468000, status: "pending", paid: false, date: "07/12/2026" },
  { id: "MOC1047", customer: "Trần Hoàng Nam", phone: "0900 101 201", amount: 378000, status: "shipping", paid: true, date: "07/12/2026" },
  { id: "MOC1046", customer: "Lê Thảo Nguyên", phone: "0900 102 202", amount: 1017000, status: "completed", paid: true, date: "07/12/2026" },
  { id: "MOC1045", customer: "Phạm Gia Huy", phone: "0900 103 203", amount: 159000, status: "processing", paid: true, date: "06/12/2026" },
  { id: "MOC1044", customer: "Võ Ngọc Linh", phone: "0900 104 204", amount: 948000, status: "completed", paid: true, date: "06/12/2026" },
  { id: "MOC1043", customer: "Đặng Tuấn Kiệt", phone: "0900 105 205", amount: 846000, status: "pending", paid: false, date: "05/12/2026" },
  { id: "MOC1042", customer: "Bùi Phương Thảo", phone: "0900 106 206", amount: 279000, status: "shipping", paid: true, date: "05/12/2026" },
  { id: "MOC1041", customer: "Đỗ Khánh Vy", phone: "0900 107 207", amount: 408000, status: "cancelled", paid: false, date: "04/12/2026" },
];

const storeKey = "vietblock-orders-table-demo:status";
const orderStatuses = new Set<unknown>(["pending", "processing", "shipping", "completed", "cancelled"]);
const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const labels = {
  eyebrow: null,
  title: "Sổ đơn của tiệm",
  searchLabel: "Tìm trong sổ đơn",
  searchPlaceholder: "Tìm tên, mã đơn hoặc số điện thoại…",
  filterLabel: "Lọc theo trạng thái đơn",
  detailsLabel: "Chi tiết đơn Tiệm Mộc",
  statuses: { pending: "Chờ duyệt", shipping: "Đang trên đường" },
  paymentNotice: "Tiệm Mộc lưu trạng thái mẫu trong trình duyệt này.",
} satisfies NonNullable<OrdersTableProps["labels"]>;

const integrationExample = [
  "import { OrdersTable } from \"./vietblock/orders-table/orders-table\";",
  "import \"./vietblock/orders-table/styles.css\";",
  "",
  "<OrdersTable orders={orders} onStatusChange={updateOrder}",
  "  labels={{ title: \"Sổ đơn của tiệm\" }} />",
].join("\n");

function loadOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null");
    if (saved && typeof saved === "object") {
      return seed.map((order) => {
        const status = saved[order.id];
        return orderStatuses.has(status) ? { ...order, status: status as Order["status"] } : order;
      });
    }
  } catch {
    // The sample remains usable when browser storage is disabled.
  }
  return seed;
}

function App() {
  const [orders, setOrders] = useState(loadOrders);
  const [feedback, setFeedback] = useState("");
  const pending = orders.filter((order) => order.status === "pending").length;
  const shipping = orders.filter((order) => order.status === "shipping").length;
  const collected = orders.reduce((total, order) => total + (order.paid ? order.amount : 0), 0);
  const changed = orders.some((order, index) => order.status !== seed[index].status);

  useEffect(() => {
    try {
      if (changed) {
        localStorage.setItem(storeKey, JSON.stringify(Object.fromEntries(orders.map(({ id, status }) => [id, status]))));
      } else {
        localStorage.removeItem(storeKey);
      }
    } catch {
      // State can always be updated in the current tab.
    }
  }, [changed, orders]);

  function updateOrder(id: string, status: Order["status"]) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
    setFeedback("Đã cập nhật đơn " + id + ".");
  }

  function resetOrders() {
    setOrders(seed);
    setFeedback("Đã đặt lại đơn hàng mẫu.");
  }

  return (
    <>
      <header className="shop-header">
        <div className="shop-header-inner">
          <div className="shop-brand">
            <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
              <rect width="36" height="36" rx="11" fill="currentColor" />
              <path d="M10 24V12l8 7 8-7v12M10 24l8-5 8 5" fill="none" stroke="#e5ebd4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Tiệm Mộc</span>
          </div>
          <a className="shop-back" href={location.protocol === "file:" ? "https://vietblock.vercel.app/?lang=vi#blocks" : "../../?lang=vi#blocks"}>
            Về VietBlock <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <main className="shop-main">
        <section className="shop-intro" aria-labelledby="shop-title">
          <div className="shop-intro-copy">
            <p className="shop-context"><span aria-hidden="true" /> Dữ liệu minh họa</p>
            <h1 id="shop-title">Đơn hàng cửa tiệm</h1>
            <p className="shop-description">Tìm đơn, theo dõi giao hàng và cập nhật trạng thái của Tiệm Mộc.</p>
          </div>
          <dl className="shop-metrics">
            <div><dt>Chờ duyệt</dt><dd>{pending}</dd></div>
            <div><dt>Đang giao</dt><dd>{shipping}</dd></div>
            <div><dt>Tiền đã thu</dt><dd className="shop-metrics-currency">{currency.format(collected)}</dd></div>
          </dl>
        </section>

        <div className="shop-table">
          <OrdersTable
            orders={orders}
            onStatusChange={updateOrder}
            labels={labels}
            pageSize={5}
          />
        </div>

        <div className="shop-actions">
          <details className="shop-integration">
            <summary>Xem cách tích hợp</summary>
            <pre><code>{integrationExample}</code></pre>
          </details>
          {changed && <button className="shop-reset" type="button" onClick={resetOrders}>Đặt lại dữ liệu mẫu</button>}
        </div>
        <p className="shop-feedback" role="status">{feedback}</p>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
