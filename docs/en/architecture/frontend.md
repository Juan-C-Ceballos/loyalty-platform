# Frontend

**English** · [Español](../../es/architecture/frontend.md)

Web app in React + Vite + TypeScript + Tailwind, translated with react-i18next (`en`, `nb`, `es`, `it`). One app with two areas:

- `/` customer PWA (installable on the phone).
- `/dashboard` location and organization dashboard.

Created in the build phase (see `docs/en/plan.md`). Suggested layout, based on the L&S project:

```
src/
  pages/        one screen per route (PascalCase, `Page` suffix)
  components/   reusable components
  services/     the only layer that calls the API
  lib/          pure utilities (formatting with Intl, etc.)
  locales/
    en/         common.json, customer.json, dashboard.json, errors.json
    nb/ es/ it/  same files, same keys
```

Pages only consume services, and no component contains user-facing text outside `t()`.

- **API client and validation**: generated from `openapi.yaml` (D-20) into `src/api/`; forms reuse the generated validation schemas, never hand-written copies.
- **Themes**: light and dark with the brand tokens (D-24).
- **Tests**: Vitest, Testing Library and Playwright, with data factories in `src/test/factories/` (D-26).
