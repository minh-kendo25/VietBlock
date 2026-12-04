import React from "react";
import { Icon } from "./shared";
export interface FeatureGridProps {
  title?: string;
  features?: { title: string; description: string }[];
}
export function FeatureGrid({
  title = "Mọi thứ bạn cần, đúng chỗ.",
  features = [
    {
      title: "Một không gian chung",
      description: "Gom công việc, tài liệu và ý tưởng vào một nơi.",
    },
    {
      title: "Tùy chỉnh linh hoạt",
      description: "Bắt đầu từ mẫu có sẵn, rồi chỉnh theo cách của bạn.",
    },
    {
      title: "Rõ ràng từng bước",
      description: "Biết việc gì đang diễn ra và điều gì cần làm tiếp.",
    },
    {
      title: "Luôn sẵn sàng",
      description: "Thiết kế gọn gàng trên máy tính lẫn điện thoại.",
    },
  ],
}: FeatureGridProps) {
  return (
    <section className="vb-root vb-card vb-features">
      <span className="vb-eyebrow">ĐƯỢC THIẾT KẾ CÓ CHỦ ĐÍCH</span>
      <h2>{title}</h2>
      <div>
        {features.map((f, i) => (
          <article key={f.title}>
            <span className="vb-feature-icon">
              <Icon name={(["box", "plus", "check", "code"] as const)[i % 4]} />
            </span>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
