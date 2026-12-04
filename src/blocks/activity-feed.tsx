import React, { useState } from "react";
import { Icon } from "./shared";
export interface ActivityFeedProps {
  items?: { name: string; action: string; time: string; unread: boolean }[];
}
export function ActivityFeed({
  items = [
    {
      name: "Minh",
      action: "đã hoàn thành bản thiết kế mobile.",
      time: "Vừa xong",
      unread: true,
    },
    {
      name: "Linh",
      action: "đã thêm một ý tưởng vào bảng chung.",
      time: "12 phút trước",
      unread: true,
    },
    {
      name: "An",
      action: "đã cập nhật tài liệu component.",
      time: "45 phút trước",
      unread: false,
    },
    {
      name: "Hà",
      action: "đã gửi phản hồi cho bản demo.",
      time: "Hôm qua",
      unread: false,
    },
  ],
}: ActivityFeedProps) {
  const [allRead, setAllRead] = useState(false);
  return (
    <section className="vb-root vb-card vb-activity">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">DÒNG HOẠT ĐỘNG MẪU</span>
          <h2>Những cập nhật mới.</h2>
        </div>
        {items.some((item) => item.unread) && (
          <button
            type="button"
            className="vb-link"
            disabled={allRead}
            onClick={() => setAllRead(true)}
          >
            {allRead ? "Đã đọc tất cả" : "Đánh dấu đã đọc"}
          </button>
        )}
      </div>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <span className="vb-avatar">{item.name[0]}</span>
            <div>
              <p>
                <strong>{item.name}</strong> {item.action}
              </p>
              <small>{item.time}</small>
            </div>
            {!allRead && item.unread ? (
              <span className="vb-unread" aria-label="Chưa đọc" />
            ) : (
              <Icon name="check" size={14} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
