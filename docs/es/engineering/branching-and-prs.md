# Branches, commits y pull requests

[English](../../en/engineering/branching-and-prs.md) · **Español**

## Branches

| Branch | Propósito | Se crea desde | Se mergea en |
|---|---|---|---|
| `main` | Producción. Cada commit se puede deployar | — | — |
| `develop` | Integración, deployado en staging | `main` | `main` (release) |
| `feature/FEAT-NN-short-name` | Una feature | `develop` | `develop` |
| `fix/short-name` | Un bug fix | `develop` | `develop` |
| `release/vX.Y.Z` | Preparación de la release: changelog | `develop` | `main` |
| `hotfix/short-name` | Fix urgente en producción | `main` | `main` y `develop` |
| `docs/es/short-name` · `chore/short-name` | Solo docs · tooling, dependencias | `develop` | `develop` |

- En minúsculas, `kebab-case`, cortos: `feature/FEAT-03-purchase-qr`.
- No se permite push directo a `main` ni a `develop`: todo pasa por un PR.
- Branches de vida corta (días, no semanas). Se sincroniza con `git merge origin/develop` antes de abrir el PR.

## Commits
[Conventional Commits](https://www.conventionalcommits.org/) con scope: `feat(frontend): …`, `fix(backend): …`, `docs(engineering): …`, `test(e2e): …`, `chore(ci): …`.
Breaking changes: `feat(backend)!: …` más una línea `BREAKING CHANGE:`.

## Pull requests
- **Título**: un Conventional Commit (se convierte en el commit del squash y en una línea del changelog): `feat(frontend): purchase QR screen (FEAT-03)`. Tipos: `feat`, `fix`, `docs`, `chore`, `test`, `refactor`, `perf`, `build`, `ci`, `release`; sin punto final. Lo valida el check obligatorio `pr-title` (`scripts/check-pr-title.py`).
- **Cuerpo**: el template de `.github/pull_request_template.md`.
- **Tamaño**: una feature o un fix; si el diff supera las ~400 líneas, se divide.
- **Merge**: a `develop` con **squash**; `develop` → `main` con **merge commit**.
- **Para mergear**: CI en verde, branch al día, checklist del template completo y una review (el otro developer; mientras haya un solo developer, una self-review al día siguiente o una review de Claude con `/code-review`).

## Releases
1. PR `develop` → `main` con título `release: vX.Y.Z`.
2. Versionar con [SemVer](https://semver.org/): `MAJOR` breaking, `MINOR` features, `PATCH` fixes.
3. Antes de abrirlo, en una rama `release/vX.Y.Z` creada desde `develop`, generar el changelog: `npx git-cliff --tag vX.Y.Z -o CHANGELOG.md`, revisarlo y commitearlo (D-16).
4. Después del merge, tag `vX.Y.Z` en `main`.
