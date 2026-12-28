import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Seo from "../src/components/Seo";
import {
  siteConfig,
  contactInfo,
  impactMetrics,
  engineeringPillars,
  portfolioData,
  toolnestShowcase,
  careerTimeline,
  techStack,
} from "../src/constants";
import s from "../styles/Portfolio.module.css";

const WORK_FILTERS = [
  { id: "all", label: "All Work" },
  { id: "healthcare", label: "Healthcare & AI" },
  { id: "finance", label: "Energy & Finance" },
  { id: "commerce", label: "E-Commerce" },
  { id: "enterprise", label: "Enterprise" },
];

const STACK_FILTER_MAP = {
  all: null,
  frontend: ["Frontend"],
  backend: ["Backend", "Database"],
  cloud: ["Cloud & DevOps", "Tools & Methods"],
  ai: ["Generative AI & Agents", "AI-Assisted Dev"],
};

function getProjectGroup(category) {
  if (category.includes("Healthcare")) return "healthcare";
  if (category.includes("Energy") || category.includes("Banking")) return "finance";
  if (category.includes("Retail") || category.includes("E-Commerce")) return "commerce";
  return "enterprise";
}

function Icon({ name = "arrowUpRight", size = 16, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {name === "github" && (
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.8c0-1 .1-1.4-.5-2 3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19.3 5a5 5 0 0 0-.1-3.6S18.1 1 15.4 2.8a13.4 13.4 0 0 0-6.8 0C5.9 1 4.8 1.4 4.8 1.4A5 5 0 0 0 4.7 5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8-.6.6-.6 1.2-.5 2v3.8" />
      )}
      {name === "linkedin" && (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      )}
      {name === "download" && (
        <>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </>
      )}
      {name === "mail" && (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </>
      )}
      {name === "copy" && (
        <>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </>
      )}
      {name === "check" && <polyline points="20 6 9 17 4 12" />}
      {name === "sun" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </>
      )}
      {name === "moon" && (
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      )}
      {name === "menu" && (
        <>
          <line x1="4" y1="8" x2="20" y2="8" />
          <line x1="4" y1="16" x2="20" y2="16" />
        </>
      )}
      {name === "close" && (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      )}
      {name === "arrowUpRight" && <path d="M7 17 17 7M7 7h10v10" />}
    </svg>
  );
}

