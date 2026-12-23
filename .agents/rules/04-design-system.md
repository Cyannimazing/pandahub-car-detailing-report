---
trigger: always_on
description: Design system rules for Holistic Work. THEME.md tokens, shared typography and buttons, distinct section surfaces, reuse COMPONENTS.md.
---

# Design system

15. Follow the `THEME.md` palette, typography, spacing, radius, and motion. Use the `.llr-theme` tokens from `src/app/globals.css`. Do not hardcode new brand colors in components.
16. No browser-default finished controls, generic UI-kit skin, or arbitrary heading sizes. Use the shared `Heading` and `Text` components.
17. Keep prominent CTAs in the shared white or transparent split-button system (`Button` variants `solid`, `outline`, `light`) and use `ButtonContent` for CTA content.
18. Public surfaces keep the reference editorial style. Adjacent sections must use distinct surfaces and compositions within `THEME.md`.
19. Follow the shared component APIs in `COMPONENTS.md`. Never re-invent a component that already exists: import and compose it. The optional catalogue is not installed, so check `package.json` and the real source paths before using any catalogue component.
