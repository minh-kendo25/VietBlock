import React, { useState } from "react";
import { Icon, normalize } from "./shared";

const habitats = {
  all: { vi: "Mọi sinh cảnh", en: "All habitats" },
  canopy: { vi: "Tán rừng", en: "Canopy" },
  stream: { vi: "Ven suối", en: "Streamside" },
  dune: { vi: "Cồn cát", en: "Dunes" },
} as const;

const specimens = [
  { id: "fern", habitat: "canopy", vi: "Dương xỉ lá kim", en: "Needle fern", note: { vi: "Lá chét xếp đều hai bên trục, thuôn nhỏ dần về đầu lá.", en: "Leaflets taper toward the tip and line up on either side of the stalk." } },
  { id: "moss", habitat: "stream", vi: "Rêu đệm", en: "Cushion moss", note: { vi: "Cụm xanh thấp tạo bề mặt mềm, chia thành những mảng tròn.", en: "Low green growth forms soft, rounded cushions." } },
  { id: "grass", habitat: "dune", vi: "Cỏ cồn", en: "Dune grass", note: { vi: "Bẹ lá dài tỏa từ gốc, các đầu lá cong theo cùng một hướng.", en: "Long blades fan from the base and curve in the same direction." } },
  { id: "leaf", habitat: "canopy", vi: "Lá hình tim", en: "Heartleaf", note: { vi: "Gân chính chạy đến đầu nhọn, các gân phụ tỏa ngang thành từng cặp.", en: "A central vein leads to the pointed tip, with smaller veins branching out in pairs." } },
] as const;

function BotanicalPlate({ specimen }: { specimen: string }) {
  return (
    <div className="vb-field-plate" data-specimen={specimen} aria-hidden="true">
      <div className="vb-field-plant"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </div>
  );
}

export interface FieldGuideProps {
  locale?: "vi" | "en";
}

export function FieldGuide({ locale = "vi" }: FieldGuideProps) {
  const en = locale === "en";
  const [habitat, setHabitat] = useState<keyof typeof habitats>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string>("fern");
  const term = normalize(query.trim());
  const matches = specimens.filter(
    (record) => (habitat === "all" || record.habitat === habitat) &&
      normalize(`${record.vi} ${record.en} ${habitats[record.habitat].vi} ${habitats[record.habitat].en}`).includes(term),
  );
  const current = matches.find((record) => record.id === selected) ?? matches[0];

  return (
    <section className="vb-root vb-academic vb-field-guide" lang={locale}>
      <header className="vb-field-header">
        <div>
          <p className="vb-academic-kicker">{en ? "Botanical archive" : "Tư liệu thực vật"}</p>
          <h2>{en ? "Field guide" : "Sổ tay thực địa"}</h2>
        </div>
        <label className="vb-field-search">
          <Icon name="search" size={17} />
          <input type="search" aria-label={en ? "Find a specimen" : "Tìm tiêu bản"} placeholder={en ? "Find a specimen" : "Tìm tiêu bản"} value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        </label>
      </header>
      <div className="vb-field-filter" role="group" aria-label={en ? "Habitat" : "Sinh cảnh"}>
        {(Object.keys(habitats) as (keyof typeof habitats)[]).map((key) => (
          <button key={key} type="button" aria-pressed={habitat === key} onClick={() => setHabitat(key)}>{habitats[key][locale]}</button>
        ))}
      </div>
      {current ? (
        <div className="vb-field-layout">
          <ul className="vb-field-cards" aria-label={en ? "Specimens" : "Tiêu bản"}>
            {matches.map((record) => (
              <li key={record.id}>
                <button type="button" aria-pressed={record.id === current.id} onClick={() => setSelected(record.id)}>
                  <BotanicalPlate specimen={record.id} />
                  <strong>{record[locale]}</strong>
                </button>
              </li>
            ))}
          </ul>
          <article className="vb-field-record">
            <p className="vb-academic-kicker">{habitats[current.habitat][locale]}</p>
            <h3>{current[locale]}</h3>
            <p>{current.note[locale]}</p>
            <small>{en ? "Illustrated study record" : "Phiếu quan sát minh họa"}</small>
          </article>
        </div>
      ) : (
        <div className="vb-field-empty">
          <p role="status">{en ? "No specimens match." : "Không tìm thấy tiêu bản."}</p>
          <button className="vb-academic-button" type="button" onClick={() => { setQuery(""); setHabitat("all"); }}>{en ? "Clear filters" : "Xóa bộ lọc"}</button>
        </div>
      )}
    </section>
  );
}
