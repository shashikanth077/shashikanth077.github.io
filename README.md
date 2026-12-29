# Shashikanth Hosur Ramegowda — Engineering Portfolio & ToolNest Platform

Live site: **[shashikant-hr.me](https://shashikant-hr.me)** · ToolNest platform: **[shashikant-hr.me/tools/](https://shashikant-hr.me/tools/)**

This repository contains two separately built frontend apps, published together as one static GitHub Pages site, plus some learning and interview-prep material:

1. **Executive Engineering Portfolio (`/`)**: a systems showcase with an interactive architecture blueprint tracer, a `⌘K` command palette, an index of open-source AI repositories, a Q&A brief and a hiring dossier for **Shashikanth H R** (*Senior Full-Stack & AI Engineer · Vilnius, Lithuania*).
2. **ToolNest Platform (`/tools/`)**: a set of **55 browser-only tools** that never upload files, plus **20 live interactive learning tracks** across **AI Atlas**, **Cloud Lab** and the **Learning Portal**.

---

## Architecture Overview

| Surface | Stack | Highlights |
| --- | --- | --- |
| **Portfolio (`/`)** | Next.js 12 (Pages Router, static export), React 18, CSS Modules | Dark and light theme tokens (Warm Obsidian / Archival Ivory), interactive SVG architecture flow tracer, `⌘K` command palette, JSON-LD `Person` schema, `1200×630` Open Graph card, custom `404` page |
| **ToolNest Shell (`/tools/`)** | Vite 7.3, React 19, TypeScript 5.7 (`strict`, `noUncheckedIndexedAccess`), Module Federation | Host shell that loads 4 federated remotes: `utility-tools`, `pdf-tools`, `image-tools` and `media-tools` |
| **Tool catalogue** | `libs/tools-core/src/routes.ts` (one source of truth for every route) | 55 tools: PDF (28), Developer (11), Health calculators (10), Image (3), QR & Barcode (2), Media/ffmpeg (1) |
| **AI Atlas (`/tools/ai/`)** | Lesson content in JSON/TS, pre-computed Python outputs, custom SVG/Canvas diagrams | 17 tracks: Python for AI, Maths for AI, NumPy, Matplotlib, pandas, scikit-learn, Machine Learning, Neural Networks, NLP, Reinforcement Learning, Computer Vision, Speech Processing, Generative AI, Agentic AI, Building with Claude, LangChain/LangGraph/RAG, Fraud Detection |
| **Cloud Lab (`/tools/cloud/`)** | Interactive architecture grids and simulators | AWS for Developers track (IAM policy evaluator, VPC CIDR planner, auto-scaling simulator). An Azure track is listed but not yet published |
| **Learning Portal (`/tools/resources/`)** | Handbook importer (`scripts/import-handbook.mjs`) | Node.js and Redis tracks. Progress is saved only in `localStorage` |
| **SEO prerender pipeline** | `tools/scripts/postbuild.mjs` | Copies the shell and all remotes into `out/tools/`, adds per-route metadata and `SoftwareApplication` JSON-LD to each page, and regenerates `sitemap.xml` |

---

## Repository Layout

```text
├── pages/                    # Next.js portfolio: _document, _app, index, index-dark (alias), 404
├── src/
│   ├── components/Seo.js     # Open Graph, Twitter Card & Schema.org Person JSON-LD
│   └── constants.js          # Flagship blueprints, OSS repos, metrics & FAQ data
├── styles/
│   ├── base.css              # Theme design tokens
│   └── Portfolio.module.css  # Component styles, SVG animations & command palette
├── public/                   # Portrait/logo, og-card.png, icons, CV PDF, robots.txt, sitemap.xml
├── tools/                    # ToolNest platform (npm workspaces)
│   ├── apps/                 # shell (host) + utility-, pdf-, image-, media-tools (remotes)
│   ├── libs/                 # tools-core (pure logic), ui (shared components/tokens), shell-contract
│   └── scripts/              # postbuild, tests, visuals check, Python export, handbook import
├── python-examples/          # One small runnable script per concept in the 17 AI tracks
├── react-live-coding/        # Six small React interview exercises (Vite)
├── docs/                     # Kannada deep-learning PDFs, TypeScript Q&A, ToolNest design document
├── .github/workflows/        # deploy.yml: build on every push/PR, deploy only from master
└── CLAUDE.md                 # Detailed conventions for contributors and AI agents
```

---

## Local Development

### 1. Portfolio (repository root)

CI pins this build to Node 18.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run export   # Static export -> out/
```

`.env.example` lists the optional `NEXT_PUBLIC_EMAILJS_*` variables. In CI they are filled from repository secrets.

### 2. ToolNest Platform (`tools/`)

Needs Node.js `^20.19.0 || >=22.12.0`. CI uses Node 24.

```bash
cd tools
npm ci
npm run dev        # shell :5000 · utility :5001 · pdf :5002 · image :5003 · media :5004
npm run typecheck
npm test           # Prerender metadata regression tests + diagram/formula visuals check
npm run build      # Builds remotes + shell, then assembles & prerenders into ../out/tools/
```

> [!IMPORTANT]
> `npm run export` at the root replaces the whole `out/` folder. Always run the portfolio export **before** `cd tools && npm run build`. The deploy workflow already runs them in this order.

### 3. Companion folders

```bash
# Python concept examples (NumPy/pandas/matplotlib tracks need these packages)
pip install numpy pandas matplotlib
python python-examples/numpy/01-arrays-the-basics/01_start-0.py

# Regenerate examples after editing a track (from tools/)
node scripts/export-python.mjs [slug]

# React live-coding exercises
cd react-live-coding && npm install && npm run dev
```

---

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push, pull request and manual dispatch:

1. Exports the portfolio with Node 18.
2. Typechecks, tests and builds ToolNest with Node 24.
3. Adds `.nojekyll` and uploads `out/` as the Pages artifact.
4. Deploys to GitHub Pages **only from `master`**. Other branches and PRs stop after the build step.

The custom domain is set in `CNAME` (`shashikant-hr.me`).

---

## Author

**Shashikanth Hosur Ramegowda** — Senior Full-Stack & AI Engineer  
Vilnius, Lithuania · [shashikant-hr.me](https://shashikant-hr.me) · [LinkedIn](https://www.linkedin.com/in/shashikanth-hr/) · [GitHub](https://github.com/shashikanth077)
