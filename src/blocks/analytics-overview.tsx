import React, { useState } from "react";
import { currency } from "./shared";
export interface AnalyticsOverviewProps {
  series?: number[];
  title?: string;
}
export function AnalyticsOverview({
  series = [32, 46, 37, 62, 50, 72, 58, 81, 66, 87, 72, 95],
  title = "Một góc nhìn rõ ràng hơn.",
}: AnalyticsOverviewProps) {
  const [period, setPeriod] = useState("week");
  const values = series.map((v, i) =>
    Math.max(
      0,
      Math.min(100, period === "week" ? v : Math.round(v * 0.7 + (i % 3) * 8)),
    ),
  );
  return (
    <section className="vb-root vb-card vb-analytics">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">TỔNG QUAN · SỐ LIỆU MẪU</span>
          <h2>{title}</h2>
        </div>
        <select
          aria-label="Khoảng thời gian"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="week">Tuần này</option>
          <option value="month">Tháng này</option>
        </select>
      </div>
      <div className="vb-metric-grid">
        <div>
          <small>Giá trị đơn mẫu</small>
          <strong>{currency(period === "week" ? 28450000 : 119600000)}</strong>
          <span>Không phải dữ liệu kinh doanh thật</span>
        </div>
        <div>
          <small>Đơn hàng mẫu</small>
          <strong>{period === "week" ? "128" : "542"}</strong>
          <span>Minh họa cho biểu đồ</span>
        </div>
        <div>
          <small>Khách hàng mẫu</small>
          <strong>{period === "week" ? "86" : "314"}</strong>
          <span>Dữ liệu mô phỏng</span>
        </div>
      </div>
      <div
        key={period}
        className="vb-chart"
        role="img"
        aria-label={`Biểu đồ dữ liệu mẫu ${period === "week" ? "tuần" : "tháng"}`}
      >
        <div className="vb-chart-lines" />
        {values.map((v, i) => (
          <div key={i} style={{ height: `${v}%` }} title={`Mốc ${i + 1}: ${v}`}>
            <span />
          </div>
        ))}
      </div>
      <div className="vb-chart-axis">
        <span>Đầu kỳ</span>
        <span>Giữa kỳ</span>
        <span>Cuối kỳ</span>
      </div>
    </section>
  );
}
