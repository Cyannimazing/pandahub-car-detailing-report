---
trigger: always_on
description: Interaction and accessibility rules for Holistic Work. Custom dialogs only, portal overlays, focus handling, 44px targets, WCAG 2.1 AA.
---

# Interaction and accessibility

24. Never use browser `alert()`, `confirm()`, or `prompt()`. Use custom styled dialogs: `ui/modal.jsx`, and `ConfirmProvider`/`useConfirm` from `ui/confirm-dialog.jsx`. Mount `ConfirmProvider` in `layout.jsx` when it is first needed.
25. Overlays portal to `document.body` and cover the full viewport from `top:0`, above the fixed header. They trap focus, close on Escape, and restore focus when closed. Destructive actions need an explicit custom confirmation.
26. Preserve semantic HTML, visible keyboard focus, and touch targets of at least 44px. Target WCAG 2.1 AA.
27. Non-blocking feedback (toasts and errors) must be custom styled. The reference used Sonner; install it with pnpm only when a toast is first needed.
28. Any file input keeps the operating-system file picker behind a custom styled upload control.
