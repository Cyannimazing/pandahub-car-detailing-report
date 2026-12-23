---
trigger: always_on
description: Scope and process rules for Holistic Work (pnpm, homepage-only scope, no speculative installs, docs policy, verification).
---

# Scope and process

1. Use pnpm for all dependency and script commands. Never use npm or yarn to install packages.
2. Only the homepage is built. Home, Services, About, and Contact are anchors on the same page. Keep to the starter scope until the user asks to expand it.
3. Do not install dependencies speculatively (including Remotion or HyperFrames). Add a package only when a requested feature needs it.
4. Keep the eight root Markdown documentation files (`CLAUDE.md`, `README.md`, `THEME.md`, `COMPONENTS.md`, `existing.md`, `FEEDBACK-CHECKLIST.md`, `GEMINI_IMAGE_API.md`, `antigravity-build-plan.md`). Extend them instead of adding new documentation files. Rules live only in `.agents/rules/`. `AGENTS.md` is a loader that holds includes only.
5. Run `pnpm test` and `pnpm build` before reporting work complete.