function ArchitectureDiagram({ index }) {
  const configs = [
    {
      label: "ARCH · 01",
      tag: "RAG + Micro-FE",
      footnote: "3 independent frontend teams · Docker & Kubernetes CI/CD",
      svg: (
        <svg viewBox="0 0 360 190" className={s.archSvg} role="img" aria-label="Clinical Trial Platform architecture diagram">
          <defs>
            <marker id="arr1" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L7 4 L0 7 z" fill="var(--accent)" />
            </marker>
          </defs>
          {/* Left: Micro-Frontend Shell */}
          <rect x="8" y="34" width="96" height="122" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="56" y="54" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MICRO-FRONTEND</text>
          <rect x="18" y="66" width="76" height="22" rx="4" fill="var(--surface-sunken)" stroke="var(--line)" />
          <text x="56" y="80" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="Inter, sans-serif">Team A · Rules</text>
          <rect x="18" y="94" width="76" height="22" rx="4" fill="var(--surface-sunken)" stroke="var(--line)" />
          <text x="56" y="108" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="Inter, sans-serif">Team B · Trials</text>
          <rect x="18" y="122" width="76" height="22" rx="4" fill="var(--surface-sunken)" stroke="var(--line)" />
          <text x="56" y="136" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="Inter, sans-serif">Team C · UI</text>

          {/* Arrows to middle */}
          <line x1="104" y1="74" x2="138" y2="62" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr1)" />
          <line x1="104" y1="118" x2="138" y2="128" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr1)" />

          {/* Middle top: Node API */}
          <rect x="142" y="34" width="102" height="54" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="193" y="54" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Node.js API</text>
          <text x="193" y="70" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Express · Rules</text>

          {/* Middle bottom: Python AI */}
          <rect x="142" y="102" width="102" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.55" />
          <text x="193" y="122" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">FastAPI AI</text>
          <text x="193" y="138" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">LangGraph · RAG</text>

          {/* Arrows to right */}
          <line x1="244" y1="61" x2="268" y2="61" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr1)" />
          <line x1="244" y1="129" x2="268" y2="129" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr1)" />

          {/* Right: Data stores */}
          <rect x="272" y="38" width="80" height="46" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="312" y="59" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">MongoDB</text>
          <text x="312" y="73" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Clinical Data</text>

          <rect x="272" y="106" width="80" height="46" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="312" y="127" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">Vector DB</text>
          <text x="312" y="141" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Protocols</text>
        </svg>
      ),
    },
    {
      label: "ARCH · 02",
      tag: "Enterprise Portal",
      footnote: "Reusable MVC modules · Boundary validation · REST integration",
      svg: (
        <svg viewBox="0 0 360 190" className={s.archSvg} role="img" aria-label="Vendor Enquiry Portal architecture diagram">
          <defs>
            <marker id="arr2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L7 4 L0 7 z" fill="var(--accent)" />
            </marker>
          </defs>
          <rect x="12" y="66" width="84" height="58" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="54" y="92" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Portal UI</text>
          <text x="54" y="108" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">JavaScript</text>

          <line x1="96" y1="95" x2="128" y2="95" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr2)" />

          <rect x="132" y="42" width="108" height="106" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="186" y="64" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CODEIGNITER / PHP</text>
          <rect x="144" y="74" width="84" height="20" rx="3" fill="var(--surface-sunken)" stroke="var(--line)" />
          <text x="186" y="88" textAnchor="middle" fill="var(--ink)" fontSize="9" fontFamily="Inter, sans-serif">Validation Layer</text>
          <rect x="144" y="100" width="84" height="20" rx="3" fill="var(--surface-sunken)" stroke="var(--line)" />
          <text x="186" y="114" textAnchor="middle" fill="var(--ink)" fontSize="9" fontFamily="Inter, sans-serif">Enquiry Modules</text>
          <rect x="144" y="124" width="84" height="16" rx="3" fill="var(--accent-soft)" />
          <text x="186" y="135" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">REST APIs</text>

          <line x1="240" y1="95" x2="270" y2="95" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr2)" />

          <rect x="274" y="66" width="76" height="58" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="312" y="92" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">MySQL</text>
          <text x="312" y="108" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Workflows</text>
        </svg>
      ),
    },
    {
      label: "ARCH · 03",
      tag: "Streaming + GraphQL",
      footnote: "3 platforms shipped · Real-time grid, IFRS 17 & wealth dashboards",
      svg: (
        <svg viewBox="0 0 360 190" className={s.archSvg} role="img" aria-label="Energy, Banking and Insurance platforms architecture diagram">
          <defs>
            <marker id="arr3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L7 4 L0 7 z" fill="var(--accent)" />
            </marker>
          </defs>
          <rect x="8" y="28" width="96" height="36" rx="5" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="56" y="45" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Open Balancing</text>
          <text x="56" y="57" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Energy Grid UI</text>

          <rect x="8" y="76" width="96" height="36" rx="5" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="56" y="93" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">IFRS 17 Platform</text>
          <text x="56" y="105" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Insurance UI</text>

          <rect x="8" y="124" width="96" height="36" rx="5" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="56" y="141" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Advisory Portal</text>
          <text x="56" y="153" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Banking UI</text>

          <line x1="104" y1="46" x2="140" y2="58" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr3)" />
          <line x1="104" y1="94" x2="140" y2="94" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr3)" />
          <line x1="104" y1="142" x2="140" y2="128" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr3)" />

          <rect x="144" y="34" width="102" height="50" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="195" y="56" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">GraphQL &amp; REST</text>
          <text x="195" y="71" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Node.js · TS</text>

          <rect x="144" y="102" width="102" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.55" />
          <text x="195" y="124" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">Apache Kafka</text>
          <text x="195" y="139" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">Event Streams</text>

          <line x1="246" y1="59" x2="270" y2="59" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr3)" />
          <line x1="246" y1="127" x2="270" y2="127" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr3)" />

          <rect x="274" y="38" width="78" height="110" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="313" y="66" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Microservices</text>
          <line x1="286" y1="82" x2="340" y2="82" stroke="var(--line)" />
          <text x="313" y="102" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">PostgreSQL</text>
          <text x="313" y="118" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MySQL</text>
          <text x="313" y="134" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">AWS S3</text>
        </svg>
      ),
    },
    {
      label: "ARCH · 04",
      tag: "Commerce + CI/CD",
      footnote: "Real-time vendor inventory · Automated smoke tests on Azure CI/CD",
      svg: (
        <svg viewBox="0 0 360 190" className={s.archSvg} role="img" aria-label="MFL Booking E-Commerce platform architecture diagram">
          <defs>
            <marker id="arr4" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L7 4 L0 7 z" fill="var(--accent)" />
            </marker>
          </defs>
          <rect x="10" y="60" width="90" height="68" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="55" y="88" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">React UI</text>
          <text x="55" y="104" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Redux · Orders</text>

          <line x1="100" y1="94" x2="132" y2="94" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr4)" />

          <rect x="136" y="42" width="102" height="104" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="187" y="65" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Node &amp; PHP</text>
          <text x="187" y="81" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Express · REST</text>
          <line x1="148" y1="94" x2="226" y2="94" stroke="var(--line)" />
          <text x="187" y="114" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">AWS Lambda</text>
          <text x="187" y="129" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">AppSync GraphQL</text>

          <line x1="238" y1="74" x2="266" y2="62" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr4)" />
          <line x1="238" y1="114" x2="266" y2="126" stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#arr4)" />

          <rect x="270" y="38" width="80" height="46" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="310" y="59" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">RDS &amp; S3</text>
          <text x="310" y="73" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Inventory</text>

          <rect x="270" y="106" width="80" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.55" />
          <text x="310" y="127" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Azure CI/CD</text>
          <text x="310" y="141" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">Smoke Tests</text>
        </svg>
      ),
    },
  ];

  const cfg = configs[index] || configs[0];
  return (
    <div className={s.caseDiagram}>
      <div className={s.diagramMeta}>
        <span>{cfg.label}</span>
        <strong>{cfg.tag}</strong>
      </div>
      {cfg.svg}
      <p className={s.diagramFootnote}>{cfg.footnote}</p>
    </div>
  );
}

