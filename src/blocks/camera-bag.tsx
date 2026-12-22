import React from "react";

export interface CameraBagProps {
  locale?: "vi" | "en";
}
export function CameraBag({ locale = "vi" }: CameraBagProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Pin dự phòng", "Thẻ nhớ", "Chân máy"]
      : ["Battery", "SD card", "Tripod"];
  const [done, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-camera-bag vx-box vx-layout-list"
      lang={locale}
    >
      <header>
        <small>Tiêu Cự　/　04</small>
        <h2>{t("Túi máy ảnh", "Camera checklist")}</h2>
      </header>
      <progress value={done.length} max={names.length} />
      {names.map((n, i) => (
        <label className="vx-row" key={n}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() =>
              set(done.includes(i) ? done.filter((k) => k !== i) : [...done, i])
            }
          />
          {done.includes(i) ? <s>{n}</s> : n}
        </label>
      ))}
      <output>
        {t("Hoàn tất", "Ready")}
        <b>
          {done.length}/{names.length}
        </b>
      </output>
    </section>
  );
}
