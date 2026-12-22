import React, { useState } from "react";

const records = [
  { title: "Đèn khuya", genre: "Lo-fi jazz", color: "#ff8251" },
  { title: "Mưa trên mái", genre: "Ambient", color: "#acd7fd" },
  { title: "Phố lên đèn", genre: "City pop", color: "#ed9cff" },
] as const;

export interface VinylDeckProps {
  selectedRecord?: string;
  locale?: "vi" | "en";
  onSelect?: (title: string) => void;
}

export function VinylDeck({
  locale = "vi",
  onSelect,
  selectedRecord,
}: VinylDeckProps) {
  const en = locale === "en";
  const [local, setCurrent] = useState<(typeof records)[number]>(records[0]);
  const current = records.find((r) => r.title === selectedRecord) ?? local;
  const [spinning, setSpinning] = useState(true);
  return (
    <section
      className="vb-root vb-experiment vb-vinyl"
      lang={locale}
      style={{ "--record-label": current.color } as React.CSSProperties}
    >
      <div className="vb-vinyl-turntable" aria-hidden="true">
        <div className="vb-vinyl-disc" data-spinning={spinning}>
          <i />
        </div>
        <div className="vb-vinyl-arm" />
      </div>
      <div className="vb-vinyl-library">
        <h2>{en ? "After-hours records" : "Đĩa nhạc khuya"}</h2>
        <div
          className="vb-vinyl-tracks"
          role="group"
          aria-label={en ? "Records" : "Chọn đĩa"}
        >
          {records.map((record) => (
            <button
              key={record.title}
              type="button"
              aria-pressed={current === record}
              onClick={() => {
                setCurrent(record);
                onSelect?.(record.title);
              }}
            >
              <strong lang="vi">{record.title}</strong>
              <small>{record.genre}</small>
            </button>
          ))}
        </div>
        <button
          className="vb-exp-action"
          type="button"
          onClick={() => setSpinning(!spinning)}
        >
          {spinning
            ? en
              ? "Pause rotation"
              : "Dừng xoay"
            : en
              ? "Spin the record"
              : "Xoay đĩa"}
        </button>
      </div>
    </section>
  );
}
