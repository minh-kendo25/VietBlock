import React, { useState } from "react";

export interface BentoProject {
  name: string;
  discipline: string;
  description: string;
  art: "print" | "space" | "sound";
}
export interface BentoPortfolioProps {
  locale?: "vi" | "en";
  name?: string;
  projects?: readonly BentoProject[];
  preview?: boolean;
}

const vietnameseProjects: BentoProject[] = [
  { name: "Tờ gấp bên sông", discipline: "Ấn phẩm", description: "Một bộ ấn phẩm gấp tay, lấy nhịp từ những đường cong của bờ sông.", art: "print" },
  { name: "Khoảng thở", discipline: "Không gian", description: "Góc trưng bày nhỏ cho gốm thủ công, gợi chiều sâu bằng những lớp vòm.", art: "space" },
  { name: "Tần số đêm", discipline: "Nhận diện", description: "Hệ nhận diện cho một đêm nhạc, xây dựng từ nhịp và độ cao của các dải âm.", art: "sound" },
];
const englishProjects: BentoProject[] = [
  { name: "Fold by the river", discipline: "Print", description: "Hand-folded print pieces drawn from the curves of the riverbank.", art: "print" },
  { name: "Breathing room", discipline: "Spatial", description: "A small exhibition for handmade ceramics, with depth built from layered archways.", art: "space" },
  { name: "Night frequency", discipline: "Identity", description: "An identity for a night of music, built around rhythms and sound bands.", art: "sound" },
];

export function BentoPortfolio({ locale = "vi", name = "An Studio", projects, preview = false }: BentoPortfolioProps) {
  const en = locale === "en";
  const items = projects ?? (en ? englishProjects : vietnameseProjects);
  const [selected, setSelected] = useState(0);
  const current = items[selected] ?? items[0];

  return (
    <section className="vb-root vb-bento-portfolio" lang={locale}>
      <header className="vb-bento-intro">
        <p className="vb-new-kicker">{en ? "Independent design portfolio" : "Portfolio thiết kế độc lập"}</p>
        <h2>{name}</h2>
        <p>{en ? "Print, spaces and visual identities." : "Ấn phẩm, không gian và nhận diện thị giác."}</p>
      </header>
      {current && (
        <div className="vb-bento-feature" data-art={current.art}>
          <div className="vb-bento-art" key={current.art} aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="vb-bento-caption" aria-live={preview ? undefined : "polite"}>
            <p>{current.discipline}</p>
            <h3>{current.name}</h3>
            {!preview && <p>{current.description}</p>}
          </div>
        </div>
      )}
      {items.length > 1 && (
        <div className="vb-bento-projects" aria-label={en ? "Choose a project" : "Chọn dự án"} role="group">
          {items.map((item, index) => (
            <button type="button" key={index} data-art={item.art} aria-pressed={item === current} onClick={() => setSelected(index)}>
              <span aria-hidden="true" /><strong>{item.name}</strong><small>{item.discipline}</small>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
