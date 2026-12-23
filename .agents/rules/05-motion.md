---
trigger: always_on
description: Motion rules for Holistic Work. GSAP only, reduced-motion support and cleanup, section-specific choreography, video tools only on request.
---

# Motion

20. GSAP is the only website motion engine. Extend `PageMotion` and `SiteHeader`. Never load a second engine to animate the same properties.
21. Every animation respects `prefers-reduced-motion`, cleans up GSAP contexts and triggers on unmount, and leaves the pre-rendered content visible before JavaScript runs.
22. Use section-specific motion and timings from `THEME.md`. Do not give every section the same entrance or add continuous decorative loops.
23. Use Remotion or HyperFrames only for requested video work, following the same design system.
