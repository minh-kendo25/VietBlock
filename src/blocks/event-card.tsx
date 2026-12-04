import React, { useState } from "react";
import { Icon, Notice } from "./shared";
export interface EventCardProps {
  title?: string;
  date?: string;
  place?: string;
  onRegister?: () => void;
}
export function EventCard({
  title = "Một buổi chiều nói chuyện thiết kế.",
  date = "Ngày và giờ do bạn cung cấp",
  place = "Không gian sự kiện mẫu",
  onRegister,
}: EventCardProps) {
  const [registered, setRegistered] = useState(false);
  return (
    <section className="vb-root vb-card vb-event">
      <div className="vb-event-poster">
        <span>
          CREATIVE
          <br />
          AFTERNOON
        </span>
        <div className="vb-event-prism" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <small>MEET · SHARE · MAKE</small>
      </div>
      <div className="vb-event-body">
        <span className="vb-eyebrow">THẺ SỰ KIỆN MINH HỌA</span>
        <h2>{title}</h2>
        <p>
          <Icon name="calendar" size={16} />
          {date}
        </p>
        <p>
          <Icon name="box" size={16} />
          {place}
        </p>
        <button
          className="vb-button vb-primary vb-wide"
          onClick={() => {
            onRegister?.();
            setRegistered(true);
          }}
        >
          {registered ? "Đã chọn tham gia" : "Tôi muốn tham gia"}
        </button>
        {registered && (
          <Notice>
            {onRegister
              ? "Đã gọi onRegister."
              : "Đây là demo, chưa đăng ký tham gia sự kiện thật."}
          </Notice>
        )}
      </div>
    </section>
  );
}
