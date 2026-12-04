import React, { useState } from "react";
import { Icon, Notice } from "./shared";
export interface HeroCenteredProps {
  headline?: string;
  onStart?: () => void;
}
export function HeroCentered({
  headline = "Ít thao tác hơn. Nhiều điều hay hơn.",
  onStart,
}: HeroCenteredProps) {
  const [done, setDone] = useState(false);
  return (
    <section className="vb-root vb-card vb-hero-centered">
      <span className="vb-launch-label">
        <Icon name="plus" size={13} />
        MỘT CÁCH LÀM VIỆC MỚI
      </span>
      <h2>{headline}</h2>
      <p>
        Tập trung vào điều quan trọng. Để mọi việc còn lại trở nên đơn giản.
      </p>
      <button
        className="vb-button vb-primary"
        onClick={() => {
          onStart?.();
          setDone(true);
        }}
      >
        Thử không gian của bạn
      </button>
      <div className="vb-window-art" aria-hidden="true">
        <div>
          <i />
          <i />
          <i />
        </div>
        <section>
          <aside />
          <main>
            <span />
            <span />
            <span />
            <b />
            <b />
            <b />
          </main>
        </section>
      </div>
      {done && (
        <Notice>
          {onStart
            ? "Đã gọi onStart."
            : "Mẫu giao diện. Chưa tạo tài khoản hoặc đăng ký dịch vụ."}
        </Notice>
      )}
    </section>
  );
}
