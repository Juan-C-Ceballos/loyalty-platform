# Brand

**English** · [Español](../../es/design/brand.md)

Visual identity of the platform. **Provisional (v0.1, D-30: warm neutrals, large radii, shadows and transaction colors)** until the design system is defined (see `plan.md`); the product name and logo depend on Q-01. Every HTML page and every screen uses these tokens, never hard-coded values (D-14).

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
- **Active wallet theme** (D-32): in the customer app, the theme of the organization that owns the active wallet applies; the background takes a subtle tint of its primary color (`color-mix`), so switching wallets visibly changes the app.
- **Themes**: light by default; the dark theme is applied with `data-theme="dark"` on the root element and follows the system preference until the customer chooses.

## Tokens (v0.1)

```css
:root {
  /* Colors */
  --color-primary: #4A6741;      /* tenant-overridable */
  --color-on-primary: #FFFFFF;   /* tenant-overridable */
  --color-secondary: #A8431F;    /* tenant-overridable */
  --color-on-secondary: #FFFFFF; /* tenant-overridable */
  --color-text: #2A2420;
  --color-text-muted: #6B6058;
  --color-bg: #FFFDFA;
  --color-surface: #F6F1EA;
  --color-border: #E2D8CC;
  --color-success: #1F7A4D;
  --color-warning: #A15C07;
  --color-danger: #B42318;

  /* Points transaction types (D-30): always shown with an icon and a label too */
  --color-earn: #1F7A4D;
  --color-redeem: #6D4AB8;
  --color-expire: #756A60;
  --color-adjust: #2F5FA7;

  /* Typography */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.75rem;
  --line-height: 1.5;

  /* Spacing (4 px base), radius, elevation, focus */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --radius: 8px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --shadow-1: 0 1px 3px rgba(42, 36, 32, 0.08);
  --shadow-2: 0 8px 24px rgba(42, 36, 32, 0.12);
  --focus-ring: 0 0 0 3px rgba(74, 103, 65, 0.4);

  /* Motion */
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  --color-primary: #A9C79B;
  --color-on-primary: #15210F;
  --color-secondary: #F2A07B;
  --color-on-secondary: #2B1207;
  --color-text: #F2ECE4;
  --color-text-muted: #B8AEA3;
  --color-bg: #1A1714;
  --color-surface: #24201C;
  --color-border: #3D362F;
  --color-success: #6FD39B;
  --color-warning: #F2C14E;
  --color-danger: #F38B7E;
  --color-earn: #6FD39B;
  --color-redeem: #B9A2F0;
  --color-expire: #B8AEA3;
  --color-adjust: #8FB4EE;
  --shadow-1: 0 1px 3px rgba(0, 0, 0, 0.4);
  --shadow-2: 0 8px 24px rgba(0, 0, 0, 0.5);
  --focus-ring: 0 0 0 3px rgba(169, 199, 155, 0.5);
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
- **Points transactions**: each type has its own color, icon and label (earn, redeem, expire, adjust); tinted backgrounds are derived with `color-mix`, never new hex values (D-30).
- **Scrollbars**: thin, using `--color-primary` on a transparent track, so they follow the organization's theme (D-30).
- **Navigation** (D-31): every web panel uses a collapsible sidebar (full labels or icons only, the choice is remembered); the customer app uses a bottom navigation with a central scan button on phones and the collapsible sidebar from `md`.
- **Wallets** (D-32): shown as stacked cards; the active one is in front and the others peek behind it; switching moves the next card forward with a short transition.
