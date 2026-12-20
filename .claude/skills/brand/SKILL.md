---
name: brand
description: Apply the platform brand to anything visual (HTML pages, review pages, mockups, UI components, the future app). Use before writing or restyling any HTML, CSS or screen.
---

# Apply the brand

1. Read `docs/en/design/brand.md`. When the design system exists, read it too; it takes precedence over the v0 tokens.
2. Copy the `:root` tokens block as is into the page or component styles. Use only `var(--…)` tokens: no hard-coded colors, font sizes, spacing or radii.
3. Decide the layer:
   - Staff dashboard, review pages, docs: platform brand only.
   - Customer app: platform brand plus the tenant theme, which may override only `--color-primary`, `--color-secondary` and their `--color-on-*` pairs.
   - Every screen must work in the light and the dark theme (`[data-theme="dark"]`, D-24).
4. Check before finishing:
   - Text contrast at least 4.5:1 (also for any tenant color used in examples).
   - Touch targets at least 44 × 44 px, visible focus (`--focus-ring`), states not conveyed by color alone.
   - Readable on a 375 px wide screen first.
   - Impersonal, formal text (D-11); user-facing app text through i18n.
   - No emoji as icons.
5. If something is needed that the tokens do not cover, do not invent a value: note it as an open point for the design system in `docs/en/discovery/open-questions.md` and `docs/es/discovery/open-questions.md`.
