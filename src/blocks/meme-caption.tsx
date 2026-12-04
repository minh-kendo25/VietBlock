import React, { useId, useState } from "react";

export interface MemeCaptionProps {
  locale?: "vi" | "en";
  defaultCaption?: string;
  onCaptionChange?: (caption: string) => void;
}

export function MemeCaption({
  locale = "vi",
  defaultCaption,
  onCaptionChange,
}: MemeCaptionProps) {
  const en = locale === "en";
  const captions = en
    ? [
        "So… this is the final version?",
        "That could've been an email.",
        "I saw that.",
      ]
    : [
        "Ủa… bản cuối rồi hả?",
        "Chuyện này nhắn tin được mà.",
        "Tui thấy hết nha.",
      ];
  const [edited, setEdited] = useState<string | number>();
  const caption =
    typeof edited === "number"
      ? captions[edited]
      : (edited ?? defaultCaption ?? captions[0]);
  const field = useId();

  function update(value: string | number) {
    setEdited(value);
    onCaptionChange?.(typeof value === "number" ? captions[value] : value);
  }

  return (
    <section className="vb-root vb-experiment vb-meme" lang={locale}>
      <div className="vb-meme-editor">
        <p className="vb-meme-studio">MEOW PRESS.</p>
        <h2>{en ? "Cat has thoughts." : "Mèo phán."}</h2>
        <label htmlFor={field}>{en ? "Your caption" : "Lời thoại"}</label>
        <input
          id={field}
          value={caption}
          maxLength={72}
          onChange={(event) => update(event.target.value)}
        />
        <div
          className="vb-exp-options"
          role="group"
          aria-label={en ? "Reactions" : "Biểu cảm"}
        >
          {(en
            ? ["Side-eye", "Meeting", "Caught"]
            : ["Lườm", "Họp", "Bắt quả tang"]
          ).map((label, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={caption === captions[index]}
              onClick={() => update(index)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <figure className="vb-meme-print">
        <div
          className="vb-meme-cat"
          role="img"
          aria-label={en ? "A deadpan 3D cat" : "Mèo 3D nhìn đầy phán xét"}
        />
        <figcaption>{caption}</figcaption>
      </figure>
    </section>
  );
}
