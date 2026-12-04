import React from "react";
export interface FaqAccordionProps {
  items?: { question: string; answer: string }[];
}
export function FaqAccordion({
  items = [
    {
      question: "Tôi lấy giao diện về dùng thế nào?",
      answer:
        "Tải ZIP của mẫu hoặc cài gói thư viện .tgz. Mỗi mẫu có file React, CSS và hướng dẫn riêng.",
    },
    {
      question: "Có cần dùng Tailwind hoặc shadcn không?",
      answer:
        "Không. CSS và kiểu dữ liệu TypeScript đã được cung cấp cùng component.",
    },
    {
      question: "Tôi có thể thay màu và bố cục không?",
      answer:
        "Có. Đổi ThemeFrame hoặc sửa trực tiếp các file đã tải trong dự án của bạn.",
    },
    {
      question: "Mẫu có bao gồm backend không?",
      answer:
        "Đây là phần giao diện. Dữ liệu thật và nghiệp vụ được nối qua props cùng callback.",
    },
  ],
}: FaqAccordionProps) {
  return (
    <section className="vb-root vb-card vb-faq">
      <span className="vb-eyebrow">MỘT VÀI ĐIỀU BẠN CÓ THỂ MUỐN BIẾT</span>
      <h2>Câu hỏi thường gặp.</h2>
      {items.map((item, i) => (
        <details key={i} open={i === 0}>
          <summary>
            {item.question}
            <span>+</span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
