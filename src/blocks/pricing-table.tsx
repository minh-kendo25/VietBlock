import React, { useState } from "react";
import { currency, Icon, Notice } from "./shared";
export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  featured?: boolean;
}
export interface PricingTableProps {
  plans?: PricingPlan[];
  onSelect?: (plan: PricingPlan, billing: "monthly" | "yearly") => void;
}
const defaults: PricingPlan[] = [
  {
    id: "starter",
    name: "Khởi đầu",
    description: "Cho ý tưởng đầu tiên của bạn.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Một không gian làm việc",
      "Các tính năng cơ bản",
      "Hỗ trợ qua tài liệu",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    description: "Cho những dự án đang lớn lên.",
    monthlyPrice: 149000,
    yearlyPrice: 1490000,
    featured: true,
    features: [
      "Không giới hạn dự án",
      "Cộng tác cùng đội nhóm",
      "Xuất dữ liệu linh hoạt",
      "Hỗ trợ ưu tiên",
    ],
  },
  {
    id: "team",
    name: "Đội nhóm",
    description: "Cùng nhau làm được nhiều hơn.",
    monthlyPrice: 349000,
    yearlyPrice: 3490000,
    features: [
      "Mọi tính năng của Studio",
      "Phân quyền thành viên",
      "Nhật ký hoạt động",
      "Hỗ trợ thiết lập",
    ],
  },
];
export function PricingTable({
  plans = defaults,
  onSelect,
}: PricingTableProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [message, setMessage] = useState("");
  return (
    <section className="vb-root vb-pricing">
      <div className="vb-pricing-heading">
        <span className="vb-eyebrow">GIÁ MẪU · TÙY CHỈNH THEO SẢN PHẨM</span>
        <h2>Một gói phù hợp với bạn.</h2>
        <p>Bắt đầu đơn giản. Mở rộng khi bạn sẵn sàng.</p>
        <div className="vb-segment" role="group" aria-label="Chu kỳ thanh toán">
          <button
            type="button"
            aria-pressed={billing === "monthly"}
            onClick={() => setBilling("monthly")}
          >
            Hàng tháng
          </button>
          <button
            type="button"
            aria-pressed={billing === "yearly"}
            onClick={() => setBilling("yearly")}
          >
            Hàng năm
          </button>
        </div>
      </div>
      <div className="vb-plans">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`vb-card vb-plan ${plan.featured ? "featured" : ""}`}
          >
            <div className="vb-plan-top">
              <h3>{plan.name}</h3>
              {plan.featured && (
                <span className="vb-badge vb-badge-completed">Đề xuất</span>
              )}
            </div>
            <p className="vb-muted">{plan.description}</p>
            <div className="vb-plan-price">
              {currency(
                billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice,
              )}
              <small>/{billing === "monthly" ? "tháng" : "năm"}</small>
            </div>
            <button
              type="button"
              className={`vb-button vb-wide ${plan.featured ? "vb-primary" : ""}`}
              onClick={() => {
                onSelect?.(plan, billing);
                setMessage(
                  onSelect
                    ? `Đã chọn gói ${plan.name}.`
                    : `Bạn đang thử gói ${plan.name}. Chưa đăng ký hoặc thu phí thật.`,
                );
              }}
            >
              Chọn {plan.name}
            </button>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={15} />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {message && <Notice>{message}</Notice>}
    </section>
  );
}
