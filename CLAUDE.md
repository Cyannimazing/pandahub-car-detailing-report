# Holistic Work: Static Template

> [!IMPORTANT]
> **This project is fully static.** There is **no database, no CMS backend, no admin area, no API routes, no authentication, no CDN upload pipeline, and no environment variables or `.env` files.** All content lives in source files and ships as plain HTML, CSS, and JS. Do not add Supabase, Backblaze, `process.env`, `.env*` files, `/api` routes, or `/admin` pages unless the user explicitly asks to change this.

## Rules

All project rules live in **`.agents/rules/`**, one file per topic, numbered 1–31:

| File | Rules | Covers |
| --- | --- | --- |
| `01-scope-and-process.md` | 1–5 | pnpm, homepage-only scope, no speculative installs, docs policy, verify before done |
| `02-static-architecture.md` | 6–10 | no DB/CMS/API/env, content in `src/content/`, feature folders and tests, images in `public/`, no secrets |
| `03-content.md` | 11–14 | `existing.md` source of truth, no invented claims, placeholders, Cyril AI attribution |
| `04-design-system.md` | 15–19 | THEME tokens, typography, split-button CTAs, distinct surfaces, reuse components |
| `05-motion.md` | 20–23 | GSAP only, reduced motion and cleanup, section-specific motion, video tools |
| `06-interaction-accessibility.md` | 24–28 | custom dialogs, portal overlays, focus, 44px targets, WCAG AA, toasts, uploads |
| `07-forms-analytics-media.md` | 29–31 | no lead API, analytics helper, image generation tool |
| `08-inactive-cms-rules.md` | — | source-template CMS/admin rules; inactive, reference only |

To add or change a rule, edit the matching file in `.agents/rules/` (or add a new numbered file and list it here, in `AGENTS.md`, and in the imports below). Do not write rules in this file.

How rules load:
- **Claude Code** reads this file and the imports below.
- **Antigravity, Gemini, Codex, Cursor** read `AGENTS.md`, which includes this file and the same rule files. Antigravity also discovers `.agents/rules/` directly.

Also read `THEME.md`, `COMPONENTS.md`, and `existing.md` before any implementation.

@.agents/rules/01-scope-and-process.md
@.agents/rules/02-static-architecture.md
@.agents/rules/03-content.md
@.agents/rules/04-design-system.md
@.agents/rules/05-motion.md
@.agents/rules/06-interaction-accessibility.md
@.agents/rules/07-forms-analytics-media.md
@THEME.md
@existing.md

## Active template setup
- Project folder: `Holistic Work/holistic-work-website/` (the website lives in this subfolder; `Holistic Work` is the parent workspace). Package name: `holistic-work-website`. Run all commands from this folder.
- Initialized from the `CMS-Initialization` template (https://github.com/Cyannimazing/CMS-Initialization), with the CMS and database layer removed. The original reference project was not modified.
- Minimal homepage template. No lead API, form backend, or analytics is implemented.
- `antigravity-build-plan.md` and `FEEDBACK-CHECKLIST.md` are inherited reference material, not current status.
- `package.json` is authoritative for runtime and dependencies.
- `next.config.mjs` uses `output: 'export'`, so `pnpm build` writes a static site to `out/` that any static host can serve.

## Project Overview
- **Business:** Template (placeholder, not yet approved; set `name` in `src/content/site.mjs`)
- **Industry / Domain / Phone / Email / Address:** TBD
- **Tenant ID / Admin login:** none (no CMS)

## Content Source of Truth
- `src/content/home.mjs`: `homeContent` with `hero`, `about`, `services`, `contact`.
- `src/content/site.mjs`: `site` settings (business name, metadata, indexability, header CTA label). `indexable` stays `false` until content is approved.
- To change copy, edit those files, run `pnpm test`, and rebuild. There is no runtime editing.

## Tech Stack
- **Framework:** Next.js 16 App Router (static export), React 19, JavaScript.
- **Data:** none; static content modules in `src/content/`.
- **Styling:** custom token-based CSS (`globals.css`, `SiteHeader.module.css`), self-hosted Geist, shared component variants; Tailwind is available for utilities.
- **Motion:** GSAP 3 with ScrollTrigger, lazy-loaded in `PageMotion`.
- **Icons:** `lucide-react` in the header; the `ui/icon.jsx` custom SVG set elsewhere.
- **Forms / Analytics / Admin / CMS:** none.

## Project structure
```
.agents/rules/    project rules (numbered files)
.agency/          agent profile + project memory
src/
  app/            layout.jsx, page.jsx, globals.css
  content/        home.mjs, site.mjs   ← edit copy here
  features/home/components/HomeContent.jsx
  components/
    site/         SiteHeader (+ .module.css), SiteFooter, BuilderCredit, Brand
    motion/       PageMotion (GSAP)
    ui/           button, typography, field, icon, modal, confirm-dialog
  assets/fonts/   self-hosted Geist (+ unused legacy Bodoni/Jost; do not use)
public/           placeholder.webp, brand/ (Cyril AI credit)
tests/            node --test content checks
```

### Adding or changing a section
1. Add the section's data to `src/content/home.mjs`.
2. Render it in `HomeContent.jsx` with the shared `Heading`, `Text`, and `Button`.
3. Give it a distinct surface and composition per `THEME.md`, and add its GSAP motion in `PageMotion.jsx` with reduced-motion handling.
4. Extend `tests/home-content.test.mjs` so the new content shape is validated.
5. If it needs a nav entry, add it to `SiteHeader` (desktop rail and mobile sheet) and to `SiteFooter`.

## Development
```bash
pnpm install
pnpm dev        # http://127.0.0.1:3000
pnpm test       # content shape checks
pnpm build      # static export to out/
pnpm start      # preview out/ locally (pnpm dlx serve)
```
Deploy the `out/` folder to any static host.