const ExternalLink = ({ href, className, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
  >
    {children}
  </a>
);

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [workFilter, setWorkFilter] = useState("all");
  const [stackFilter, setStackFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const initial =
      document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(initial);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));

    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (e) {}
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (e) {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  };

  const filteredWork = useMemo(() => {
    if (workFilter === "all") return portfolioData;
    return portfolioData.filter(
      (item) => getProjectGroup(item.category) === workFilter,
    );
  }, [workFilter]);

  const highlightedCategories = STACK_FILTER_MAP[stackFilter];

  const navLinks = [
    ["about", "Profile"],
    ["work", "Work"],
    ["toolnest", "ToolNest"],
    ["experience", "Experience"],
    ["stack", "Stack"],
    ["contact", "Contact"],
  ];

  return (
    <div className={s.site}>
      <Seo
        title={siteConfig.pageTitle}
        description={siteConfig.description}
        path="/"
      />
      <Head>
        <link rel="icon" href="/img/logo/fevicon.png" />
      </Head>

      <a className={s.skip} href="#main">
        Skip to content
      </a>

      {/* Header */}
      <header className={s.header}>
        <div className={s.navInner}>
          <a href="#home" className={s.brand} aria-label="Shashikanth H R home">
            <span className={s.brandMark}>
              shashikanth<span>.</span>
            </span>
            <span className={s.brandMeta}>Full-Stack · AI</span>
          </a>

          <div className={s.navControls}>
            <nav
              id="main-navigation"
              className={`${s.nav} ${menuOpen ? s.navOpen : ""}`}
              aria-label="Main navigation"
            >
              {navLinks.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={s.navLink}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <ExternalLink
                href={siteConfig.socialLinks.github}
                className={s.navAction}
              >
                <Icon name="github" size={15} />
                GitHub
              </ExternalLink>
            </nav>

            <button
              type="button"
              id="theme-toggle"
              className={s.themeToggle}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>

            <button
              type="button"
              id="menu-toggle"
              className={s.menuButton}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={16} />
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="home" className={s.container}>
          <div className={s.hero}>
            <div>
              <p className={s.heroRole}>
                Principal &amp; Senior Full-Stack Engineer
              </p>
              <h1 className={s.heroTitle}>
                Resilient systems.
                <br />
                <em>Practical AI.</em>
              </h1>
              <p className={s.heroDesc}>
                I’m <strong>Shashikanth H R</strong> — a software engineer with{" "}
                <strong>10+ years of experience</strong> architecting scalable
                web platforms across healthcare, energy, banking, insurance, and
                retail. Pairing React &amp; Node.js depth with cloud delivery
                and grounded Python RAG workflows.
              </p>
              <div className={s.heroActions}>
                <a href="#work" className={s.btnPrimary}>
                  View selected work
                  <Icon name="arrowUpRight" size={16} />
                </a>
                <a href={siteConfig.cvFile} download className={s.btnSecondary}>
                  <Icon name="download" size={15} />
                  Download résumé
                </a>
              </div>
              <div className={s.heroLinks}>
                <ExternalLink href={siteConfig.socialLinks.github}>
                  <Icon name="github" size={15} />
                  GitHub
                </ExternalLink>
                <ExternalLink href={siteConfig.socialLinks.linkedin}>
                  <Icon name="linkedin" size={15} />
                  LinkedIn
                </ExternalLink>
                <a href={`mailto:${contactInfo.email}`}>
                  <Icon name="mail" size={15} />
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <aside className={s.dossier} aria-label="Engineer profile summary">
              <div className={s.dossierTop}>
                <div className={s.portraitFrame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/hero/portrait-clean.png"
                    alt="Portrait of Shashikanth H R"
                    width="112"
                    height="112"
                  />
                </div>
                <div>
                  <p className={s.dossierName}>Shashikanth H R</p>
                  <p className={s.dossierTitle}>
                    Full-Stack &amp; AI Systems Engineer
                  </p>
                  <span className={s.dossierTag}>10+ yrs · Enterprise &amp; Open Source</span>
                </div>
              </div>
              <div className={s.dossierList}>
                <div className={s.dossierRow}>
                  <span className={s.dossierKey}>Focus</span>
                  <span className={s.dossierVal}>
                    React, TypeScript, Node.js, Python, FastAPI, RAG
                  </span>
                </div>
                <div className={s.dossierRow}>
                  <span className={s.dossierKey}>Cloud</span>
                  <span className={s.dossierVal}>
                    AWS, Azure, Docker, Kubernetes, CI/CD
                  </span>
                </div>
                <div className={s.dossierRow}>
                  <span className={s.dossierKey}>Domains</span>
                  <span className={s.dossierVal}>
                    Healthcare, Energy, Banking, Insurance, Retail
                  </span>
                </div>
                <div className={s.dossierRow}>
                  <span className={s.dossierKey}>Live Build</span>
                  <span className={s.dossierVal}>
                    <a href="/tools/">ToolNest — 55 tools &amp; 20 labs ↗</a>
                  </span>
                </div>
              </div>
            </aside>
          </div>

          {/* Metrics Strip */}
          <div className={s.metricsStrip} aria-label="Key career metrics">
            {impactMetrics.map((metric) => (
              <div key={metric.label} className={s.metricItem}>
                <p className={s.metricValue}>
                  {metric.value}
                  {metric.suffix && <span>{metric.suffix}</span>}
                </p>
                <p className={s.metricLabel}>{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Company Strip */}
          <div className={s.companyStrip} aria-label="Organisations worked with">
            <span className={s.companyLabel}>Experience across teams at</span>
            <div className={s.companyNames}>
              <span>Wipro · HARMAN</span>
              <span className={s.ibm}>IBM</span>
              <span>Sonata Software</span>
              <span>Cryptograph</span>
              <span className={s.theorem}>Theorem</span>
            </div>
          </div>
        </section>

        {/* 01 / Profile & Approach */}
        <section id="about" className={s.section}>
          <div className={`${s.container} ${s.aboutGrid}`}>
            <div>
              <p className={s.eyebrow}>
                <span className={s.eyebrowNum}>01</span> / Profile
              </p>
              <h2 className={s.sectionHeading}>
                Product thinking.
                <br />
                <em>Systems depth.</em>
              </h2>
              <div className={s.aboutNarrative}>
                <p className={s.aboutLead}>
                  I design and ship enterprise web applications that stay fast,
                  readable, and dependable as teams and complexity grow.
                </p>
                <p>
                  Over the past decade I’ve moved from hands-on backend and UI
                  engineering to architecting micro-frontends, event-driven
                  microservices, and mentoring cross-functional teams at Wipro
                  (HARMAN), IBM, Sonata Software, and Theorem.
                </p>
                <p>
                  My recent work brings Python, FastAPI, Pydantic, LangChain,
                  and LangGraph into production workflows — focusing on grounded
                  retrieval, explicit state control, and practical tooling that
                  measurably speeds up real teams.
                </p>
              </div>
              <div style={{ marginTop: "28px" }}>
                <a href={`mailto:${contactInfo.email}`} className={s.inlineLink}>
                  Start a conversation
                  <Icon name="arrowUpRight" size={15} />
                </a>
              </div>
            </div>

            <div className={s.pillars}>
              {engineeringPillars.map((pillar) => (
                <div key={pillar.index} className={s.pillar}>
                  <span className={s.pillarIndex}>{pillar.index}</span>
                  <div>
                    <div className={s.pillarHead}>
                      <h3 className={s.pillarTitle}>{pillar.title}</h3>
                      <span className={s.pillarMetric}>{pillar.metric}</span>
                    </div>
                    <p className={s.pillarText}>{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Selected Enterprise Work */}
        <section id="work" className={`${s.section} ${s.sectionAlt}`}>
          <div className={s.container}>
            <div className={s.sectionHeader}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowNum}>02</span> / Selected Work
                </p>
                <h2 className={s.sectionHeading}>
                  Enterprise platforms.
                  <br />
                  <em>Built for scale.</em>
                </h2>
              </div>
              <p className={s.sectionLead}>
                Representative systems architected and delivered across
                regulated, real-time, and high-throughput domains. Diagrams are
                abstracted to respect client confidentiality.
              </p>
            </div>

            <div className={s.filterBar} role="tablist" aria-label="Filter projects by domain">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={workFilter === f.id}
                  id={`work-filter-${f.id}`}
                  className={`${s.filterBtn} ${workFilter === f.id ? s.filterBtnActive : ""}`}
                  onClick={() => setWorkFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className={s.workList}>
              {filteredWork.map((project) => {
                const origIndex = portfolioData.indexOf(project);
                return (
                  <article key={project.title} className={s.caseCard}>
                    <ArchitectureDiagram index={origIndex} />
                    <div className={s.caseBody}>
                      <div className={s.caseMeta}>
                        <span>{project.category}</span>
                        <span className={s.caseDate}>{project.date}</span>
                      </div>
                      <h3 className={s.caseTitle}>{project.title}</h3>
                      <p className={s.caseRole}>
                        {project.role} · {project.client}
                      </p>
                      <p className={s.caseDesc}>{project.description[0]}</p>
                      <div className={s.tagRow}>
                        {project.tech.slice(0, 8).map((tech) => (
                          <span key={tech} className={s.tag}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className={s.caseDetailsWrapper}>
                        <details className={s.caseDetails}>
                          <summary>
                            <span>Architecture notes &amp; key outcomes</span>
                            <span className={s.plusIcon} aria-hidden="true">+</span>
                          </summary>
                          <ul className={s.caseHighlights}>
                            {project.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                          <p className={s.ndaNote}>
                            Source code and internal interfaces are confidential under client NDA.
                          </p>
                        </details>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 / Public Build — ToolNest */}
        <section id="toolnest" className={s.section}>
          <div className={`${s.container} ${s.toolnestWrap}`}>
            <div className={s.toolnestCopy}>
              <p className={s.eyebrow}>
                <span className={s.eyebrowNum}>03</span> / Open Proof of Work
              </p>
              <h2 className={s.sectionHeading}>
                Meet ToolNest.
                <br />
                <em>Built in the open.</em>
              </h2>
              <p>
                Enterprise systems stay behind NDAs — ToolNest is where you can
                inspect my engineering firsthand. A Vite + React 19 + TypeScript
                Module Federation platform combining privacy-first browser
                utilities with interactive AI, cloud, and backend learning labs.
              </p>
              <div className={s.toolnestStats}>
                <div>
                  <strong>55</strong>
                  <span>Client-side tools</span>
                </div>
                <div>
                  <strong>20</strong>
                  <span>Interactive tracks</span>
                </div>
                <div>
                  <strong>0</strong>
                  <span>Server uploads</span>
                </div>
              </div>
              <div className={s.toolnestActions}>
                <a href="/tools/" className={s.btnPrimary}>
                  Launch ToolNest
                  <Icon name="arrowUpRight" size={16} />
                </a>
                <a href="/tools/ai/" className={s.btnSecondary}>
                  Explore AI Atlas
                </a>
              </div>
            </div>

            <div className={s.toolnestList}>
              {toolnestShowcase.map((item) => (
                <a key={item.code} href={item.href} className={s.toolnestRow}>
                  <span className={s.toolnestCode}>{item.code}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className={s.toolnestArrow} aria-hidden="true">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / Career Journey */}
        <section id="experience" className={`${s.section} ${s.sectionAlt}`}>
          <div className={`${s.container} ${s.careerLayout}`}>
            <div className={s.careerAside}>
              <p className={s.eyebrow}>
                <span className={s.eyebrowNum}>04</span> / Career Journey
              </p>
              <h2 className={s.sectionHeading}>
                A decade of
                <br />
                <em>steady growth.</em>
              </h2>
              <p>
                Progressive ownership across five companies — evolving from
                building PHP &amp; Laravel products to leading enterprise
                full-stack architecture and AI-enabled engineering workflows.
              </p>
              <div className={s.resumeCard}>
                <span>Full Curriculum Vitae</span>
                <p>
                  Detailed project responsibilities, technology breakdown, and
                  academic background in PDF format.
                </p>
                <a href={siteConfig.cvFile} download className={s.btnSecondary}>
                  <Icon name="download" size={15} />
                  Download résumé (PDF)
                </a>
              </div>
            </div>

            <div className={s.ledger}>
              {careerTimeline.map((job) => (
                <article key={`${job.company}-${job.date}`} className={s.ledgerRow}>
                  <div className={s.ledgerDate}>{job.date}</div>
                  <div>
                    <h3 className={s.ledgerRole}>{job.role}</h3>
                    <p className={s.ledgerCompany}>{job.company}</p>
                    <p className={s.ledgerDesc}>{job.description}</p>
                    <div className={s.ledgerTags}>
                      {job.tags.slice(0, 6).map((tag) => (
                        <span key={tag} className={s.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Technical Stack */}
        <section id="stack" className={s.section}>
          <div className={s.container}>
            <div className={s.sectionHeader}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowNum}>05</span> / Technical Stack
                </p>
                <h2 className={s.sectionHeading}>
                  Core toolkit.
                  <br />
                  <em>Proven in production.</em>
                </h2>
              </div>
              <p className={s.sectionLead}>
                A balanced stack spanning modern frontend interfaces, reliable
                APIs, cloud infrastructure, and practical agentic AI workflows.
              </p>
            </div>

            <div className={s.filterBar} role="tablist" aria-label="Highlight stack domain">
              {[
                ["all", "All Domains"],
                ["frontend", "Frontend"],
                ["backend", "Backend & Data"],
                ["cloud", "Cloud & DevOps"],
                ["ai", "AI & Agents"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={stackFilter === id}
                  id={`stack-filter-${id}`}
                  className={`${s.filterBtn} ${stackFilter === id ? s.filterBtnActive : ""}`}
                  onClick={() => setStackFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className={s.stackGrid}>
              {techStack.map((group, index) => {
                const isDim =
                  highlightedCategories !== null &&
                  !highlightedCategories.includes(group.category);
                return (
                  <div
                    key={group.category}
                    className={`${s.stackGroup} ${isDim ? s.stackGroupDim : ""}`}
                  >
                    <span className={s.stackNum}>
                      {String(index + 1).padStart(2, "0")} /
                    </span>
                    <h3 className={s.stackTitle}>{group.category}</h3>
                    <p className={s.stackItems}>{group.items.join(" · ")}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 06 / Contact */}
        <section id="contact" className={`${s.contactSection} ${s.sectionAlt}`}>
          <div className={`${s.container} ${s.contactGrid}`}>
            <div>
              <p className={s.eyebrow}>
                <span className={s.eyebrowNum}>06</span> / Contact
              </p>
              <h2 className={s.contactHeading}>
                Let’s build something
                <br />
                <em>worth shipping.</em>
              </h2>
              <p className={s.contactSub}>
                Open to senior, staff, and principal full-stack or applied AI
                engineering roles, architecture collaborations, and thoughtful
                product conversations.
              </p>
            </div>

            <div className={s.contactPanel}>
              <span className={s.contactEmailLabel}>Direct email</span>
              <a
                href={`mailto:${contactInfo.email}`}
                className={s.contactEmailValue}
              >
                {contactInfo.email}
              </a>
              <div className={s.contactActions}>
                <a href={`mailto:${contactInfo.email}`} className={s.btnPrimary}>
                  <Icon name="mail" size={15} />
                  Send email
                </a>
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={copyEmail}
                  className={`${s.copyBtn} ${copied ? s.copyBtnDone : ""}`}
                >
                  <Icon name={copied ? "check" : "copy"} size={14} />
                  {copied ? "Copied" : "Copy address"}
                </button>
              </div>
              <div className={s.contactSocials}>
                <ExternalLink href={siteConfig.socialLinks.github}>
                  GitHub ↗
                </ExternalLink>
                <ExternalLink href={siteConfig.socialLinks.linkedin}>
                  LinkedIn ↗
                </ExternalLink>
                <a href={siteConfig.cvFile} download>
                  Résumé PDF ↓
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <a href="#home" className={s.brandMark} aria-label="Back to top">
            shashikanth<span>.</span>
          </a>
          <p className={s.footerCopy}>
            © {new Date().getFullYear()} Shashikanth H R
          </p>
          <div className={s.footerLinks}>
            <a href="#home">Top</a>
            <a href="/tools/">ToolNest</a>
            <ExternalLink href={siteConfig.socialLinks.github}>
              GitHub
            </ExternalLink>
            <ExternalLink href={siteConfig.socialLinks.linkedin}>
              LinkedIn
            </ExternalLink>
            <a href={siteConfig.cvFile} download>
              Résumé
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
