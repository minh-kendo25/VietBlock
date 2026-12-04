import React, { useState } from "react";
import { Icon } from "./shared";

const papers = {
  vi: {
    journal: "Tạp chí Thiết kế Đô thị",
    title: "Thành phố dịu hơn",
    subtitle: "Đọc bản đồ bóng râm từ góc nhìn người đi bộ",
    author: "Nhóm nghiên cứu VietBlock",
    issue: "Bài nghiên cứu minh họa · 2026",
    contents: "Nội dung",
    copy: "Sao chép trích dẫn",
    copied: "Đã sao chép trích dẫn.",
    fallback: "Bạn có thể chọn và sao chép trích dẫn bên dưới.",
    caption: "Sơ đồ nguyên lý bóng râm",
    citation: "VietBlock (2026). Thành phố dịu hơn. Tạp chí Thiết kế Đô thị. Bài nghiên cứu minh họa.",
    sections: [
      {
        title: "Tóm tắt",
        paragraphs: [
          "Một vỉa hè có bóng râm ở đầu tuyến vẫn có thể khiến người đi bộ phải băng qua nhiều đoạn nắng gắt. Bài đọc minh họa thử một cách mô tả bóng râm dựa trên cả hành trình, từ điểm chờ đến chỗ sang đường.",
          "Câu hỏi đặt ra là nên giữ lại bao nhiêu đoạn có bóng râm liền nhau để tuyến đi bộ dễ chịu hơn.",
        ],
      },
      {
        title: "Phương pháp",
        paragraphs: [
          "Chia một tuyến đường giả định thành các đoạn bằng nhau. Ghi nhận bóng cây, mái hiên và các khoảng trống vào ba thời điểm trong ngày.",
          "So sánh tỷ lệ bóng râm với độ dài của đoạn không được che liên tục. Hai số đo giúp nhận biết những vị trí cần khảo sát kỹ hơn.",
        ],
      },
      {
        title: "Thảo luận",
        paragraphs: [
          "Một bóng cây đơn lẻ có thể hữu ích tại điểm chờ. Trên đoạn đi bộ dài, các khoảng che nối tiếp nhau lại đáng xem xét hơn.",
          "Sơ đồ và tuyến đường trong bài dùng dữ liệu minh họa. Để đánh giá một địa điểm thật cần thêm đo đạc tại chỗ.",
        ],
      },
    ],
  },
  en: {
    journal: "Journal of Urban Design Studies",
    title: "A gentler city",
    subtitle: "Reading shade maps from a pedestrian’s perspective",
    author: "VietBlock research team",
    issue: "Sample research article · 2026",
    contents: "Contents",
    copy: "Copy citation",
    copied: "Citation copied.",
    fallback: "You can select and copy the citation below.",
    caption: "Conceptual diagram of street shade",
    citation: "VietBlock (2026). A gentler city. Journal of Urban Design Studies. Sample research article.",
    sections: [
      {
        title: "Abstract",
        paragraphs: [
          "A shaded sidewalk entrance can still lead into long stretches of direct sun. This sample paper explores a way to describe shade along an entire walk, from waiting areas to street crossings.",
          "How much uninterrupted shade would make a walking route feel more comfortable?",
        ],
      },
      {
        title: "Method",
        paragraphs: [
          "Divide a fictional walking route into equal sections. Record shade from trees, awnings, and gaps at three times of day.",
          "Compare the share of shaded ground with the longest continuous stretch of exposure. Together, the measures suggest which locations merit a closer look.",
        ],
      },
      {
        title: "Discussion",
        paragraphs: [
          "A single tree can offer shelter at a waiting point. Longer walks give the continuity of shade particular importance.",
          "The route and diagram use illustrative data. Assessing a real location would require measurements on site.",
        ],
      },
    ],
  },
} as const;

export interface ResearchReaderProps {
  locale?: "vi" | "en";
}

export function ResearchReader({ locale = "vi" }: ResearchReaderProps) {
  const paper = papers[locale];
  const [section, setSection] = useState(0);
  const [copyStatus, setCopyStatus] = useState<"copied" | "fallback" | null>(null);
  const content = paper.sections[section];

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(paper.citation);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("fallback");
    }
  }

  return (
    <section className="vb-root vb-academic vb-research" lang={locale}>
      <header className="vb-research-cover">
        <p className="vb-academic-kicker">{paper.journal}</p>
        <h2>{paper.title}</h2>
        <p className="vb-research-subtitle">{paper.subtitle}</p>
        <p className="vb-research-byline">{paper.author} <span>{paper.issue}</span></p>
      </header>
      <div className="vb-research-layout">
        <div className="vb-research-contents" role="group" aria-label={paper.contents}>
          <p className="vb-academic-kicker">{paper.contents}</p>
          {paper.sections.map((entry, index) => (
            <button
              type="button"
              key={entry.title}
              aria-pressed={section === index}
              onClick={() => setSection(index)}
            >
              {entry.title}
            </button>
          ))}
        </div>
        <article className="vb-research-article">
          <h3>{content.title}</h3>
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <details className="vb-research-citation">
            <summary>{locale === "en" ? "Citation" : "Trích dẫn"}</summary>
            <p>{paper.citation}</p>
            <button className="vb-academic-button" type="button" onClick={copyCitation}>
              <Icon name="copy" size={15} />
              {paper.copy}
            </button>
            {copyStatus && <p role="status">{paper[copyStatus]}</p>}
          </details>
        </article>
        <figure className="vb-research-figure">
          <div className="vb-shade-diagram" aria-hidden="true"><i /><i /><i /><i /></div>
          <figcaption>{paper.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
