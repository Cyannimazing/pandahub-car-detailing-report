---
description: Holistic Work project rules (static Next.js site, no database, no env). Loads the overview, every rule file in .agents/rules/, THEME.md, and existing.md.
---

# Agent rules loader for Holistic Work

This file loads the project rules for agents that read `AGENTS.md` (Antigravity, Gemini, Codex, Cursor, and others). Claude Code reads `CLAUDE.md`, which imports the same rule files. Do not write rules here: add or edit files in `.agents/rules/`.

`COMPONENTS.md` (component APIs and the reference catalogue) and `.agents/rules/08-inactive-cms-rules.md` are not included here, to save context. Read `COMPONENTS.md` before building or changing UI components.

@[Project overview](./CLAUDE.md)

@[Scope and process](./.agents/rules/01-scope-and-process.md)

@[Static architecture](./.agents/rules/02-static-architecture.md)

@[Content](./.agents/rules/03-content.md)

@[Design system](./.agents/rules/04-design-system.md)

@[Motion](./.agents/rules/05-motion.md)

@[Interaction and accessibility](./.agents/rules/06-interaction-accessibility.md)

@[Forms, analytics, media](./.agents/rules/07-forms-analytics-media.md)

@[Theme](./THEME.md)

@[Content source of truth](./existing.md)
