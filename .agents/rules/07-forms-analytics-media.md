---
trigger: always_on
description: Forms, analytics, and media rules for Holistic Work. No lead API, analytics only through one helper, the image-generation tool stays outside the project.
---

# Forms, analytics, and media

29. There is no lead form or lead API, and a static site cannot receive submissions. If a form is requested, propose an approved third-party endpoint or `mailto:`/`tel:` links and confirm with the user first. Never hardcode a receiving system without approval.
30. Analytics are not installed. If added, route every call through one `@/lib/analytics` helper (never call `window.gtag` or `window.fbq` directly), wire it on CTAs, navigation, and contact links, and keep only public IDs in `src/content/site.mjs`.
31. Image generation is an optional developer tool (see `GEMINI_IMAGE_API.md`). If a `scripts/generate-images.js` is created, keep exactly one and edit its `IMAGES` array instead of re-creating it. The API key stays in the developer's shell, never in the project. Save outputs as `.webp` under `public/images/`.
