import React, { useState } from "react";
import { Notice } from "./shared";
export interface TeamGridProps {
  members?: { name: string; role: string; initials: string }[];
  onMemberClick?: (name: string) => void;
}
export function TeamGrid({
  members = [
    { name: "An Nguyễn", role: "Thiết kế sản phẩm", initials: "AN" },
    { name: "Minh Trần", role: "Lập trình giao diện", initials: "MT" },
    { name: "Linh Lê", role: "Nội dung & sáng tạo", initials: "LL" },
  ],
  onMemberClick,
}: TeamGridProps) {
  const [selected, setSelected] = useState("");
  return (
    <section className="vb-root vb-card vb-team">
      <span className="vb-eyebrow">ĐỘI NGŨ MINH HỌA</span>
      <h2>Những người đứng sau ý tưởng.</h2>
      <p>Mỗi góc nhìn tạo nên một điều khác biệt.</p>
      <div className="vb-team-grid">
        {members.map((m, i) => (
          <button
            type="button"
            key={m.name}
            onClick={() => {
              setSelected(m.name);
              onMemberClick?.(m.name);
            }}
          >
            <div className={`vb-member-art member-${i % 3}`}>
              <span>{m.initials}</span>
              <i />
            </div>
            <strong>{m.name}</strong>
            <small>{m.role}</small>
          </button>
        ))}
      </div>
      {selected && (
        <Notice>
          Đã chọn {selected}.{!onMemberClick && " Hồ sơ minh họa."}
        </Notice>
      )}
    </section>
  );
}
