import { useEffect, useState } from "react";
import type { Locale } from "./catalog-language";
import { Icon } from "./blocks/shared";

const author = "minh-kendo25";
const profileUrl = `https://github.com/${author}`;
const authorAvatarUrl =
  "https://avatars.githubusercontent.com/u/67198466?s=192";
const oceanDevUrl = "https://theoceandev.com/";
const repository = "VietBlock";
const repositoryUrl = profileUrl + "/" + repository;
const repositoryApiUrl =
  "https://api.github.com/repos/" + author + "/" + repository;
const repositoryStarsBadgeUrl =
  "https://img.shields.io/github/stars/" +
  author +
  "/" +
  repository +
  "?style=social";

export function GitHubStarLink({ locale }: { locale: Locale }) {
  const [stars, setStars] = useState<number | null>(null);
  const english = locale === "en";
  const label = english ? "Star on GitHub" : "Gắn sao trên GitHub";
  const count =
    stars === null ? null : stars.toLocaleString(english ? "en-US" : "vi-VN");
  const unit = english ? (stars === 1 ? "star" : "stars") : "sao";

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    let nextCheck = 0;
    let hasDirectCount = false;

    async function loadStarCount() {
      if (pending || Date.now() < nextCheck) return;
      nextCheck = Date.now() + 5 * 60_000;
      pending = true;
      const options = {
        credentials: "omit" as const,
        signal: controller.signal,
      };

      try {
        let count: unknown;
        try {
          const response = await fetch(repositoryApiUrl, {
            ...options,
            cache: "no-cache",
          });
          if (response.ok) {
            const data = await response.json();
            count = data.stargazers_count;
          }
        } catch {
          // The badge can still be available when the GitHub API request fails.
        }

        if (controller.signal.aborted) return;
        if (
          typeof count === "number" &&
          Number.isSafeInteger(count) &&
          count >= 0
        ) {
          hasDirectCount = true;
          setStars(count);
          return;
        }

        if (hasDirectCount) return;
        const badge = await fetch(repositoryStarsBadgeUrl, options);
        if (!badge.ok) return;
        // Read the numeric label without adding the external SVG to the page.
        const svg = new DOMParser().parseFromString(
          await badge.text(),
          "image/svg+xml",
        );
        const label = svg.getElementById("rlink")?.textContent?.trim() ?? "";
        const exactCount = /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(label)
          ? Number(label.replaceAll(",", ""))
          : null;
        if (
          !controller.signal.aborted &&
          exactCount !== null &&
          Number.isSafeInteger(exactCount)
        ) {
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
      <img
        className="site-brand-icon"
        src="./vietblock.svg"
        width="32"
        height="32"
        alt=""
      />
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
          <a
            className="site-button small solid"
            href={oceanDevUrl}
            target="_blank"
            rel="noreferrer"
          >
            The Ocean Dev <span aria-hidden="true">↗</span>
          </a>
          <a
            className="site-button small"
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
          >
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
  openGuide?: () => void;
}) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  return (
    <footer className="vb-colophon">
      <div className="vb-colophon-main">
        <div>
          <a className="vb-sign" data-route href={"/?lang=" + locale}>
            <img src="/vietblock.svg" width="44" height="44" alt="" />
            VietBlock
          </a>
          <p>
            {t(
              "Thư viện giao diện React mã nguồn mở, làm tại Việt Nam.",
              "An open-source React library made in Vietnam.",
            )}
          </p>
          <a href={oceanDevUrl} target="_blank" rel="noreferrer">
            The Ocean Dev ↗
          </a>
        </div>
        <nav aria-label={t("Khám phá", "Explore")}>
          <h2>{t("Khám phá", "Explore")}</h2>
          <a href={"/studio/?lang=" + locale}>VietBlock Studio</a>
          <a data-route href={"/pages/?lang=" + locale}>
            {t("Trang mẫu", "Pages")}
          </a>
          <a data-route href={"/?lang=" + locale}>
            {t("Block UI", "UI blocks")}
          </a>
          <a data-route href={"/pages/signal/?edit=1&lang=" + locale}>
            {t("Ghép block", "Builder")}
          </a>
        </nav>
        <nav aria-label={t("Tài nguyên", "Resources")}>
          <h2>{t("Tài nguyên", "Resources")}</h2>
          {openGuide ? (
            <button onClick={openGuide}>
              {t("Hướng dẫn sử dụng", "Getting started")}
            </button>
          ) : (
            <a href={repositoryUrl + "#readme"}>
              {t("Hướng dẫn sử dụng", "Getting started")}
            </a>
          )}
          <a href={repositoryUrl} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={repositoryUrl + "/blob/main/docs/ai.md"}>
            {t("Kết nối với AI", "Connect to AI")}
          </a>
        </nav>
        <nav aria-label={t("Dự án", "Project")}>
          <h2>{t("Dự án", "Project")}</h2>
          <a href={"/?lang=" + locale + "#about"}>
            {t("Về VietBlock", "About VietBlock")}
          </a>
          <a href={"/?lang=" + locale + "#author"}>{t("Tác giả", "Author")}</a>
          <a href={oceanDevUrl + "feedback"}>{t("Góp ý", "Feedback")} ↗</a>
        </nav>
      </div>
      <div className="vb-credit">
        <small>© 2026 Pham Hoang Bao Minh</small>
        <a href="/LICENSE" download="VietBlock-MIT.txt">
          MIT
        </a>
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          {t("Về đầu trang", "Back to top")} ↑
        </button>
      </div>
      <svg
        className="vb-ripples"
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            stroke={["#ff7845", "#f8be66", "#55cbb1"][Math.floor(i / 6)]}
            fill="none"
            d={`M-20 ${9 + i * 4}Q150 ${54 + i * 2} 350 ${27 + i * 3}T710 ${30 + i * 4}T1020 ${16 + i * 4}T1460 ${24 + i * 3}`}
          />
        ))}
      </svg>
    </footer>
  );
}
