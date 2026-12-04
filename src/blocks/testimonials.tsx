import React, { useState } from "react";
export interface TestimonialsProps {
  quotes?: { quote: string; name: string; role: string }[];
}
export function Testimonials({
  quotes = [
    {
      quote:
        "Khi giao diện đủ rõ ràng, đội mình có nhiều thời gian hơn để tập trung vào sản phẩm.",
      name: "An Nguyễn",
      role: "Nhân vật minh họa · Product Designer",
    },
    {
      quote:
        "Mình thích những công cụ nhỏ, làm đúng một việc và làm nó thật tốt.",
      name: "Linh Trần",
      role: "Nhân vật minh họa · Developer",
    },
    {
      quote:
        "Một khởi đầu tốt giúp những ý tưởng tiếp theo đến dễ hơn rất nhiều.",
      name: "Minh Lê",
      role: "Nhân vật minh họa · Founder",
    },
  ],
}: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const activeIndex = index % Math.max(1, quotes.length);
  const quote = quotes[activeIndex];
  return (
    <section className="vb-root vb-card vb-testimonials">
      <span className="vb-eyebrow">
        TRÍCH DẪN MINH HỌA · KHÔNG PHẢI ĐÁNH GIÁ THẬT
      </span>
      <span className="vb-quote-mark" aria-hidden="true">
        “
      </span>
      {quote ? (
        <>
          <blockquote>{quote.quote}</blockquote>
          <div className="vb-quote-person">
            <span className="vb-avatar">{quote.name[0]}</span>
            <div>
              <strong>{quote.name}</strong>
              <small>{quote.role}</small>
            </div>
          </div>
          <div
            className="vb-quote-dots"
            role="group"
            aria-label="Chọn trích dẫn"
          >
            {quotes.map((_, i) => (
              <button
                type="button"
                key={i}
                aria-label={`Trích dẫn ${i + 1}`}
                aria-pressed={activeIndex === i}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      ) : (
        <p>Chưa có trích dẫn.</p>
      )}
    </section>
  );
}
