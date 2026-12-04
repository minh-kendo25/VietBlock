import React, { useState } from "react";
import { Icon, Notice } from "./shared";
export interface HeroSplitProps {
  title?: string;
  description?: string;
  onAction?: () => void;
}
export function HeroSplit({
  title = "Ý tưởng tốt xứng đáng một khởi đầu đẹp.",
  description = "Một không gian để làm việc sâu, cùng nhau sáng tạo và biến những điều bạn nghĩ thành điều bạn làm.",
  onAction,
}: HeroSplitProps) {
  const [done, setDone] = useState(false);
  return (
    <section className="vb-root vb-card vb-hero-split">
      <div className="vb-hero-copy">
        <span className="vb-eyebrow">KHÔNG GIAN CHO Ý TƯỞNG</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <button
          type="button"
          className="vb-button vb-primary"
          onClick={() => {
            onAction?.();
            setDone(true);
          }}
        >
          Bắt đầu khám phá
        </button>
        <small>Thiết kế mẫu cho trang giới thiệu sản phẩm.</small>
        {done && (
          <Notice>
            {onAction
              ? "Đã gọi onAction."
              : "Đây là nút demo. Nối onAction để mở luồng của bạn."}
          </Notice>
        )}
      </div>
      <div className="vb-orbit-art" aria-hidden="true">
        <div className="vb-planet-system">
          <i className="vb-planet-ring" />
          <span className="vb-planet-globe" />
          <i className="vb-planet-ring vb-planet-ring-near" />
          <b className="vb-planet-moon" />
        </div>
        <div className="vb-art-label">
          <Icon name="check" />
          Một ý tưởng mới vừa nảy mầm.
        </div>
      </div>
    </section>
  );
}
