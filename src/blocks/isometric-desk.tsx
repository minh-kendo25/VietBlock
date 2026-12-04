import React, { useState } from "react";

const modes = [
  { id: "focus", vi: "Tập trung", en: "Focus", color: "#f0bd6f" },
  { id: "listen", vi: "Nghe nhạc", en: "Listen", color: "#c2a0ff" },
  { id: "night", vi: "Về đêm", en: "Night", color: "#70d4fd" },
] as const;

export type DeskMode = (typeof modes)[number]["id"];

export interface IsometricDeskProps {
  locale?: "vi" | "en";
  onSelect?: (mode: DeskMode) => void;
}

export function IsometricDesk({ locale = "vi", onSelect }: IsometricDeskProps) {
  const [mode, setMode] = useState<(typeof modes)[number]>(modes[0]);
  return (
    <section
      className="vb-root vb-experiment vb-desk"
      lang={locale}
      style={{ "--desk-light": mode.color } as React.CSSProperties}
    >
      <div className="vb-desk-title">
        <h2>{locale === "en" ? "A room of your own" : "Góc làm việc nhỏ"}</h2>
        <div
          className="vb-exp-options"
          role="group"
          aria-label={locale === "en" ? "Lighting mode" : "Chế độ ánh sáng"}
        >
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mode.id === item.id}
              onClick={() => {
                setMode(item);
                onSelect?.(item.id);
              }}
            >
              {item[locale]}
            </button>
          ))}
        </div>
      </div>
      <div className="vb-desk-world" aria-hidden="true">
        <div className="vb-desk-room">
          <div className="vb-desk-wall">
            <i />
            <i />
            <i />
          </div>
          <div className="vb-desk-floor" />
          <div className="vb-desk-table">
            <div className="vb-desk-display">
              <i />
              <i />
              <i />
            </div>
            <div className="vb-desk-keyboard" />
            <div className="vb-desk-lamp" />
          </div>
          <div className="vb-desk-chair" />
          <div className="vb-desk-plant">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}
