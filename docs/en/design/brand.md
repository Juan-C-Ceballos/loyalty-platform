# Brand

**English** · [Español](../../es/design/brand.md)

Visual identity of the platform. **Provisional (v0)** until the design system is defined (see `plan.md`); the product name and logo depend on Q-01. Every HTML page and every screen uses these tokens, never hard-coded values (D-14).

## Two layers

```mermaid
flowchart TD
  P["Platform brand<br/>fixed tokens: neutrals, states, typography, spacing"] --> D["Staff dashboard, review pages, documentation"]
  P --> C["Customer app"]
  T["Tenant theme<br/>logo, primary and secondary colors, dark theme on or off"] --> C
```

- **Platform brand**: the product's own look. Used as is in the staff dashboard, review pages and documentation.
- **Tenant theme**: each organization sets its logo, its primary and secondary colors and whether customers can switch to the dark theme (`docs/en/product/configuration.md`, D-24). It only overrides `--color-primary`, `--color-secondary` and their `--color-on-*` pairs in the customer app. The rest of the tokens stay fixed, so every restaurant gets a consistent, accessible app.
- A tenant color is accepted only if its contrast with its `--color-on-*` pair reaches 4.5:1 in both themes; otherwise the platform computes an adjusted variant.
- **Themes**: light by default; the dark theme is applied with `data-theme="dark"` on the root element and follows the system preference until the customer chooses.

## Tokens (v0)

```css
:root {
  /* Colors */
  --color-primary: #0F766E;      /* tenant-overridable */
  --color-on-primary: #FFFFFF;   /* tenant-overridable */
  --color-secondary: #9A3412;    /* tenant-overridable */
  --color-on-secondary: #FFFFFF; /* tenant-overridable */
  --color-text: #1F2328;
  --color-text-muted: #59636E;
  --color-bg: #FFFFFF;
  --color-surface: #F6F7F9;
  --color-border: #D0D7DE;
  --color-success: #067647;
  --color-warning: #B54708;
  --color-danger: #B42318;

  /* Typography */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.75rem;
  --line-height: 1.5;

  /* Spacing (4 px base), radius, focus */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --radius: 8px;
  --focus-ring: 0 0 0 3px rgba(15, 118, 110, 0.4);

  /* Motion */
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  --color-primary: #5EC4B6;
  --color-on-primary: #0B1F1C;
  --color-secondary: #FDBA74;
  --color-on-secondary: #1F1206;
  --color-text: #E8EAED;
  --color-text-muted: #A8B0B9;
  --color-bg: #14171A;
  --color-surface: #1E2227;
  --color-border: #3A414A;
  --color-success: #4ADE80;
  --color-warning: #FBBF24;
  --color-danger: #F87171;
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }
}
```

## Breakpoints

Mobile first: base styles target phones and these minimum widths add layout. CSS variables cannot be used in media queries, so the values are fixed here and mirrored in the frontend configuration.

| Name | Min width | Typical use |
|---|---|---|
| `sm` | 640 px | Large phones |
| `md` | 768 px | Tablets: staff dashboard starts here |
| `lg` | 1024 px | Laptops |
| `xl` | 1280 px | Desktops |

## Rules
- **Accessibility**: WCAG 2.2 AA. Text contrast at least 4.5:1, touch targets at least 44 × 44 px, visible focus, never color alone to convey a state.
- **Mobile first**: the customer app and the review pages are designed for a phone and then widened.
- **Tone**: impersonal and formal (D-11).
- **Motion**: only `transform` and `opacity`, with the motion tokens; durations drop to zero with `prefers-reduced-motion` (D-15).
- **Loading**: skeletons with the final layout, never a blank screen or a lone spinner (D-15).
- **Icons**: one outline icon set (chosen in the design system); no emoji as icons.
- **Diagrams**: Mermaid with its default theme (D-12).
