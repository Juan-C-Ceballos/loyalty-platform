# CI/CD

**English** · [Español](../../es/engineering/ci-cd.md)

GitHub Actions. Workflows in `.github/workflows/`, created in the build phase. Hosting pending Q-03 (EU/EEA).

## Environments

| Environment | Branch | Database | Deploy |
|---|---|---|---|
| Local | any | PostgreSQL 17 in Docker (D-09), fake data from factories | manual |
| CI | each PR | Temporary PostgreSQL per run (Testcontainers), discarded | — |
| Preview | each PR (frontend only) | staging | automatic |
| Staging | `develop` | staging (fake data only) | automatic on merge |
| Production | `main` | production | automatic on merge, **after manual approval** (GitHub environment) |

## Pipeline

```mermaid
flowchart LR
  A[PR opened / updated] --> B[Lint + typecheck]
  B --> C[Unit tests]
  C --> D[Integration tests]
  D --> E[Build]
  E --> F[E2E smoke]
  F --> G{Merge}
  G -->|develop| H[Deploy staging] --> I[Full E2E regression on staging]
  G -->|main| J[Approval] --> K[DB migrations] --> L[Deploy production] --> M[Smoke on production]
```

| Job | Runs on | Blocks merge |
|---|---|---|
| `pr-title` — pull request title is a Conventional Commit (`scripts/check-pr-title.py`) | every PR | yes |
| `docs` — mirror `docs/en` ↔ `docs/es`, language switch lines, links (`scripts/check-docs.py`) | every PR and push | yes |
| `frontend` — lint, typecheck, unit tests, i18n keys check, build | every PR and push | yes |
| `backend` — build, unit and integration tests | every PR and push | yes |
| `e2e-smoke` — critical flows | every PR | yes |
| `e2e-regression` — full UI suite | after deploy to staging, nightly, before each release | blocks the release |
| `api-contract` — `openapi.yaml` up to date and generated client compiles (D-20) | every PR (build phase) | yes |
| `api-tests` — Postman contract tests with Newman against staging (D-20) | after deploy to staging | blocks the release |
| `security` — dependency audit, CodeQL, secret scanning | every PR + weekly | yes for high/critical |

Only jobs for the changed part run (`paths` filters), except before a release, when everything runs.

## Deployment rules
- **Migrations**: versioned (Flyway if Q-02 is Spring Boot), forward-only, never edited after merging, backward-compatible with the previous app version (expand → migrate → contract).
- **Order**: migrations first, then backend, then frontend.
- **Rollback**: redeploy the previous tag. Migrations are not rolled back: fix forward with a new one.
- **Secrets**: only in GitHub environment secrets and the hosting provider. Never in the repo. The database is chosen with `DB_URL`, `DB_USER`, `DB_PASSWORD` (D-09).
- **No Friday releases** to production unless it is a hotfix.
