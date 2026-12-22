import React from "react";

export interface DeployTrackProps {
  locale?: "vi" | "en";
}
export function DeployTrack({ locale = "vi" }: DeployTrackProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Biên dịch", "Kiểm thử", "Phát hành"]
      : ["Compile", "Test", "Release"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-deploy-track vx-box vx-layout-steps"
      lang={locale}
    >
      <header>
        <small>Ship Log　/　04</small>
        <h2>{t("Quy trình triển khai", "Deployment steps")}</h2>
      </header>
      <progress max={3} value={index + 1} />
      <div className="vx-big" key={index}>
        {label}
      </div>
      <div className="vx-row">
        <button
          type="button"
          disabled={!index}
          onClick={() => setIndex(index - 1)}
        >
          ← {t("Trước", "Back")}
        </button>
        <span />
        <button type="button" onClick={() => setIndex((index + 1) % 3)}>
          {index === 2 ? t("Làm lại", "Reset") : t("Tiếp →", "Next →")}
        </button>
      </div>
    </section>
  );
}
