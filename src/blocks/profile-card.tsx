import React, { useState } from "react";
import { Icon, Notice } from "./shared";
export interface ProfileCardProps {
  name?: string;
  role?: string;
  bio?: string;
  onFollow?: (following: boolean) => void;
}
export function ProfileCard({
  name = "Linh Nguyễn",
  role = "Product Designer",
  bio = "Thích những giao diện dễ dùng, những ý tưởng nhỏ và những buổi chiều nhiều nắng.",
  onFollow,
}: ProfileCardProps) {
  const [following, setFollowing] = useState(false);
  return (
    <section className="vb-root vb-card vb-profile">
      <div className="vb-profile-cover" aria-hidden="true">
        <span />
        <i />
      </div>
      <div className="vb-profile-body">
        <span className="vb-profile-avatar">
          {name
            .split(" ")
            .map((n) => n[0])
            .slice(-2)
            .join("")}
        </span>
        <span className="vb-eyebrow">HỒ SƠ MINH HỌA</span>
        <h2>{name}</h2>
        <p className="vb-profile-role">{role}</p>
        <p>{bio}</p>
        <div className="vb-profile-stats">
          <span>
            <strong>24</strong>Dự án mẫu
          </span>
          <span>
            <strong>08</strong>Bộ sưu tập
          </span>
          <span>
            <strong>12</strong>Bài viết mẫu
          </span>
        </div>
        <button
          type="button"
          className={`vb-button ${following ? "" : "vb-primary"} vb-wide`}
          onClick={() => {
            setFollowing(!following);
            onFollow?.(!following);
          }}
        >
          <Icon name={following ? "check" : "plus"} size={16} />
          {following ? "Đang theo dõi" : "Theo dõi"}
        </button>
        {following && !onFollow && (
          <Notice>Trạng thái mô phỏng, chỉ trong phiên xem.</Notice>
        )}
      </div>
    </section>
  );
}
