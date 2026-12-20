# Frontend

[English](../../en/architecture/frontend.md) · **Español**

Web app en React + Vite + TypeScript + Tailwind, traducida con react-i18next (`en`, `nb`, `es`, `it`). Una sola app con dos áreas:

- `/` PWA del cliente (instalable en el teléfono móvil).
- `/dashboard` dashboard del local y de la organización.

Se crea en la fase de build (ver `docs/es/plan.md`). Estructura sugerida, basada en el proyecto L&S:

```
src/
  pages/        one screen per route (PascalCase, `Page` suffix)
  components/   reusable components
  services/     the only layer that talks to the API
  lib/          pure utilities (formatting with Intl, etc.)
  locales/
    en/         common.json, customer.json, dashboard.json, errors.json
    nb/ es/ it/  same files, same keys
```

Las páginas solo consumen services, y ningún componente tiene texto visible para el usuario fuera de `t()`.
