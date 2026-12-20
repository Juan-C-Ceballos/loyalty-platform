# Branches, commits and pull requests

**English** · [Español](../../es/engineering/branching-and-prs.md)

## Branches

| Branch | Purpose | Created from | Merged into |
|---|---|---|---|
| `main` | Production. Every commit is deployable | — | — |
| `develop` | Integration, deployed to staging | `main` | `main` (release) |
| `feature/FEAT-NN-short-name` | A feature | `develop` | `develop` |
| `fix/short-name` | A bug fix | `develop` | `develop` |
| `hotfix/short-name` | Urgent production fix | `main` | `main` and `develop` |
| `docs/en/short-name` · `chore/short-name` | Docs only · tooling, deps | `develop` | `develop` |

- Lowercase, `kebab-case`, short: `feature/FEAT-03-purchase-qr`.
- No direct pushes to `main` or `develop`: everything goes through a PR.
- Short-lived branches (days, not weeks). Sync with `git merge origin/develop` before opening the PR.

## Commits
[Conventional Commits](https://www.conventionalcommits.org/) with scope: `feat(frontend): …`, `fix(backend): …`, `docs(engineering): …`, `test(e2e): …`, `chore(ci): …`.
Breaking changes: `feat(backend)!: …` plus a `BREAKING CHANGE:` line.

## Pull requests
- **Title**: a Conventional Commit (it becomes the squash commit): `feat(frontend): purchase QR screen (FEAT-03)`.
- **Body**: the template in `.github/pull_request_template.md`.
- **Size**: one feature or fix; if the diff passes ~400 lines, split it.
- **Merge**: into `develop` with **squash**; `develop` → `main` with **merge commit**.
- **To merge**: CI green, branch up to date, template checklist done, and a review (the other developer; while working alone, a self-review the next day or a Claude review with `/code-review`).

## Releases
1. PR `develop` → `main` titled `release: vX.Y.Z`.
2. Version with [SemVer](https://semver.org/): `MAJOR` breaking, `MINOR` features, `PATCH` fixes.
3. After the merge, tag `vX.Y.Z` on `main`; the changelog is generated from the commits.
