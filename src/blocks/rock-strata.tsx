import React from "react";

export interface RockStrataProps {
  locale?: "vi" | "en";
}
export function RockStrata({ locale = "vi" }: RockStrataProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đất mặt", "Sét", "Đá gốc"]
      : ["Topsoil", "Clay", "Bedrock"];
  const values = [15, 25, 60];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-rock-strata vx-box vx-layout-layers"
      lang={locale}
    >
      <header>
        <small>Địa Tầng　/　01</small>
        <h2>{t("Lát cắt địa tầng", "Stratigraphic section")}</h2>
      </header>
      {names.map((n, i) => (
        <button
          type="button"
          className="vx-layer"
          key={n}
          aria-pressed={index === i}
          onClick={() => setIndex(i)}
          style={{ width: 60 + values[i] * 0.4 + "%" }}
        >
          {n}
        </button>
      ))}
      <output>
        {label}
        <b>{values[index]}%</b>
      </output>
    </section>
  );
}
