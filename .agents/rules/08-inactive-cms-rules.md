---
trigger: model_decision
description: Inactive CMS/admin rules from the source template. Read only if the user asks to add a database, CMS, admin area, uploads, or environment variables.
---

# Inactive rules (source-template CMS)

These rules are intentionally inactive because the systems they govern were removed to make the site static. If the user explicitly asks to bring back a CMS, restore these rules, and the code, from https://github.com/Cyannimazing/CMS-Initialization. Then update `02-static-architecture.md`.

- Section-level `EditableSection` contract (title, pageSlug, sectionKey, data, fields) with tenant-scoped persistence. Never accept a tenant ID from a client mutation.
- Feature repositories, pure validators, server-only proxy transport, and thin HTTP routes.
- Admin: after login, redirect to the website, not the dashboard. A separate admin toolbar offers Edit Mode, Admin Panel, and Logout. All content and image editing happens in section edit sidebars. No standalone Homepage or Media library admin pages. The admin has a persistent sidebar, top navigation, active state, and mobile navigation, with protected routes in `src/app/admin/(workspace)`. The dashboard preview renders the real styled site, with no admin controls inside the frame. The admin uses the same palette and Geist for dense UI hierarchy.
- Admin motion: .28s editor entrance. Media library overlays stay inside the section editing workflow.
- Supabase (`cms_tenants`, `cms_page_content`) with a server-only service-role key. Never prefix secrets with `NEXT_PUBLIC_`.
- Backblaze B2 CDN uploads (`scripts/upload-media.mjs`), scoped to the tenant's folder. B2 authorization never reaches the browser.
- `.env.example` with placeholders only. Local credentials stay in the ignored `.env.local`.
