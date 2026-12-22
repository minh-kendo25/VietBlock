import React from "react";

export interface HostGatesProps {
  locale?: "vi" | "en";
}
export function HostGates({ locale = "vi" }: HostGatesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Chạy test", "Xác nhận vùng", "Theo dõi lỗi"]
      : ["Run tests", "Confirm region", "Monitor errors"];
  const [done, set] = React.useState([0]);
  return (
    <section
      className="vb-root vb-card vb-host-gates vx-box vx-layout-list"
      lang={locale}
    >
      <header>
        <small>Cloud Nine　/　04</small>
        <h2>{t("Kiểm tra trước phát hành", "Preflight checklist")}</h2>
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
