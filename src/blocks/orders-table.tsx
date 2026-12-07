"use client";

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
const defaultLabels = {
  eyebrow: "MỘC STUDIO · DỮ LIỆU MẪU",
  title: "Danh sách đơn hàng",
  searchLabel: "Tìm đơn hàng",
  searchPlaceholder: "Tìm mã đơn, tên khách, số điện thoại…",
  filterLabel: "Lọc trạng thái",
  allStatuses: "Tất cả trạng thái",
  sortLabel: "Sắp xếp",
  sortRecent: "Thứ tự ban đầu",
  sortAmount: "Giá trị cao nhất",
  orderId: "Mã đơn",
  customer: "Khách hàng",
  status: "Trạng thái",
  total: "Tổng tiền",
  payment: "Thanh toán",
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
  emptyTitle: "Không tìm thấy đơn hàng",
  emptyDescription: "Thử tên khác hoặc đổi bộ lọc.",
  orderCount: "đơn hàng",
  previousPage: "Trước",
  nextPage: "Sau",
  detailsLabel: "Chi tiết đơn hàng",
  orderPrefix: "Đơn",
  closeDetails: "Đóng chi tiết",
  orderStatus: "Trạng thái đơn",
  paymentNotice: "Trạng thái thanh toán là dữ liệu mẫu; block không xác minh giao dịch.",
};

export type OrdersTableLabels = Partial<Omit<typeof defaultLabels, "eyebrow" | "paymentNotice">> & {
  /** Pass null to hide the eyebrow above the heading. */
  eyebrow?: string | null;
  /** Pass null to hide the sample payment notice in order details. */
  paymentNotice?: string | null;
  statuses?: Partial<Record<OrderStatus, string>>;
};

const statusKeys = Object.keys(statuses) as OrderStatus[];

export interface OrdersTableProps {
  orders?: Order[];
  defaultOrders?: Order[];
  onStatusChange?: (id: string, status: OrderStatus) => void;
  onOrderClick?: (order: Order) => void;
  pageSize?: number;
  labels?: OrdersTableLabels;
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
  labels,
}: OrdersTableProps) {
  const label = (key: keyof typeof defaultLabels) => labels?.[key] ?? defaultLabels[key];
  const statusLabel = (status: OrderStatus) => labels?.statuses?.[status] ?? statuses[status];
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
    <section className="vb-root vb-card vb-orders-table">
      <div className="vb-card-head">
        <div>
          {labels?.eyebrow !== null && (
            <span className="vb-eyebrow">{label("eyebrow")}</span>
          )}
          <h2>
            {label("title")} <span className="vb-count">{data.length}</span>
          </h2>
        </div>
        <Icon name="box" />
      </div>
      <div className="vb-controls">
        <label className="vb-search">
          <Icon name="search" />
          <input
            aria-label={label("searchLabel")}
            placeholder={label("searchPlaceholder")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <select
          aria-label={label("filterLabel")}
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">{label("allStatuses")}</option>
          {statusKeys.map((status) => (
            <option key={status} value={status}>
              {statusLabel(status)}
            </option>
          ))}
        </select>
        <select
          aria-label={label("sortLabel")}
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="recent">{label("sortRecent")}</option>
          <option value="amount">{label("sortAmount")}</option>
        </select>
      </div>
      <div className="vb-table-scroll" role="region" aria-label={label("title")} tabIndex={0}>
        <table className="vb-table">
          <thead>
            <tr>
              <th>{label("orderId")}</th>
              <th>{label("customer")}</th>
              <th>{label("status")}</th>
              <th className="vb-right">{label("total")}</th>
              <th>{label("payment")}</th>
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
                  <StatusBadge status={o.status} label={statusLabel(o.status)} />
                </td>
                <td className="vb-right vb-strong">{currency(o.amount)}</td>
                <td>
                  <span className={o.paid ? "vb-paid" : "vb-muted"}>
                    {label(o.paid ? "paid" : "unpaid")}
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
          <h3>{label("emptyTitle")}</h3>
          <p>{label("emptyDescription")}</p>
        </div>
      )}
      <div className="vb-card-foot">
        <span>
          {filtered.length
            ? `${(current - 1) * safeSize + 1}–${Math.min(current * safeSize, filtered.length)}`
            : "0"}{" "}
          / {filtered.length} {label("orderCount")}
        </span>
        <div className="vb-page-controls">
          <button
            type="button"
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
          >
            {label("previousPage")}
          </button>
          <span>
            {current}/{max}
          </span>
          <button
            type="button"
            disabled={current === max}
            onClick={() => setPage(current + 1)}
          >
            {label("nextPage")}
          </button>
        </div>
      </div>
      <dialog
        className="vb-dialog"
        ref={dialog}
        aria-label={label("detailsLabel")}
        onClose={() => setActiveId(null)}
      >
        {active && (
          <>
            <div className="vb-card-head">
              <h2>{label("orderPrefix")} #{active.id}</h2>
              <button
                type="button"
                className="vb-icon-button"
                aria-label={label("closeDetails")}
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
                {label("orderStatus")}
                <select
                  value={active.status}
                  disabled={!!orders && !onStatusChange}
                  onChange={(e) => update(e.target.value as OrderStatus)}
                >
                  {statusKeys.map((status) => (
                    <option key={status} value={status}>
                      {statusLabel(status)}
                    </option>
                  ))}
                </select>
              </label>
              {labels?.paymentNotice !== null && (
                <p className="vb-muted">{label("paymentNotice")}</p>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
