import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function PulseHeader({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [open, set] = React.useState(false),
    [seen, read] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const label = en ? "Notifications" : "Thông báo";
  return (
    <Pane
      className="vb-root vb-pulse-header vl-shell"
      backdrop={backdrop}
      scene="pulse"
    >
      <header
        className="vl-pulse"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            set(false);
            trigger.current?.focus();
          }
        }}
      >
        <div className="vl-surface">
          <PaneIcon name="wave" />
          <b>Radio 94</b>
          <small>FM</small>
          <i />
          <i />
          <i />
          <i />
        </div>
        <button
          className="vl-surface"
          ref={trigger}
          aria-label={label + (seen ? "" : " (2)")}
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          <PaneIcon name="bell" />
          {!seen && <i />}
        </button>
        {open && (
          <div className="vl-surface vl-updates">
            <b>{label}</b>
            <span>{en ? "New mix · Dusk" : "Bản phối mới · Chạng vạng"}</span>
            <span>{en ? "Live at 20:00" : "Phát trực tiếp lúc 20:00"}</span>
            <button disabled={seen} onClick={() => read(true)}>
              {seen
                ? en
                  ? "Read"
                  : "Đã đọc"
                : en
                  ? "Mark all as read"
                  : "Đánh dấu đã đọc"}
              <PaneIcon name="done" />
            </button>
          </div>
        )}
      </header>
    </Pane>
  );
}
