import React from "react";

export interface CreativeVoteProps {
  locale?: "vi" | "en";
}
export function CreativeVote({ locale = "vi" }: CreativeVoteProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Tiện lợi", "Tiết kiệm", "Bền bỉ"]
      : ["Ease", "Savings", "Durability"];
  const values = [12, 25, 16];
  const [pick, set] = React.useState(-1);
  const total = values.reduce((a, b) => a + b) + Number(pick >= 0);
  return (
    <section
      className="vb-root vb-card vb-creative-vote vx-box vx-layout-vote"
      lang={locale}
    >
      <header>
        <small>Độ Phủ　/　03</small>
        <h2>{t("Chọn thông điệp", "Creative test")}</h2>
      </header>
      {names.map((n, i) => {
        const share = Math.round(
          (100 * (values[i] + Number(i === pick))) / total,
        );
        return (
          <button
            type="button"
            className="vx-meter"
            key={n}
            aria-pressed={pick === i}
            onClick={() => set(i === pick ? -1 : i)}
          >
            <span style={{ width: share + "%" }} />
            {n}
            <b>{share}%</b>
          </button>
        );
      })}
      <small>
        {total} {t("phiếu mẫu", "demo votes")}
      </small>
    </section>
  );
}
