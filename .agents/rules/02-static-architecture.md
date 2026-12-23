---
trigger: always_on
description: Static architecture rules for Holistic Work. No database, CMS, admin, API, or env. Content in src/content/. Static export.
---

# Static architecture (replaces the source template's CMS rules)

6. No database, CMS, admin, auth, API routes, server actions, middleware, or `process.env`. No `.env*` files. The site must stay compatible with `output: 'export'` in `next.config.mjs`.
7. All public copy lives in `src/content/` (`home.mjs`, `site.mjs`). Components receive content as props. Never hardcode business copy in components.
8. Scale through feature folders (`src/features/<feature>/`), pure content modules, content-shape tests in `tests/`, and thin pages in `src/app/`. Every new content shape gets a test assertion.
9. Images are static files in `public/` (prefer `.webp`), referenced by root-relative paths such as `/images/hero.webp`. Every image needs meaningful alt text.
10. No secrets anywhere in the repository, because a static site ships every value to the browser. Only public identifiers are allowed, for example a future analytics measurement ID in `src/content/site.mjs`.
