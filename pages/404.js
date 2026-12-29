import Link from "next/link";
import Seo from "../src/components/Seo";
import { siteConfig } from "../src/constants";
import s from "../styles/Portfolio.module.css";

export default function Custom404() {
  return (
    <div className={s.site}>
      <Seo
        title={`404 — Page Not Found | ${siteConfig.shortName}`}
        description="The requested page could not be found. Explore Shashikanth H R's engineering portfolio, ToolNest utilities, AI Atlas, or Cloud Lab."
        path="/404"
        noindex
      />

      <header className={s.header}>
        <div className={s.navInner}>
          <Link href="/">
            <a className={s.brand} aria-label="Shashikanth H R home">
              <span className={s.brandMonogram}>
                S<span>.</span>
              </span>
              <span className={s.brandText}>
                <span className={s.brandName}>Shashikanth H R</span>
                <span className={s.brandSub}>Full-Stack · GenAI · Cloud</span>
              </span>
            </a>
          </Link>
          <div className={s.navActions}>
            <Link href="/">
              <a className={s.btnSecondary} style={{ padding: "8px 16px", fontSize: "13px" }}>
                Back to Portfolio
              </a>
            </Link>
          </div>
        </div>
      </header>

      <main className={`${s.container} ${s.notFoundMain}`}>
        <section className={s.notFoundCard} aria-labelledby="not-found-heading">
          <p className={s.eyebrow}>
            <span className={s.eyebrowIndex}>404</span> / Route Not Found
          </p>
          <h1 id="not-found-heading" className={s.sectionHeading}>
            This route doesn’t exist.
            <br />
            <em>The engineering work does.</em>
          </h1>
          <p className={s.sectionLead} style={{ marginTop: "16px", maxWidth: "560px" }}>
            The link you followed may have moved during the recent portfolio and
            ToolNest platform upgrade. Jump directly to any active destination
            below:
          </p>

          <div className={s.notFoundDestinations}>
            <Link href="/">
              <a className={s.notFoundDest}>
                <div>
                  <strong>Engineering Portfolio</strong>
                  <span>Flagship systems, blueprints &amp; résumé</span>
                </div>
                <span style={{ color: "var(--accent)" }}>→</span>
              </a>
            </Link>
            <a href="/tools/" className={s.notFoundDest}>
              <div>
                <strong>ToolNest Platform</strong>
                <span>55 privacy-first browser utilities</span>
              </div>
              <span style={{ color: "var(--accent)" }}>↗</span>
            </a>
            <a href="/tools/ai/" className={s.notFoundDest}>
              <div>
                <strong>AI Atlas</strong>
                <span>17 interactive AI, RAG &amp; LangGraph tracks</span>
              </div>
              <span style={{ color: "var(--accent)" }}>↗</span>
            </a>
            <a href="/tools/cloud/" className={s.notFoundDest}>
              <div>
                <strong>Cloud Lab</strong>
                <span>AWS architecture &amp; IAM simulators</span>
              </div>
              <span style={{ color: "var(--accent)" }}>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <span className={s.footerCopy}>
            © {new Date().getFullYear()} Shashikanth H R · Vilnius, Lithuania
          </span>
          <div className={s.footerNav}>
            <Link href="/">
              <a>Portfolio</a>
            </Link>
            <a href="/tools/">ToolNest</a>
            <a
              href={siteConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={siteConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
