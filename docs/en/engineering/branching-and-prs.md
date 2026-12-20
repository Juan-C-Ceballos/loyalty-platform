# Branches, commits and pull requests

**English** · [Español](../../es/engineering/branching-and-prs.md)

## Branches

| Branch | Purpose | Created from | Merged into |
|---|---|---|---|
| `main` | Production. Every commit is deployable | — | — |
| `develop` | Integration, deployed to staging | `main` | `main` (release) |
| `feature/FEAT-NN-short-name` | A feature | `develop` | `develop` |
| `fix/short-name` | A bug fix | `develop` | `develop` |
| `release/vX.Y.Z` | Release preparation: changelog | `develop` | `main` |
| `hotfix/short-name` | Urgent production fix | `main` | `main` and `develop` |
| `docs/en/short-name` · `chore/short-name` | Docs only · tooling, deps | `develop` | `develop` |

- Lowercase, `kebab-case`, short: `feature/FEAT-03-purchase-qr`.
- No direct pushes to `main` or `develop`: everything goes through a PR.
- Short-lived branches (days, not weeks). Sync with `git merge origin/develop` before opening the PR.

## Commits
[Conventional Commits](https://www.conventionalcommits.org/) with scope: `feat(frontend): …`, `fix(backend): …`, `docs(engineering): …`, `test(e2e): …`, `chore(ci): …`.
Breaking changes: `feat(backend)!: …` plus a `BREAKING CHANGE:` line.

## Pull requests
- **Title**: a Conventional Commit (it becomes the squash commit and a changelog line): `feat(frontend): purchase QR screen (FEAT-03)`. Types: `feat`, `fix`, `docs`, `chore`, `test`, `refactor`, `perf`, `build`, `ci`, `release`; no final period. The required `pr-title` check validates it (`scripts/check-pr-title.py`).
- **Body**: the template in `.github/pull_request_template.md`.
- **Size**: one feature or fix; if the diff passes ~400 lines, split it.
- **Merge**: into `develop` with **squash**; `develop` → `main` with **merge commit**.
- **To merge**: CI green, branch up to date, template checklist done, and a review (the other developer; while working alone, a self-review the next day or a Claude review with `/code-review`).

## Releases
1. PR `develop` → `main` titled `release: vX.Y.Z`.
2. Version with [SemVer](https://semver.org/): `MAJOR` breaking, `MINOR` features, `PATCH` fixes.
3. Before opening it, on a `release/vX.Y.Z` branch from `develop`, generate the changelog: `npx git-cliff --tag vX.Y.Z -o CHANGELOG.md`, review it and commit it (D-16).
4. After the merge, tag `vX.Y.Z` on `main`.
