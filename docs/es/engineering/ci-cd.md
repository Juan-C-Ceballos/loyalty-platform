# CI/CD

[English](../../en/engineering/ci-cd.md) · **Español**

GitHub Actions. Workflows en `.github/workflows/`, que se crean en la fase de build. Hosting pendiente de Q-03 (UE/EEE).

## Entornos

| Entorno | Branch | Base de datos | Deploy |
|---|---|---|---|
| Local | cualquiera | PostgreSQL 17 en Docker (D-09), datos falsos de las factories | manual |
| CI | cada PR | PostgreSQL temporal por ejecución (Testcontainers), descartado | — |
| Preview | cada PR (solo frontend) | staging | automático |
| Staging | `develop` | staging (solo datos falsos) | automático al mergear |
| Producción | `main` | producción | automático al mergear, **después de aprobación manual** (GitHub environment) |

## Pipeline

```mermaid
flowchart LR
  A[PR abierto / actualizado] --> B[Lint + typecheck]
  B --> C[Tests unitarios]
  C --> D[Tests de integración]
  D --> E[Build]
  E --> F[E2E smoke]
  F --> G{Merge}
  G -->|develop| H[Deploy a staging] --> I[Regresión E2E completa en staging]
  G -->|main| J[Aprobación] --> K[Migraciones de DB] --> L[Deploy a producción] --> M[Smoke en producción]
```

| Job | Se ejecuta en | Bloquea el merge |
|---|---|---|
| `pr-title` — el título del pull request es un Conventional Commit (`scripts/check-pr-title.py`) | cada PR | sí |
| `docs` — espejo `docs/en` ↔ `docs/es`, línea de cambio de idioma, links (`scripts/check-docs.py`) | cada PR y push | sí |
| `frontend` — lint, typecheck, tests unitarios, chequeo de claves i18n, build | cada PR y push | sí |
| `backend` — build, tests unitarios y de integración | cada PR y push | sí |
| `e2e-smoke` — flujos críticos | cada PR | sí |
| `e2e-regression` — suite de UI completa | después del deploy a staging, nightly, antes de cada release | bloquea el release |
| `api-contract` — `openapi.yaml` actualizado y el cliente generado compila (D-20) | cada PR (fase de build) | sí |
| `api-tests` — tests de contrato de Postman con Newman contra staging (D-20) | después del deploy a staging | bloquea el release |
| `security` — auditoría de dependencias, CodeQL, secret scanning | cada PR + semanal | sí para high/critical |

Solo se ejecutan los jobs de la parte que cambió (filtros `paths`), salvo antes de un release, cuando se ejecuta todo.

## Reglas de deploy
- **Migraciones**: versionadas (Flyway si Q-02 es Spring Boot), solo hacia adelante, nunca se editan después del merge, compatibles con la versión anterior de la app (expand → migrate → contract).
- **Orden**: primero las migraciones, después el backend, después el frontend.
- **Rollback**: se vuelve a deployar el tag anterior. Las migraciones no se revierten: se corrige hacia adelante con una nueva.
- **Secrets**: solo en los secrets de GitHub environment y del proveedor de hosting. Nunca en el repo. La base de datos se elige con `DB_URL`, `DB_USER`, `DB_PASSWORD` (D-09).
- **Sin releases los viernes** a producción, salvo que sea un hotfix.
