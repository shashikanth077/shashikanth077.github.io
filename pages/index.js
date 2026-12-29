import { useEffect, useMemo, useRef, useState } from "react";
import Seo from "../src/components/Seo";
import {
  siteConfig,
  contactInfo,
  impactMetrics,
  engineeringPillars,
  flagshipSystems,
  toolnestShowcase,
  openSourceRepos,
  careerTimeline,
  educationData,
  languagesData,
  techStack,
  executiveFaq,
} from "../src/constants";
import s from "../styles/Portfolio.module.css";

const MATRIX_FILTERS = [
  { id: "all", label: "All Capabilities" },
  { id: "ai", label: "GenAI, RAG & Agents" },
  { id: "frontend", label: "Frontend & Micro-FE" },
  { id: "backend", label: "Backend, Data & Streaming" },
  { id: "cloud", label: "Cloud, DevOps & Observability" },
];

function Icon({ name = "arrowUpRight", size = 16, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
      {name === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
      )}
      {name === "pin" && (
        <>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {name === "search" && (
        <>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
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
      {name === "arrowRight" && (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </>
      )}
      {name === "arrowUpRight" && <path d="M7 17 17 7M7 7h10v10" />}
    </svg>
  );
}

function InteractiveBlueprintSvg({ system, activeStage, onSelectStage }) {
  const boxes = [
    { x: 16, y: 16, w: 184, h: 72 },
    { x: 260, y: 16, w: 184, h: 72 },
    { x: 260, y: 132, w: 184, h: 72 },
    { x: 16, y: 132, w: 184, h: 72 },
  ];

  return (
    <svg
      viewBox="0 0 460 220"
      className={s.blueprintSvg}
      role="img"
      aria-label={`${system.title} interactive system architecture blueprint`}
    >
      <defs>
        <marker
          id="bpArrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1 L7 4 L0 7 z" fill="var(--accent)" />
        </marker>
        <marker
          id="bpArrowMuted"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1 L7 4 L0 7 z" fill="var(--faint)" />
        </marker>
      </defs>

      {/* Connector 01 -> 02 (top left to top right) */}
      <line
        x1="200"
        y1="52"
        x2="254"
        y2="52"
        stroke={activeStage === 0 || activeStage === 1 ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={activeStage === 0 || activeStage === 1 ? "1.8" : "1.3"}
        className={activeStage === 0 ? s.flowLineActive : undefined}
        markerEnd={activeStage === 0 || activeStage === 1 ? "url(#bpArrow)" : "url(#bpArrowMuted)"}
      />

      {/* Connector 02 -> 03 (top right down to bottom right) */}
      <line
        x1="352"
        y1="88"
        x2="352"
        y2="126"
        stroke={activeStage === 1 || activeStage === 2 ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={activeStage === 1 || activeStage === 2 ? "1.8" : "1.3"}
        className={activeStage === 1 ? s.flowLineActive : undefined}
        markerEnd={activeStage === 1 || activeStage === 2 ? "url(#bpArrow)" : "url(#bpArrowMuted)"}
      />

      {/* Connector 03 -> 04 (bottom right to bottom left) */}
      <line
        x1="260"
        y1="168"
        x2="206"
        y2="168"
        stroke={activeStage === 2 || activeStage === 3 ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={activeStage === 2 || activeStage === 3 ? "1.8" : "1.3"}
        className={activeStage === 2 ? s.flowLineActive : undefined}
        markerEnd={activeStage === 2 || activeStage === 3 ? "url(#bpArrow)" : "url(#bpArrowMuted)"}
      />

      {/* Feedback / Telemetry loop 04 -> 01 */}
      <line
        x1="108"
        y1="132"
        x2="108"
        y2="94"
        stroke={activeStage === 3 ? "var(--accent)" : "var(--line)"}
        strokeWidth="1.2"
        strokeDasharray="3 4"
        markerEnd={activeStage === 3 ? "url(#bpArrow)" : "url(#bpArrowMuted)"}
      />

      {/* Center architecture status label */}
      <rect
        x="166"
        y="98"
        width="128"
        height="24"
        rx="12"
        fill="var(--surface)"
        stroke="var(--line-strong)"
      />
      <text
        x="230"
        y="113"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.6"
      >
        {`STAGE 0${activeStage + 1} / 04 ACTIVE`}
      </text>

      {/* 4 Clickable Subsystem Nodes */}
      {system.flowSteps.map((st, idx) => {
        const b = boxes[idx];
        const isActive = idx === activeStage;
        return (
          <g
            key={st.step}
            className={s.svgNodeGroup}
            onClick={() => onSelectStage(idx)}
          >
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="10"
              fill={isActive ? "var(--accent-soft)" : "var(--surface)"}
              stroke={isActive ? "var(--accent)" : "var(--line-strong)"}
              strokeWidth={isActive ? "1.6" : "1"}
            />
            <text
              x={b.x + 14}
              y={b.y + 21}
              fill={isActive ? "var(--accent)" : "var(--faint)"}
              fontSize="9"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {`STAGE ${st.step}`}
            </text>
            <circle
              cx={b.x + b.w - 15}
              cy={b.y + 18}
              r="3.5"
              fill={isActive ? "var(--accent)" : "var(--line-strong)"}
            />
            <text
              x={b.x + 14}
              y={b.y + 43}
              fill="var(--ink)"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            >
              {st.node}
            </text>
            <text
              x={b.x + 14}
              y={b.y + 60}
              fill="var(--muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {st.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const ExternalLink = ({ href, className, children, ...rest }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
    {...rest}
  >
    {children}
  </a>
);

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [scrollPct, setScrollPct] = useState(0);

  const [selectedSystemIdx, setSelectedSystemIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [matrixFilter, setMatrixFilter] = useState("all");
  const [openFaqId, setOpenFaqId] = useState("cost-cut");

  const [copiedField, setCopiedField] = useState("");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdCursor, setCmdCursor] = useState(0);
  const cmdInputRef = useRef(null);

  const currentSystem = flagshipSystems[selectedSystemIdx] || flagshipSystems[0];
  const currentStageData =
    currentSystem.flowSteps[activeStage] || currentSystem.flowSteps[0];

  useEffect(() => {
    const initial =
      document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(initial);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    document
      .querySelectorAll("main section[id]")
      .forEach((sec) => sectionObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(s.revealVisible);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add(s.reveal);
      revealObserver.observe(el);
    });

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        setCmdQuery("");
        setCmdCursor(0);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (cmdOpen && cmdInputRef.current) {
      cmdInputRef.current.focus();
    }
  }, [cmdOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (e) {}
  };

  const copyValue = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2200);
    } catch (e) {
      if (label === "email") {
        window.location.href = `mailto:${contactInfo.email}`;
      }
    }
  };

  const jumpTo = (hash) => {
    setCmdOpen(false);
    setMenuOpen(false);
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const commands = useMemo(
    () => [
      {
        id: "nav-systems",
        group: "Section",
        label: "Flagship AI & Enterprise Systems Blueprint",
        hint: "#work",
        run: () => jumpTo("#work"),
      },
      {
        id: "nav-profile",
        group: "Section",
        label: "Executive Summary & Core Engineering Pillars",
        hint: "#about",
        run: () => jumpTo("#about"),
      },
      {
        id: "nav-toolnest",
        group: "Section",
        label: "ToolNest Live Ecosystem (55 Tools & 20 Labs)",
        hint: "#toolnest",
        run: () => jumpTo("#toolnest"),
      },
      {
        id: "nav-oss",
        group: "Code",
        label: "Public GitHub AI Repos (DevFlowAI, Bedrock RAG, Multimodal)",
        hint: "#oss-repos",
        run: () => jumpTo("#oss-repos"),
      },
      {
        id: "nav-experience",
        group: "Section",
        label: "Career Ledger, VILNIUS TECH M.Eng. & EU Work Permit",
        hint: "#experience",
        run: () => jumpTo("#experience"),
      },
      {
        id: "nav-stack",
        group: "Section",
        label: "Categorized Technical Matrix",
        hint: "#stack",
        run: () => jumpTo("#stack"),
      },
      {
        id: "nav-contact",
        group: "Section",
        label: "Technical Q&A Brief & Direct Hiring Contact",
        hint: "#contact",
        run: () => jumpTo("#contact"),
      },
      {
        id: "act-cv",
        group: "Hiring",
        label: "Download Latest Résumé (PDF)",
        hint: "PDF ↓",
        run: () => {
          setCmdOpen(false);
          window.open(siteConfig.cvFile, "_blank");
        },
      },
      {
        id: "act-email",
        group: "Hiring",
        label: `Copy Email — ${contactInfo.email}`,
        hint: "Copy",
        run: () => {
          copyValue(contactInfo.email, "email");
          setCmdOpen(false);
        },
      },
      {
        id: "act-phone",
        group: "Hiring",
        label: `Copy Phone — ${contactInfo.phone}`,
        hint: "Copy",
        run: () => {
          copyValue(contactInfo.phone, "phone");
          setCmdOpen(false);
        },
      },
      {
        id: "live-ai-atlas",
        group: "Live App",
        label: "Open AI Atlas — 17 Interactive AI & LangGraph Tracks",
        hint: "/tools/ai/",
        run: () => {
          setCmdOpen(false);
          window.location.href = "/tools/ai/";
        },
      },
      {
        id: "live-cloud",
        group: "Live App",
        label: "Open Cloud Lab — AWS Architecture & IAM Simulators",
        hint: "/tools/cloud/",
        run: () => {
          setCmdOpen(false);
          window.location.href = "/tools/cloud/";
        },
      },
      {
        id: "live-tools",
        group: "Live App",
        label: "Launch ToolNest — 55 Client-Side Browser Utilities",
        hint: "/tools/",
        run: () => {
          setCmdOpen(false);
          window.location.href = "/tools/";
        },
      },
      {
        id: "ext-linkedin",
        group: "Social",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com ↗",
        run: () => {
          setCmdOpen(false);
          window.open(siteConfig.socialLinks.linkedin, "_blank", "noopener");
        },
      },
      {
        id: "ext-github",
        group: "Social",
        label: "Open GitHub (@shashikanth077)",
        hint: "github.com ↗",
        run: () => {
          setCmdOpen(false);
          window.open(siteConfig.socialLinks.github, "_blank", "noopener");
        },
      },
      {
        id: "act-theme",
        group: "Theme",
        label: `Switch to ${theme === "dark" ? "Archival Ivory (Light)" : "Warm Obsidian (Dark)"} Theme`,
        hint: "Toggle",
        run: () => {
          toggleTheme();
          setCmdOpen(false);
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme],
  );

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q),
    );
  }, [cmdQuery, commands]);

  const onCmdKeyDown = (e) => {
    if (!filteredCommands.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCmdCursor((c) => (c + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCmdCursor(
        (c) => (c - 1 + filteredCommands.length) % filteredCommands.length,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredCommands[cmdCursor] || filteredCommands[0];
      if (target) target.run();
    }
  };

  const navItems = [
    ["about", "Profile"],
    ["work", "Systems"],
    ["toolnest", "ToolNest"],
    ["experience", "Experience"],
    ["stack", "Capabilities"],
    ["contact", "Contact"],
  ];

  return (
    <div className={s.site}>
      <Seo
        title={siteConfig.pageTitle}
        description={siteConfig.description}
        path="/"
      />

      <a className={s.skip} href="#main">
        Skip to content
      </a>

      {/* Sticky Glass Header */}
      <header className={s.header}>
        <div className={s.navInner}>
          <a
            href="#home"
            className={s.brand}
            aria-label="Shashikanth H R home"
          >
            <span className={s.brandMonogram}>
              S<span>.</span>
            </span>
            <span className={s.brandText}>
              <span className={s.brandName}>Shashikanth H R</span>
              <span className={s.brandSub}>Full-Stack · GenAI · Cloud</span>
            </span>
          </a>

          <nav
            id="main-navigation"
            className={`${s.nav} ${menuOpen ? s.navOpen : ""}`}
            aria-label="Primary navigation"
          >
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={s.navLink}
                aria-current={activeNav === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className={s.navActions}>
            <button
              type="button"
              id="command-palette-trigger"
              className={s.cmdTrigger}
              onClick={() => {
                setCmdOpen(true);
                setCmdQuery("");
                setCmdCursor(0);
              }}
              aria-label="Open quick command menu"
            >
              <Icon name="search" size={14} />
              <span>Quick Jump</span>
              <kbd className={s.kbd}>⌘K</kbd>
            </button>

            <button
              type="button"
              id="theme-toggle"
              className={s.iconBtn}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>

            <ExternalLink
              href={siteConfig.socialLinks.github}
              className={s.iconBtn}
              aria-label="GitHub profile"
              title="GitHub (@shashikanth077)"
            >
              <Icon name="github" size={16} />
            </ExternalLink>

            <button
              type="button"
              id="menu-toggle"
              className={s.menuButton}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={16} />
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <div
          className={s.scrollBar}
          style={{ width: `${scrollPct}%` }}
          aria-hidden="true"
        />
      </header>

      <main id="main">
        {/* Hero + Executive Credentials Dossier */}
        <section id="home" className={`${s.container} ${s.heroWrap}`}>
          <div className={s.heroGrid}>
            <div>
              <p className={s.heroEyebrow}>
                Senior Full-Stack &amp; AI Engineer · 9+ Years Enterprise Delivery
              </p>
              <h1 className={s.heroTitle}>
                Enterprise scale.
                <br />
                <em>Agentic intelligence.</em>
              </h1>
              <p className={s.heroSummary}>
                I’m <strong>Shashikanth Hosur Ramegowda</strong> — architecting
                resilient <strong>React, TypeScript &amp; Node.js</strong>{" "}
                platforms alongside production{" "}
                <strong>Hybrid RAG, LangGraph &amp; MCP</strong> multi-agent
                systems across healthcare, energy, banking, insurance, and
                retail.
              </p>

              <div className={s.heroCtas}>
                <a href="#work" className={s.btnPrimary}>
                  Explore Flagship Systems
                  <Icon name="arrowUpRight" size={16} />
                </a>
                <a
                  href={siteConfig.cvFile}
                  download
                  className={s.btnSecondary}
                >
                  <Icon name="download" size={15} />
                  Download Résumé (PDF)
                </a>
                <button
                  type="button"
                  id="hero-copy-email"
                  className={s.btnGhost}
                  onClick={() => copyValue(contactInfo.email, "heroEmail")}
                >
                  <Icon
                    name={copiedField === "heroEmail" ? "check" : "copy"}
                    size={14}
                  />
                  {copiedField === "heroEmail"
                    ? "Email Copied"
                    : "Copy Email"}
                </button>
              </div>

              <div className={s.heroQuickMeta}>
                <ExternalLink href={siteConfig.socialLinks.linkedin}>
                  <Icon name="linkedin" size={14} />
                  LinkedIn
                </ExternalLink>
                <ExternalLink href={siteConfig.socialLinks.github}>
                  <Icon name="github" size={14} />
                  GitHub
                </ExternalLink>
                <a href={contactInfo.phoneHref}>
                  <Icon name="phone" size={14} />
                  {contactInfo.phone}
                </a>
                <a href="/tools/">
                  ToolNest Live Platform
                  <Icon name="arrowUpRight" size={13} />
                </a>
              </div>
            </div>

            {/* Executive Identity & EU Hiring Card */}
            <aside
              className={s.dossierCard}
              aria-label="Executive profile and work authorization"
            >
              <div className={s.dossierHeader}>
                <div className={s.portraitBezel}>
                  <div className={s.portraitInner}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/img/hero/portrait-clean.png"
                      alt="Portrait of Shashikanth Hosur Ramegowda"
                      width="96"
                      height="96"
                    />
                  </div>
                </div>
                <div>
                  <p className={s.dossierName}>Shashikanth H R</p>
                  <p className={s.dossierRole}>
                    Principal / Senior Full-Stack &amp; AI Engineer
                  </p>
                  <p className={s.dossierLoc}>
                    <Icon name="pin" size={12} />
                    Vilnius, Lithuania (EU)
                  </p>
                </div>
              </div>

              <div className={s.authBanner}>
                <span className={s.authIcon}>
                  <Icon name="shield" size={17} />
                </span>
                <p className={s.authText}>
                  <strong>EU Work Ready — No Visa Sponsorship Needed:</strong>{" "}
                  Valid Lithuanian Temporary Residence Permit (TRP) with
                  full-time work authorization &amp; immediate availability.
                </p>
              </div>

              <div className={s.dossierSpecs}>
                <div className={s.specRow}>
                  <span className={s.specKey}>AI Stack</span>
                  <span className={s.specVal}>
                    LangGraph, LangSmith, MCP, Hybrid RAG, Qdrant, FastAPI
                  </span>
                </div>
                <div className={s.specRow}>
                  <span className={s.specKey}>Full-Stack</span>
                  <span className={s.specVal}>
                    React, TypeScript, Micro-FE, Node.js, GraphQL, Kafka
                  </span>
                </div>
                <div className={s.specRow}>
                  <span className={s.specKey}>Master’s</span>
                  <span className={s.specVal}>
                    M.Eng. Artificial Intelligence · VILNIUS TECH (2026–)
                  </span>
                </div>
                <div className={s.specRow}>
                  <span className={s.specKey}>Open Proof</span>
                  <span className={s.specVal}>
                    <a href="/tools/">
                      shashikant-hr.me/tools — 55 tools &amp; 20 labs ↗
                    </a>
                  </span>
                </div>
              </div>
            </aside>
          </div>

          {/* 4 Quantified Achievements */}
          <div className={s.metricsGrid} aria-label="Quantified career impact">
            {impactMetrics.map((m) => (
              <article key={m.title} className={s.metricCard}>
                <p className={s.metricNum}>
                  {m.prefix && (
                    <span className={s.metricAccent}>{m.prefix}</span>
                  )}
                  {m.value}
                  {m.suffix && (
                    <span className={s.metricAccent}>{m.suffix}</span>
                  )}
                </p>
                <h2 className={s.metricTitle}>{m.title}</h2>
                <p className={s.metricDetail}>{m.detail}</p>
              </article>
            ))}
          </div>

          {/* Company Wordmarks */}
          <div className={s.companyBar} aria-label="Organisations worked with">
            <span className={s.companyCaption}>
              9+ years delivering for global engineering organisations
            </span>
            <div className={s.companyLogos}>
              <span>Wipro · HARMAN</span>
              <span className={s.ibmMark}>IBM</span>
              <span>Sonata Software</span>
              <span>Cryptograph</span>
              <span>Theorem</span>
            </div>
          </div>
        </section>

        {/* 01 / Executive Profile & Engineering Pillars */}
        <section id="about" className={s.section} data-reveal>
          <div className={`${s.container} ${s.profileLayout}`}>
            <div>
              <p className={s.eyebrow}>
                <span className={s.eyebrowIndex}>01</span> / Engineering Thesis
              </p>
              <h2 className={s.sectionHeading}>
                End-to-end ownership.
                <br />
                <em>Production rigor.</em>
              </h2>
              <div className={s.profileProse}>
                <p className={s.profileLead}>
                  Modern software teams need engineers who bridge intuitive
                  frontend architecture, resilient distributed backends, and
                  measurable AI workflows without fragility.
                </p>
                <p>
                  Across nine-plus years at Wipro (HARMAN), IBM, Sonata
                  Software, Cryptograph, and Theorem, I have owned systems from
                  React Micro-Frontends and GraphQL/Kafka pipelines to Docker,
                  Kubernetes, and Terraform deployments on AWS.
                </p>
                <p>
                  Today I pair that systems foundation with applied Generative
                  AI — building hybrid dense-and-keyword RAG pipelines on
                  Qdrant, stateful multi-agent orchestration on LangGraph and
                  MCP, multimodel COMET evaluation, and safety guardrails that
                  keep enterprise AI trustworthy.
                </p>
              </div>
            </div>

            <div className={s.pillarList}>
              {engineeringPillars.map((pillar) => (
                <article key={pillar.index} className={s.pillarItem}>
                  <span className={s.pillarNum}>{pillar.index}</span>
                  <div>
                    <div className={s.pillarTop}>
                      <h3 className={s.pillarHeading}>{pillar.title}</h3>
                      <span className={s.pillarBadge}>{pillar.badge}</span>
                    </div>
                    <p className={s.pillarBody}>{pillar.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Interactive Flagship System Blueprint Explorer */}
        <section id="work" className={`${s.section} ${s.sectionAlt}`} data-reveal>
          <div className={s.container}>
            <div className={s.sectionHeader}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowIndex}>02</span> / Flagship
                  Production Systems
                </p>
                <h2 className={s.sectionHeading}>
                  Interactive blueprints.
                  <br />
                  <em>Verified outcomes.</em>
                </h2>
              </div>
              <p className={s.sectionLead}>
                Select any flagship engagement below and click through the
                four-stage architecture blueprint to inspect request routing,
                guardrails, and business impact.
              </p>
            </div>

            {/* 5 System Selector Tabs */}
            <div
              className={s.systemTabs}
              role="tablist"
              aria-label="Select flagship production system"
            >
              {flagshipSystems.map((sys, idx) => {
                const isSelected = idx === selectedSystemIdx;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    role="tab"
                    id={`sys-tab-${sys.id}`}
                    aria-selected={isSelected}
                    className={`${s.systemTab} ${isSelected ? s.systemTabActive : ""}`}
                    onClick={() => {
                      setSelectedSystemIdx(idx);
                      setActiveStage(0);
                    }}
                  >
                    <span className={s.systemTabTop}>
                      <span className={s.systemTabIdx}>{sys.index}</span>
                      <span className={s.systemTabDomain}>{sys.client.split(" ")[0]}</span>
                    </span>
                    <span className={s.systemTabTitle}>{sys.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Blueprint Workspace */}
            <article className={s.blueprintStage}>
              <div className={s.blueprintLeft}>
                <div className={s.blueprintBar}>
                  <span className={s.blueprintLabel}>
                    <strong>SYSTEM {currentSystem.index}</strong> · CLICK ANY
                    NODE TO TRACE
                  </span>
                  <button
                    type="button"
                    id="blueprint-next-stage"
                    className={s.stepAdvanceBtn}
                    onClick={() => setActiveStage((st) => (st + 1) % 4)}
                  >
                    Step Flow ({activeStage + 1}/4)
                    <Icon name="arrowRight" size={13} />
                  </button>
                </div>

                <InteractiveBlueprintSvg
                  system={currentSystem}
                  activeStage={activeStage}
                  onSelectStage={setActiveStage}
                />

                <div
                  className={s.stageStepper}
                  role="tablist"
                  aria-label="Architecture pipeline stages"
                >
                  {currentSystem.flowSteps.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeStage}
                      className={`${s.stagePill} ${idx === activeStage ? s.stagePillActive : ""}`}
                      onClick={() => setActiveStage(idx)}
                    >
                      <span className={s.stagePillNum}>STAGE {st.step}</span>
                      <span className={s.stagePillName}>{st.node}</span>
                    </button>
                  ))}
                </div>

                <div className={s.stageInspector}>
                  <div className={s.inspectorHead}>
                    <span className={s.inspectorTitle}>
                      {currentStageData.step}. {currentStageData.node} —{" "}
                      {currentStageData.sub}
                    </span>
                    <span className={s.inspectorProto}>
                      {currentStageData.protocol}
                    </span>
                  </div>
                  <p className={s.inspectorDetail}>{currentStageData.detail}</p>
                </div>
              </div>

              <div className={s.blueprintRight}>
                <div className={s.caseTopMeta}>
                  <span className={s.caseDomain}>{currentSystem.category}</span>
                  <span className={s.caseMetricBadge}>
                    {currentSystem.metricBadge}
                  </span>
                </div>
                <h3 className={s.caseHeading}>{currentSystem.title}</h3>
                <p className={s.caseSubrole}>
                  {currentSystem.role} · {currentSystem.client} (
                  {currentSystem.date})
                </p>
                <p className={s.caseSummary}>{currentSystem.summary}</p>

                <ul className={s.outcomeList}>
                  {currentSystem.highlights.map((item) => (
                    <li key={item}>
                      <span className={s.outcomeBullet}>→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={s.chipRow}>
                  {currentSystem.tech.map((t) => (
                    <span key={t} className={s.chip}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 03 / Open-Source Proof: ToolNest Ecosystem */}
        <section id="toolnest" className={s.section} data-reveal>
          <div className={s.container}>
            <div className={s.toolnestHeaderGrid}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowIndex}>03</span> / Open-Source Proof
                  of Craft
                </p>
                <h2 className={s.sectionHeading}>
                  ToolNest platform.
                  <br />
                  <em>Inspectable in production.</em>
                </h2>
                <p className={s.sectionLead} style={{ marginTop: "16px" }}>
                  Enterprise client code stays under NDA — so I engineered
                  ToolNest in the open on this domain: a React 19, TypeScript
                  5.7 &amp; Vite Module Federation platform with 55 browser
                  tools and 20 interactive AI, Cloud, and Backend tracks.
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href="/tools/" className={s.btnPrimary}>
                  Open ToolNest Hub
                  <Icon name="arrowUpRight" size={16} />
                </a>
                <a href="/tools/ai/" className={s.btnSecondary}>
                  Explore AI Atlas
                </a>
              </div>
            </div>

            <div className={s.toolnestCards}>
              {toolnestShowcase.map((item) => (
                <a key={item.code} href={item.href} className={s.toolCard}>
                  <div>
                    <div className={s.toolCardTop}>
                      <span className={s.toolCode}>{item.code}</span>
                      <span className={s.toolBadge}>{item.badge}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className={s.toolCardFooter}>
                    <div className={s.toolMiniTags}>
                      {item.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </div>
                    <span className={s.toolLaunch}>
                      Explore
                      <Icon name="arrowUpRight" size={15} />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Public GitHub AI & Full-Stack Repositories */}
            <div id="oss-repos" className={s.ossBlock}>
              <div className={s.ossHeader}>
                <div>
                  <span className={s.ossEyebrow}>
                    Inspectable Source Code · Python, LangGraph, FastAPI &amp; AWS
                  </span>
                  <h3 className={s.ossHeading}>
                    Public AI &amp; Systems Repositories
                  </h3>
                </div>
                <ExternalLink
                  href={`${siteConfig.socialLinks.github}?tab=repositories`}
                  className={s.btnGhost}
                >
                  <Icon name="github" size={14} />
                  View All Repositories
                  <Icon name="arrowUpRight" size={13} />
                </ExternalLink>
              </div>

              <div className={s.ossGrid}>
                {openSourceRepos.map((repo) => (
                  <ExternalLink
                    key={repo.name}
                    href={repo.url}
                    className={s.ossCard}
                  >
                    <div>
                      <div className={s.ossCardTop}>
                        <span className={s.ossLang}>{repo.lang}</span>
                        <span className={s.ossBadge}>{repo.badge}</span>
                      </div>
                      <h4 className={s.ossName}>
                        <Icon name="github" size={15} />
                        {repo.name}
                      </h4>
                      <p className={s.ossDesc}>{repo.description}</p>
                    </div>
                    <div className={s.ossFooter}>
                      <div className={s.toolMiniTags}>
                        {repo.tags.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <span className={s.toolLaunch}>
                        Source
                        <Icon name="arrowUpRight" size={14} />
                      </span>
                    </div>
                  </ExternalLink>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 / Career Ledger, Education & EU Work Authorization */}
        <section
          id="experience"
          className={`${s.section} ${s.sectionAlt}`}
          data-reveal
        >
          <div className={`${s.container} ${s.experienceGrid}`}>
            <div>
              <p className={s.eyebrow}>
                <span className={s.eyebrowIndex}>04</span> / Career &amp;
                Academic Foundation
              </p>
              <h2 className={s.sectionHeading}>
                Nine-plus years of
                <br />
                <em>progressive leadership.</em>
              </h2>

              <div className={s.credStack}>
                {/* Academic Credentials */}
                <div className={s.credPanel}>
                  <span className={s.credEyebrow}>Education</span>
                  <div className={s.eduList}>
                    {educationData.map((ed) => (
                      <div key={ed.degree} className={s.eduItem}>
                        <div className={s.eduTop}>
                          <span>{ed.period}</span>
                          <span className={s.eduStatus}>{ed.status}</span>
                        </div>
                        <p className={s.eduDegree}>{ed.degree}</p>
                        <p className={s.eduSchool}>
                          {ed.institution} · {ed.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* EU Work Authorization */}
                <div className={s.credPanel}>
                  <span className={s.credEyebrow}>
                    European Work Authorization
                  </span>
                  <p
                    style={{
                      marginTop: "10px",
                      fontSize: "14px",
                      lineHeight: 1.6,
                      color: "var(--ink-soft)",
                    }}
                  >
                    {siteConfig.workAuthFull}
                  </p>
                </div>

                {/* Languages & CV */}
                <div className={s.credPanel}>
                  <span className={s.credEyebrow}>Spoken Languages</span>
                  <div className={s.langGrid}>
                    {languagesData.map((l) => (
                      <div key={l.language} className={s.langChip}>
                        {l.language}
                        <span>{l.level}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: "18px" }}>
                    <a
                      href={siteConfig.cvFile}
                      download
                      className={s.btnSecondary}
                      style={{ width: "100%" }}
                    >
                      <Icon name="download" size={15} />
                      Download Full Résumé (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className={s.timelineList}>
              {careerTimeline.map((job) => (
                <article
                  key={`${job.company}-${job.date}`}
                  className={s.timelineRow}
                >
                  <div className={s.timelineMeta}>
                    <span>{job.date}</span>
                    <span className={s.timelineLoc}>{job.location}</span>
                  </div>
                  <div>
                    <div className={s.timelineRoleRow}>
                      <h3 className={s.timelineRole}>{job.role}</h3>
                      <span className={s.timelineHighlight}>
                        {job.highlight}
                      </span>
                    </div>
                    <p className={s.timelineCompany}>{job.company}</p>
                    <p className={s.timelineDesc}>{job.description}</p>
                    <div className={s.timelineTags}>
                      {job.tags.map((tag) => (
                        <span key={tag} className={s.chip}>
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

        {/* 05 / Technical Capabilities Matrix */}
        <section id="stack" className={s.section} data-reveal>
          <div className={s.container}>
            <div className={s.sectionHeader}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowIndex}>05</span> / Technical
                  Capabilities
                </p>
                <h2 className={s.sectionHeading}>
                  Production stack.
                  <br />
                  <em>Battle-tested depth.</em>
                </h2>
              </div>
              <p className={s.sectionLead}>
                Filter across AI orchestration, micro-frontends, distributed
                data/streaming, and cloud infrastructure to review core
                competencies.
              </p>
            </div>

            <div
              className={s.filterPills}
              role="tablist"
              aria-label="Filter technical capabilities"
            >
              {MATRIX_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  id={`matrix-filter-${f.id}`}
                  aria-selected={matrixFilter === f.id}
                  className={`${s.filterPill} ${matrixFilter === f.id ? s.filterPillActive : ""}`}
                  onClick={() => setMatrixFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className={s.matrixGrid}>
              {techStack.map((group, idx) => {
                const dimmed =
                  matrixFilter !== "all" && group.domain !== matrixFilter;
                return (
                  <article
                    key={group.category}
                    className={`${s.matrixCard} ${dimmed ? s.matrixCardDim : ""}`}
                  >
                    <span className={s.matrixIdx}>
                      {String(idx + 1).padStart(2, "0")} /
                    </span>
                    <h3 className={s.matrixTitle}>{group.category}</h3>
                    <div className={s.skillChips}>
                      {group.items.map((item) => (
                        <span key={item} className={s.skillChip}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 06 / Executive Contact & Hiring Hub */}
        <section
          id="contact"
          className={`${s.contactWrap} ${s.sectionAlt}`}
          data-reveal
        >
          <div className={s.container}>
            {/* Interactive Technical & Hiring Q&A Brief */}
            <div className={s.faqBlock}>
              <div className={s.faqLayout}>
                <div>
                  <p className={s.eyebrow}>
                    <span className={s.eyebrowIndex}>06</span> / Technical &amp;
                    Hiring Brief
                  </p>
                  <h2 className={s.sectionHeading}>
                    Architecture &amp; role fit.
                    <br />
                    <em>Answered upfront.</em>
                  </h2>
                  <p className={s.sectionLead} style={{ marginTop: "14px" }}>
                    Concise answers to the architecture, AI evaluation, and
                    European mobility questions hiring managers and principal
                    interviewers ask first.
                  </p>
                </div>

                <div className={s.faqList}>
                  {executiveFaq.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`${s.faqItem} ${isOpen ? s.faqItemOpen : ""}`}
                      >
                        <button
                          type="button"
                          id={`faq-btn-${item.id}`}
                          className={s.faqTrigger}
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenFaqId((cur) =>
                              cur === item.id ? "" : item.id,
                            )
                          }
                        >
                          <span className={s.faqTriggerLeft}>
                            <span className={s.faqTag}>{item.tag}</span>
                            <span className={s.faqQuestion}>
                              {item.question}
                            </span>
                          </span>
                          <span className={s.faqPlus} aria-hidden="true">
                            +
                          </span>
                        </button>
                        {isOpen && (
                          <p className={s.faqAnswer}>{item.answer}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={s.contactBox}>
              <div>
                <p className={s.eyebrow}>
                  <span className={s.eyebrowIndex}>07</span> / Direct Outreach
                </p>
                <h2 className={s.contactHeading}>
                  Ready to ship
                  <br />
                  <em>what’s next.</em>
                </h2>
                <p className={s.contactLead}>
                  Open to Senior, Staff, and Principal Full-Stack or AI
                  Engineering opportunities across Europe and remote-first
                  engineering teams.
                </p>
                <div className={s.hiringFacts}>
                  <span className={s.hiringFact}>Vilnius, Lithuania (EU)</span>
                  <span className={s.hiringFact}>
                    Valid TRP · No Sponsorship Needed
                  </span>
                  <span className={s.hiringFact}>Immediate Availability</span>
                </div>
              </div>

              <div className={s.contactChannels}>
                <span className={s.channelLabel}>Direct Contact</span>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className={s.channelEmail}
                >
                  {contactInfo.email}
                </a>
                <a href={contactInfo.phoneHref} className={s.channelPhone}>
                  {contactInfo.phone} · Vilnius, Lithuania
                </a>

                <div className={s.channelBtns}>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className={s.btnPrimary}
                  >
                    <Icon name="mail" size={15} />
                    Send Email
                  </a>
                  <button
                    type="button"
                    id="contact-copy-email"
                    className={s.btnSecondary}
                    onClick={() => copyValue(contactInfo.email, "contactEmail")}
                  >
                    <Icon
                      name={copiedField === "contactEmail" ? "check" : "copy"}
                      size={14}
                    />
                    {copiedField === "contactEmail" ? "Copied" : "Copy Email"}
                  </button>
                </div>

                <div className={s.channelLinks}>
                  <ExternalLink href={siteConfig.socialLinks.linkedin}>
                    LinkedIn ↗
                  </ExternalLink>
                  <ExternalLink href={siteConfig.socialLinks.github}>
                    GitHub ↗
                  </ExternalLink>
                  <a href={siteConfig.cvFile} download>
                    Résumé PDF ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <a href="#home" className={s.brand} aria-label="Back to top">
            <span className={s.brandMonogram}>
              S<span>.</span>
            </span>
            <span className={s.brandName}>Shashikanth Hosur Ramegowda</span>
          </a>
          <p className={s.footerCopy}>
            © {new Date().getFullYear()} Shashikanth H R · Vilnius, Lithuania
          </p>
          <div className={s.footerNav}>
            <a href="#home">Top</a>
            <a href="/tools/">ToolNest</a>
            <a href="/tools/ai/">AI Atlas</a>
            <a href="/tools/cloud/">Cloud Lab</a>
            <ExternalLink href={siteConfig.socialLinks.linkedin}>
              LinkedIn
            </ExternalLink>
            <ExternalLink href={siteConfig.socialLinks.github}>
              GitHub
            </ExternalLink>
            <a href={siteConfig.cvFile} download>
              Résumé
            </a>
          </div>
        </div>
      </footer>

      {/* ⌘K / Ctrl+K Quick Command Palette */}
      {cmdOpen && (
        <div
          className={s.cmdOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation and actions"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false);
          }}
        >
          <div className={s.cmdDialog}>
            <div className={s.cmdSearchRow}>
              <Icon name="search" size={17} />
              <input
                ref={cmdInputRef}
                id="cmd-palette-input"
                type="text"
                className={s.cmdSearchInput}
                placeholder="Jump to systems, download résumé, copy email, launch AI Atlas..."
                value={cmdQuery}
                onChange={(e) => {
                  setCmdQuery(e.target.value);
                  setCmdCursor(0);
                }}
                onKeyDown={onCmdKeyDown}
              />
              <kbd className={s.kbd}>ESC</kbd>
            </div>

            <div className={s.cmdList} role="listbox">
              {filteredCommands.length === 0 ? (
                <p className={s.cmdEmpty}>
                  No matching commands for “{cmdQuery}”
                </p>
              ) : (
                filteredCommands.map((cmd, idx) => (
                  <button
                    key={cmd.id}
                    type="button"
                    role="option"
                    aria-selected={idx === cmdCursor}
                    className={`${s.cmdItem} ${idx === cmdCursor ? s.cmdItemActive : ""}`}
                    onMouseEnter={() => setCmdCursor(idx)}
                    onClick={cmd.run}
                  >
                    <span className={s.cmdItemLeft}>
                      <span className={s.cmdItemGroup}>{cmd.group}</span>
                      <span className={s.cmdItemLabel}>{cmd.label}</span>
                    </span>
                    <span className={s.cmdItemHint}>{cmd.hint}</span>
                  </button>
                ))
              )}
            </div>

            <div className={s.cmdFooter}>
              <span>↑↓ to navigate · ↵ to select</span>
              <span>Shashikanth H R · Portfolio Command Menu</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
