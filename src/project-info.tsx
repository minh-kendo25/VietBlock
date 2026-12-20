import { useEffect, useState } from "react";
import type { Locale } from "./catalog-language";
import { Icon } from "./blocks/shared";

const author = "minh-kendo25";
const profileUrl = `https://github.com/${author}`;
const authorAvatarUrl = "https://avatars.githubusercontent.com/u/67198466?s=192";
const oceanDevUrl = "https://theoceandev.com/";
const repository = "VietBlock";
const repositoryUrl = profileUrl + "/" + repository;
const repositoryApiUrl = "https://api.github.com/repos/" + author + "/" + repository;
const repositoryStarsBadgeUrl = "https://img.shields.io/github/stars/" + author + "/" + repository + "?style=social";

export function GitHubStarLink({ locale }: { locale: Locale }) {
  const [stars, setStars] = useState<number | null>(null);
  const english = locale === "en";
  const label = english ? "Star on GitHub" : "Gắn sao trên GitHub";
  const count = stars === null ? null : stars.toLocaleString(english ? "en-US" : "vi-VN");
  const unit = english ? (stars === 1 ? "star" : "stars") : "sao";

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    let hasDirectCount = false;

    async function loadStarCount() {
      if (pending) return;
      pending = true;
      const options = { credentials: "omit" as const, signal: controller.signal };

      try {
        let count: unknown;
        try {
          const response = await fetch(repositoryApiUrl, { ...options, cache: "no-cache" });
          if (response.ok) {
            const data = await response.json();
            count = data.stargazers_count;
          }
        } catch {
          // The badge can still be available when the GitHub API request fails.
        }

        if (controller.signal.aborted) return;
        if (typeof count === "number" && Number.isSafeInteger(count) && count >= 0) {
          hasDirectCount = true;
          setStars(count);
          return;
        }

        if (hasDirectCount) return;
        const badge = await fetch(repositoryStarsBadgeUrl, options);
        if (!badge.ok) return;
        // Read the numeric label without adding the external SVG to the page.
        const svg = new DOMParser().parseFromString(await badge.text(), "image/svg+xml");
        const label = svg.getElementById("rlink")?.textContent?.trim() ?? "";
        const exactCount = /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(label)
          ? Number(label.replaceAll(",", ""))
          : null;
        if (!controller.signal.aborted && exactCount !== null && Number.isSafeInteger(exactCount)) {
          setStars(exactCount);
        }
      } catch {
        // Keep the link and any displayed count available if both sources fail.
      } finally {
        pending = false;
      }
    }

    void loadStarCount();
    window.addEventListener("focus", loadStarCount);
    return () => {
      controller.abort();
      window.removeEventListener("focus", loadStarCount);
    };
  }, []);

  return (
    <a
      className="github-star-link"
      href={repositoryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={count === null ? label : [label, "·", count, unit].join(" ")}
      title={label}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
      </svg>
      <span className="github-star-label">GitHub</span>
      {count !== null && <span className="github-star-count">{count}</span>}
    </a>
  );
}

export function SiteBrand() {
  return (
    <a className="site-brand" href="#top" aria-label="VietBlock">
      <img className="site-brand-icon" src="./vietblock.svg" width="32" height="32" alt="" />
      Viet<span>Block</span>
    </a>
  );
}

