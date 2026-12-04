import React, { useState } from "react";
import { Icon } from "./shared";

const courses = {
  vi: {
    subject: "Thiết kế thông tin",
    title: "Đọc dữ liệu, kể câu chuyện",
    description: "Một lộ trình ngắn, từ câu hỏi đầu tiên đến bài trực quan hóa của bạn.",
    modules: "Học phần",
    mark: "Đánh dấu đã học",
    unmark: "Bỏ đánh dấu",
    completed: "học phần đã hoàn thành",
    outcome: "Bài thực hành",
    lessons: [
      ["Đặt câu hỏi", "15 phút", "Xác định một điều bạn muốn tìm hiểu về khu phố mình sống.", "Viết một câu hỏi có thể trả lời bằng dữ liệu."],
      ["Làm sạch dữ liệu", "20 phút", "Chuẩn hóa nhãn, đơn vị và cách ghi giá trị bị thiếu.", "So sánh bảng dữ liệu trước và sau khi chuẩn hóa."],
      ["Chọn biểu đồ", "25 phút", "Thử hai cách biểu diễn cùng một bộ dữ liệu và so sánh cách đọc.", "Tạo một biểu đồ và giải thích cách chọn trục."],
      ["Trình bày kết quả", "30 phút", "Kết nối kết quả, bối cảnh và giới hạn của dữ liệu.", "Viết chú thích để người đọc hiểu ý chính sau một lượt nhìn."],
    ],
  },
  en: {
    subject: "Information design",
    title: "From data to story",
    description: "A short learning path from your first question to a visualization of your own.",
    modules: "Modules",
    mark: "Mark complete",
    unmark: "Mark incomplete",
    completed: "modules complete",
    outcome: "Practice",
    lessons: [
      ["Ask a question", "15 min", "Pick something you want to learn about your neighborhood.", "Write a question you can answer with data."],
      ["Clean the data", "20 min", "Standardize labels, units, and the way missing values are recorded.", "Compare your data before and after cleaning."],
      ["Choose a chart", "25 min", "Try two visualizations of the same dataset and compare how they read.", "Make a chart and explain your choice of axes."],
      ["Present findings", "30 min", "Connect your findings to their context and the limits of the data.", "Write a caption that lets readers grasp the main finding at a glance."],
    ],
  },
} as const;

export interface LearningRoadmapProps {
  locale?: "vi" | "en";
}

export function LearningRoadmap({ locale = "vi" }: LearningRoadmapProps) {
  const copy = courses[locale];
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [title, duration, description, practice] = copy.lessons[selected];
  const done = completed.includes(selected);

  return (
    <section className="vb-root vb-academic vb-roadmap" lang={locale}>
      <header className="vb-roadmap-cover">
        <div>
          <p className="vb-academic-kicker">{copy.subject}</p>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="vb-roadmap-progress">
          <div
            className="vb-roadmap-dial"
            role="progressbar"
            aria-label={copy.completed}
            aria-valuenow={completed.length}
            aria-valuemin={0}
            aria-valuemax={copy.lessons.length}
            style={{ "--progress": `${(completed.length / copy.lessons.length) * 100}%` } as React.CSSProperties}
          >
            <strong aria-hidden="true">{completed.length}/{copy.lessons.length}</strong>
          </div>
          <p aria-live="polite">{completed.length} {copy.completed}</p>
        </div>
      </header>
      <div className="vb-roadmap-layout">
        <ol aria-label={copy.modules} className="vb-roadmap-stages">
          {copy.lessons.map(([name, time], index) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <span className="vb-roadmap-marker" aria-hidden="true">
                  {completed.includes(index) ? <Icon name="check" size={16} /> : index + 1}
                </span>
                <span><strong>{name}</strong><small>{time}</small></span>
              </button>
            </li>
          ))}
        </ol>
        <article className="vb-roadmap-lesson">
          <p className="vb-academic-kicker">{duration}</p>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="vb-roadmap-practice">
            <strong>{copy.outcome}</strong>
            <p>{practice}</p>
          </div>
          <button
            className="vb-academic-button"
            type="button"
            onClick={() =>
              setCompleted((items) =>
                items.includes(selected)
                  ? items.filter((index) => index !== selected)
                  : [...items, selected],
              )
            }
          >
            <Icon name="check" size={15} /> {done ? copy.unmark : copy.mark}
          </button>
        </article>
      </div>
    </section>
  );
}
