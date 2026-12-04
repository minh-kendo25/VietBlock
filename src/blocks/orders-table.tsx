import React, { useEffect, useState, useRef } from "react";
import {
  currency,
  normalize,
  statuses,
  StatusBadge,
  Icon,
  type OrderStatus,
} from "./shared";
export interface Order {
  id: string;
  customer: string;
  phone: string;
  amount: number;
  status: OrderStatus;
  paid: boolean;
  date: string;
}
export interface OrdersTableProps {
  orders?: Order[];
  defaultOrders?: Order[];
  onStatusChange?: (id: string, status: OrderStatus) => void;
  onOrderClick?: (order: Order) => void;
  pageSize?: number;
}
export const sampleOrders: Order[] = [
  {
    id: "MC10248",
    customer: "Nguyễn Minh Anh",
    phone: "0900 100 200",
    amount: 468000,
    status: "pending",
    paid: false,
    date: "04/12/2026",
  },
  {
    id: "MC10247",
    customer: "Trần Hoàng Nam",
    phone: "0900 101 201",
    amount: 378000,
    status: "shipping",
    paid: false,
    date: "04/12/2026",
  },
  {
    id: "MC10246",
    customer: "Lê Thảo Nguyên",
    phone: "0900 102 202",
    amount: 1017000,
    status: "completed",
    paid: true,
    date: "04/12/2026",
  },
  {
    id: "MC10245",
    customer: "Phạm Gia Huy",
    phone: "0900 103 203",
    amount: 159000,
    status: "processing",
    paid: true,
    date: "03/12/2026",
  },
  {
    id: "MC10244",
    customer: "Võ Ngọc Linh",
    phone: "0900 104 204",
    amount: 948000,
    status: "completed",
    paid: true,
    date: "03/12/2026",
  },
  {
    id: "MC10243",
    customer: "Đặng Tuấn Kiệt",
    phone: "0900 105 205",
    amount: 846000,
    status: "pending",
    paid: false,
    date: "03/12/2026",
  },
  {
    id: "MC10242",
    customer: "Bùi Phương Thảo",
    phone: "0900 106 206",
    amount: 279000,
    status: "shipping",
    paid: true,
    date: "02/12/2026",
  },
  {
    id: "MC10241",
    customer: "Đỗ Khánh Vy",
    phone: "0900 107 207",
    amount: 408000,
    status: "cancelled",
    paid: false,
    date: "02/12/2026",
  },
];
export function OrdersTable({
  orders,
  defaultOrders = sampleOrders,
  onStatusChange,
  onOrderClick,
  pageSize = 5,
}: OrdersTableProps) {
  const [local, setLocal] = useState(defaultOrders);
  const data = orders ?? local;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("recent");
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = data.find((order) => order.id === activeId);
  const hasActiveOrder = active !== undefined;
  const search = normalize(query.trim()).replace(/^#/, "");
  const phoneSearch = /^[\d().+\s-]+$/.test(search)
    ? search.replace(/\D/g, "")
    : "";
  const filtered = data
    .filter(
      (o) =>
        (filter === "all" || o.status === filter) &&
        (normalize(`${o.id} ${o.customer} ${o.phone}`).includes(search) ||
          (phoneSearch && o.phone.replace(/\D/g, "").includes(phoneSearch))),
    )
    .sort((a, b) => (sort === "amount" ? b.amount - a.amount : 0));
  const safeSize = Number.isFinite(pageSize)
    ? Math.max(1, Math.floor(pageSize) || 5)
    : 5;
  const max = Math.max(1, Math.ceil(filtered.length / safeSize));
  const current = Math.min(page, max);
  const rows = filtered.slice((current - 1) * safeSize, current * safeSize);

  useEffect(() => {
    setPage((previous) => Math.min(previous, max));
  }, [max]);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    if (hasActiveOrder && !modal.open) modal.showModal();
    if (!hasActiveOrder && modal.open) modal.close();
  }, [activeId, hasActiveOrder]);

  function open(order: Order) {
    onOrderClick?.(order);
    setActiveId(order.id);
  }
  function update(status: OrderStatus) {
    if (!active) return;
    onStatusChange?.(active.id, status);
    if (!orders) {
      setLocal((items) =>
        items.map((o) => (o.id === active.id ? { ...o, status } : o)),
      );
    }
  }
  return (
    <section className="vb-root vb-card">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">MỘC STUDIO · DỮ LIỆU MẪU</span>
          <h2>
            Danh sách đơn hàng <span className="vb-count">{data.length}</span>
          </h2>
        </div>
        <Icon name="box" />
      </div>
      <div className="vb-controls">
        <label className="vb-search">
          <Icon name="search" />
          <input
            aria-label="Tìm đơn hàng"
            placeholder="Tìm mã đơn, tên khách, số điện thoại…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <select
          aria-label="Lọc trạng thái"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">Tất cả trạng thái</option>
          {Object.entries(statuses).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Sắp xếp"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="recent">Thứ tự ban đầu</option>
          <option value="amount">Giá trị cao nhất</option>
        </select>
      </div>
      <div className="vb-table-scroll">
        <table className="vb-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Trạng thái</th>
              <th className="vb-right">Tổng tiền</th>
              <th>Thanh toán</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td>
                  <button
                    type="button"
                    className="vb-link"
                    onClick={() => open(o)}
                  >
                    #{o.id}
                  </button>
                  <small>{o.date}</small>
                </td>
                <td>
                  <div className="vb-person">
                    <span className="vb-avatar">
                      {o.customer
                        .split(" ")
                        .slice(-2)
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <div>
                      {o.customer}
                      <small>{o.phone}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <StatusBadge status={o.status} />
                </td>
                <td className="vb-right vb-strong">{currency(o.amount)}</td>
                <td>
                  <span className={o.paid ? "vb-paid" : "vb-muted"}>
                    {o.paid ? "Đã thanh toán" : "Chưa thanh toán"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <div className="vb-empty">
          <Icon name="search" size={28} />
          <h3>Không tìm thấy đơn hàng</h3>
          <p>Thử tên khác hoặc đổi bộ lọc.</p>
        </div>
      )}
      <div className="vb-card-foot">
        <span>
          {filtered.length
            ? `${(current - 1) * safeSize + 1}–${Math.min(current * safeSize, filtered.length)}`
            : "0"}{" "}
          / {filtered.length} đơn hàng
        </span>
        <div className="vb-page-controls">
          <button
            type="button"
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
          >
            Trước
          </button>
          <span>
            {current}/{max}
          </span>
          <button
            type="button"
            disabled={current === max}
            onClick={() => setPage(current + 1)}
          >
            Sau
          </button>
        </div>
      </div>
      <dialog
        className="vb-dialog"
        ref={dialog}
        aria-label="Chi tiết đơn hàng"
        onClose={() => setActiveId(null)}
      >
        {active && (
          <>
            <div className="vb-card-head">
              <h2>Đơn #{active.id}</h2>
              <button
                type="button"
                className="vb-icon-button"
                aria-label="Đóng chi tiết"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="vb-dialog-body">
              <h3>{active.customer}</h3>
              <p>
                {active.phone} · {active.date}
              </p>
              <p className="vb-price">{currency(active.amount)}</p>
              <label className="vb-field">
                Trạng thái đơn
                <select
                  value={active.status}
                  disabled={!!orders && !onStatusChange}
                  onChange={(e) => update(e.target.value as OrderStatus)}
                >
                  {Object.entries(statuses).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <p className="vb-muted">
                Trạng thái thanh toán là dữ liệu mẫu; block không xác minh giao
                dịch.
              </p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
