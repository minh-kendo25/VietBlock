import React, { useState } from "react";

const destinations = [
  {
    name: "Đà Lạt",
    terrain: "mist",
    vi: "Đồi thông sau mưa",
    en: "Pine hills after rain",
  },
  {
    name: "Ninh Bình",
    terrain: "karst",
    vi: "Núi đá bên sông",
    en: "Limestone along the river",
  },
  {
    name: "Quy Nhơn",
    terrain: "coast",
    vi: "Bình minh trên vịnh",
    en: "Sunrise over the bay",
  },
] as const;

export interface TerrainPostcardsProps {
  locale?: "vi" | "en";
  onSelect?: (destination: string) => void;
}

export function TerrainPostcards({
  locale = "vi",
  onSelect,
}: TerrainPostcardsProps) {
  const [index, setIndex] = useState(0);
  const place = destinations[index];
  const en = locale === "en";
  function turn(offset: number) {
    const next = (index + offset + destinations.length) % destinations.length;
    setIndex(next);
    onSelect?.(destinations[next].name);
  }
  return (
    <section className="vb-root vb-experiment vb-postcards" lang={locale}>
      <div className="vb-postcard-stack">
        <figure
          key={place.terrain}
          className="vb-postcard"
          data-terrain={place.terrain}
        >
          <div className="vb-postcard-landscape" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <figcaption>
            <h2>{place.name}</h2>
            <p>{place[locale]}</p>
          </figcaption>
        </figure>
      </div>
      <div className="vb-postcard-nav">
        <button
          type="button"
          aria-label={en ? "Previous postcard" : "Bưu thiếp trước"}
          onClick={() => turn(-1)}
        >
          {en ? "Previous" : "Trước"}
        </button>
        <span aria-live="polite" aria-label={place.name}>
          {index + 1} / {destinations.length}
        </span>
        <button
          type="button"
          aria-label={en ? "Next postcard" : "Bưu thiếp sau"}
          onClick={() => turn(1)}
        >
          {en ? "Next" : "Sau"}
        </button>
      </div>
    </section>
  );
}
