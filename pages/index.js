import { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Seo from "../src/components/Seo";
import { siteConfig, techStack, contactInfo } from "../src/constants";
import s from "../styles/Portfolio.module.css";

function Icon({ name = "arrow", ...props }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {name === "github" ? (
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.8c0-1 .1-1.4-.5-2 3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19.3 5a5 5 0 0 0-.1-3.6S18.1 1 15.4 2.8a13.4 13.4 0 0 0-6.8 0C5.9 1 4.8 1.4 4.8 1.4A5 5 0 0 0 4.7 5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8-.6.6-.6 1.2-.5 2v3.8" />
      ) : name === "code" ? (
        <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18" />
      ) : (
        <path d="M5 19 19 5M5 5h14v14" />
      )}
    </svg>
  );
}

const External = ({ href, children, className }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
  >
    {children}
  </a>
);

const Label = ({ children }) => (
  <p className={s.label}>
    <span />
    {children}
  </p>
);

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    const escape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div className={s.site}>
      <Seo
        title="Shashikanth H R | Full-Stack Software Engineer"
        description="Full-stack software engineer with 10+ years of experience building scalable web applications and practical AI systems. Experienced with React, Node.js, TypeScript, Python, FastAPI, and modern cloud technologies."
        path="/"
      />
      <Head>
        <link rel="icon" href="/img/logo/fevicon.png" />
      </Head>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <header className={s.header}>
        <div className={s.navInner}>
          <a href="#home" className={s.logo} aria-label="Shashikanth home">
            sh<span>.</span>
            <small>ENGINEER & BUILDER</small>
          </a>
          <button
            className={s.menuButton}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close ×" : "Menu ☰"}
          </button>
          <nav
            id="navigation"
            className={`${s.nav} ${menuOpen ? s.navOpen : ""}`}
            aria-label="Main navigation"
          >
            {[
              ["home", "Home"],
              ["about", "Profile"],
              ["service", "Tech Stack"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <External
              href={siteConfig.socialLinks.github}
              className={s.navGithub}
            >
              <Icon name="github" />
              GitHub
              <Icon width="14" />
            </External>
          </nav>
        </div>
      </header>
      <main id="main">
        <section id="home" className={`${s.hero} ${s.container}`}>
          <div className={s.heroCopy}>
            <div className={s.availability}>
              <span /> OPEN TO OPPORTUNITIES
            </div>
            <p className={s.intro}>HELLO, I’M SHASHIKANTH H R</p>
            <h1>
              Full-stack
              <br />
              engineering.
              <br />
              <em>Practical AI.</em>
            </h1>
            <p className={s.heroDescription}>
              Software engineer with <strong>10+ years of experience</strong>{" "}
              building scalable web applications, reliable backend services,
              and useful AI-powered solutions.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#service">
                Explore my tech stack <Icon />
              </a>
              <External
                href={siteConfig.socialLinks.github}
                className={s.secondary}
              >
                <Icon name="github" />
                View GitHub
              </External>
            </div>
            <div className={s.heroMeta}>
              <span>REACT & NODE.JS</span>
              <i>+</i>
              <span>TYPESCRIPT & PYTHON</span>
              <i>+</i>
              <span>AI SYSTEMS</span>
            </div>
          </div>
          <div className={s.portraitArea}>
            <div className={s.portraitCard}>
              <div className={s.portraitTop}>
                <span>THE PERSON BEHIND THE CODE</span>
                <span>↗</span>
              </div>
              <div className={s.portrait}>
                <Image
                  src="/img/hero/profile.png"
                  alt="Shashikanth H R"
                  width={440}
                  height={470}
                  priority
                  objectFit="cover"
                />
              </div>
              <div className={s.portraitCaption}>
                <div>
                  <strong>Shashikanth H R</strong>
                  <span>Full-Stack Software Engineer</span>
                </div>
                <span className={s.portraitMark}>
                  <Icon name="code" />
                </span>
              </div>
            </div>
            <div className={s.experienceBadge}>
              <strong>
                10<span>+</span>
              </strong>
              <div>
                YEARS OF EXPERIENCE
                <br />
                <span>Building. Shipping. Evolving.</span>
              </div>
            </div>
          </div>
        </section>
        <section
          id="about"
          className={`${s.section} ${s.container} ${s.about}`}
        >
          <div>
            <Label>01 / PROFILE</Label>
            <h2>
              Building useful software.
              <br />
              <em>Solving real problems.</em>
            </h2>
          </div>
          <div>
            <p className={s.largeText}>
              I bring product thinking and engineering depth to complex
              software challenges.
            </p>
            <p>
              My experience spans modern frontend development, backend
              engineering, system design, and technical leadership. I focus on
              clear architecture, dependable delivery, and thoughtful user
              experiences.
            </p>
            <p>
              I also build with Python and modern AI technologies, creating
              grounded, practical AI workflows alongside production-ready
              applications.
            </p>
            <a className={s.textLink} href={`mailto:${contactInfo.email}`}>
              Get in touch <Icon />
            </a>
          </div>
        </section>
        <section id="service" className={`${s.section} ${s.stackSection}`}>
          <div className={s.container}>
            <div className={s.sectionHeading}>
              <div>
                <Label>02 / TECH STACK</Label>
                <h2>
                  Tools I work with.
                  <br />
                  <em>Built for real-world work.</em>
                </h2>
              </div>
              <p>
                A practical mix of frontend, backend, cloud, and AI technologies
                for building end-to-end products.
              </p>
            </div>
            <div className={s.stackGrid}>
              {techStack.map((group, index) => (
                <div key={group.category}>
                  <span className={s.stackNumber}>
                    {String(index + 1).padStart(2, "0")} /
                  </span>
                  <h3>{group.category}</h3>
                  <p>{group.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className={`${s.footer} ${s.container}`}>
        <a className={s.logo} href="#home" aria-label="Back to top">
          sh<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} Shashikanth H R</p>
        <div>
          <External href={siteConfig.socialLinks.github}>GitHub ↗</External>
          <External href={siteConfig.socialLinks.linkedin}>LinkedIn ↗</External>
          <a href={`mailto:${contactInfo.email}`}>Email ↗</a>
        </div>
      </footer>
    </div>
  );
}