export function ProjectAbout({
  locale,
  blockCount,
  presetCount,
}: {
  locale: Locale;
  blockCount: number;
  presetCount: number;
}) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);

  return (
    <section id="about" className="project-about" aria-labelledby="about-title">
      <div className="project-story">
        <h2 id="about-title">{t("Về VietBlock", "About VietBlock")}</h2>
        <p>
          {t(
            "VietBlock (Viet Block) bắt đầu từ một mẫu quản lý đơn hàng và dần thành thư viện giao diện React cho sản phẩm Việt, từ biểu mẫu và bảng điều khiển đến các hiệu ứng 3D tương tác.",
            "VietBlock (Viet Block) began with an order dashboard and grew into a React UI library for Vietnamese products, spanning forms, dashboards, and interactive 3D effects.",
          )}
        </p>
        <p>
          {t(
            "Các mẫu dùng dữ liệu minh họa và font có đủ dấu tiếng Việt. Bạn có thể thử ngay trên web, đổi phong cách rồi tải ZIP có mã nguồn và ví dụ chạy độc lập.",
            "The templates use sample data and fonts with full Vietnamese support. Try them in your browser, change the style, and download a ZIP with source code and a standalone example.",
          )}
        </p>
        <dl className="project-facts">
          <div>
            <dt>{t("Bố cục React", "React layouts")}</dt>
            <dd>{blockCount}</dd>
          </div>
          <div>
            <dt>{t("Bản phối sẵn", "Curated presets")}</dt>
            <dd>{presetCount}</dd>
          </div>
        </dl>
      </div>
      <article
        id="author"
        className="project-author"
        aria-labelledby="author-title"
      >
        <img
          className="project-author-avatar"
          src={authorAvatarUrl}
          alt=""
          width={80}
          height={80}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="project-author-copy">
          <p>{t("Tác giả và người duy trì", "Creator and maintainer")}</p>
          <h3 id="author-title">Pham Hoang Bao Minh</h3>
          <span>@{author}</span>
        </div>
        <div className="project-author-links">
          <a className="site-button small solid" href={oceanDevUrl} target="_blank" rel="noreferrer">
            The Ocean Dev <span aria-hidden="true">↗</span>
          </a>
          <a className="site-button small" href={profileUrl} target="_blank" rel="noreferrer">
            {t("Hồ sơ GitHub", "GitHub profile")}
          </a>
        </div>
      </article>
    </section>
  );
}

export function ProjectFooter({
  locale,
  openGuide,
}: {
  locale: Locale;
  openGuide: () => void;
}) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-links">
          <div className="footer-brand">
            <SiteBrand />
            <p>
              {t(
                "Mẫu giao diện React cho sản phẩm Việt.",
                "React UI templates for Vietnamese products.",
              )}
            </p>
          </div>
          <nav className="footer-nav" aria-labelledby="footer-gallery-title">
            <h2 id="footer-gallery-title">{t("Khám phá", "Explore")}</h2>
            <ul>
              <li>
                <a href="#blocks">{t("Bộ sưu tập", "Collection")}</a>
              </li>
              <li>
                <a href="#about">{t("Về dự án", "About the project")}</a>
              </li>
              <li>
                <a href="#author">{t("Tác giả", "Author")}</a>
              </li>
              <li>
                <a href={oceanDevUrl} target="_blank" rel="noreferrer">
                  The Ocean Dev <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </nav>
          <nav className="footer-nav" aria-labelledby="footer-resources-title">
            <h2 id="footer-resources-title">{t("Tài nguyên", "Resources")}</h2>
            <ul>
              <li>
                <button type="button" onClick={openGuide}>
                  {t("Hướng dẫn sử dụng", "Getting started")}
                </button>
              </li>
              <li>
                <a href={repositoryUrl} target="_blank" rel="noreferrer">
                  <Icon name="code" size={16} /> {t("Mã nguồn trên GitHub", "Source on GitHub")}
                </a>
              </li>
              <li>
                <a href={`${repositoryUrl}/blob/main/docs/ai.md`} target="_blank" rel="noreferrer">
                  {t("Kết nối với AI", "Connect to AI")}
                </a>
              </li>
              <li>
                <a href="./LICENSE" download="VietBlock-MIT.txt">
                  {t("Giấy phép MIT", "MIT license")}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 {author}</small>
          <a href="#top">{t("Về đầu trang", "Back to top")}</a>
        </div>
      </div>
    </footer>
  );
}
