import React from "react";

export interface ShortFilmBallotProps {
  locale?: "vi" | "en";
}
export function ShortFilmBallot({ locale = "vi" }: ShortFilmBallotProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Mảnh trăng", "Rễ cây", "Hơi thở"]
      : ["Moon shard", "Roots", "Breath"];
  const values = [41, 23, 35];
  const [pick, set] = React.useState(-1);
  const total = values.reduce((a, b) => a + b) + Number(pick >= 0);
  return (
    <section
      className="vb-root vb-card vb-short-film-ballot vx-box vx-layout-vote"
      lang={locale}
    >
      <header>
        <small>Phim Độc Lập　/　03</small>
        <h2>{t("Giải phim ngắn", "Short film award")}</h2>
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
