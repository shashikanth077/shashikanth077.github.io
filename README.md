# Shashikanth Hosur Ramegowda — Engineering Portfolio & ToolNest Platform

Live production deployment: **[shashikant-hr.me](https://shashikant-hr.me)** · Open-source platform: **[shashikant-hr.me/tools/](https://shashikant-hr.me/tools/)**

This repository hosts two independently built frontend systems assembled into a single static GitHub Pages deployment:

1. **Executive Engineering Portfolio (`/`)** — Interactive systems showcase, 4-stage architecture blueprint tracer, `⌘K` command menu, open-source AI repository index, and hiring dossier for **Shashikanth H R** (*Senior Full-Stack & AI Engineer · Vilnius, Lithuania*).
2. **ToolNest Platform (`/tools/`)** — A privacy-first micro-frontend browser utility suite (**55 client-side tools**) combined with **20 interactive AI, Cloud, and Backend engineering tracks** (**AI Atlas**, **Cloud Lab**, and **Learning Portal**).

---

## Architecture Overview

| Surface | Stack | Highlights |
| --- | --- | --- |
| **Portfolio (`/`)** | Next.js (Static Export), React 18, CSS Modules | Dual-theme **Warm Obsidian / Archival Ivory** token system, interactive 5-system SVG architecture flow tracer, `⌘K` keyboard command palette, JSON-LD `Person` schema, custom `1200×630` Open Graph card, branded `404` route |
| **ToolNest Shell (`/tools/`)** | Vite 7.3, React 19, TypeScript 5.7 (`strict`, `noUncheckedIndexedAccess`), Module Federation | Host shell coordinating 4 federated remotes (`utility-tools`, `pdf-tools`, `image-tools`, `media-tools`) with zero backend uploads |
| **AI Atlas (`/tools/ai/`)** | Deterministic Python/NumPy output runner + custom SVG/Canvas diagrams | 17 live interactive tracks (*Python, Maths, NumPy, ML, Neural Networks, NLP, RL, CV, Speech, GenAI, Agentic AI, Building with Claude, LangChain/LangGraph/RAG, and a live Fraud Detection simulator*) |
| **Cloud Lab (`/tools/cloud/`)** | Interactive architecture grid & policy engines | 82-concept AWS track featuring 6-stage architecture evolution maps, live IAM policy evaluator, VPC CIDR subnet planner, and auto-scaling simulator |
| **SEO Prerender Pipeline** | `tools/scripts/postbuild.mjs` | Assembles all federated remotes into `out/tools/`, prerenders metadata & `SoftwareApplication` JSON-LD across 75+ routes, and synchronizes `sitemap.xml` |

---

## Repository Layout

```text
├── pages/                  # Next.js portfolio entry (_document, _app, index, 404)
├── src/
│   ├── components/Seo.js   # Open Graph, Twitter Card & Schema.org Person JSON-LD
│   └── constants.js        # Structured flagship blueprints, OSS repos, metrics & FAQ
├── styles/
│   ├── base.css            # Dual-theme design tokens (Warm Obsidian & Archival Ivory)
│   └── Portfolio.module.css# Component styles, interactive SVG animations & command menu
├── public/                 # Cleaned portrait, 1200×630 OG card, SVG/PNG icons & CV PDF
└── tools/                  # Federated ToolNest platform (apps/*, libs/*, scripts/*)
```

---

## Local Development & Verification

### 1. Portfolio (Root)

```bash
npm ci
npm run dev      # http://localhost:3000
npm run export   # Static export -> out/
```

### 2. ToolNest Platform (`tools/`)

Requires Node.js `>= 22.12`:

```bash
cd tools
npm ci
npm run typecheck
npm test         # Prerender metadata regression tests + diagram/formula validation
npm run build    # Builds remotes + shell and prerenders into ../out/tools/
```

> **Build order note:** `npm run export` at the root rewrites `out/` cleanly, so always run the root portfolio export **before** `cd tools && npm run build` (enforced automatically in `.github/workflows/deploy.yml`).

---

## Author

**Shashikanth Hosur Ramegowda** — Senior Full-Stack & AI Engineer  
Vilnius, Lithuania · [shashikant-hr.me](https://shashikant-hr.me) · [LinkedIn](https://www.linkedin.com/in/shashikanth-hr/) · [GitHub](https://github.com/shashikanth077)
