import { brand } from "@devtools/tools-core";

/**
 * Connects every prerendered ToolNest, AI Atlas, Cloud Lab, and Handbook page
 * back to the main engineering portfolio so organic visitors can inspect the
 * author's broader systems work, GitHub repositories, and hiring profile.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="shell-footer">
      <div className="shell-footer__row">
        <p className="shell-footer__credit">
          Engineered by{" "}
          <a href={brand.portfolioUrl}>
            {brand.authorName}
          </a>{" "}
          · {brand.authorRole} © {year}
        </p>

        <nav className="shell-footer__links" aria-label="Author and portfolio links">
          <a href={brand.portfolioUrl}>Portfolio &amp; Hire ↗</a>
          <a href={brand.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={brand.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
