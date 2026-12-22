import React from "react";

export interface CliReferenceProps {
  locale?: "vi" | "en";
}
export function CliReference({ locale = "vi" }: CliReferenceProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["npm run build", "npm run dev", "npm test", "npm run preview"]
      : ["npm run build", "npm run dev", "npm test", "npm run preview"];
  const [q, set] = React.useState("");
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d");
  const hits = names.filter((x) => norm(x).includes(norm(q.trim())));
  return (
    <section
      className="vb-root vb-card vb-cli-reference vx-box vx-layout-search"
      lang={locale}
    >
      <header>
        <small>Ship Log　/　02</small>
        <h2>{t("Tra cứu lệnh", "Command reference")}</h2>
      </header>
      <input
        type="search"
        value={q}
        onChange={(e) => set(e.target.value)}
        aria-label={t("Tìm", "Search")}
        placeholder={t("Tìm kiếm…", "Search…")}
      />
      {hits.map((x) => (
        <div key={x} className="vx-row">
          <small>0{names.indexOf(x) + 1}</small>
          {x}
        </div>
      ))}
      <output>
        {hits.length} {t("kết quả", "results")}
      </output>
    </section>
  );
}
