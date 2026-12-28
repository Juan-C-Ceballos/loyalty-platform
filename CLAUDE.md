# CLAUDE.md

A licensable loyalty (points program) platform for restaurants, franchises and restaurant groups. First market: Norway.

## Who is working
Each copy of the repository has a role, `product` or `developer`, set in `CLAUDE.local.md` (not in git; `docs/en/engineering/collaborator-roles.md`). **If no role is loaded, ask before changing any file and run the `set-role` skill.** With the role `product`, `.claude/roles/product.md` applies: plain language, no code changes.

## Start of every session
1. Read `docs/en/plan.md` (current phase and next steps). Then read only the docs the task needs; `docs/en/README.md` is the index.
2. In discovery, work from `docs/en/discovery/`. Don't write application code until the MVP requirements are `agreed`.
3. Check `docs/en/decisions.md` before deciding anything.
4. Work on a branch per task (`docs/en/engineering/branching-and-prs.md`), never directly on `develop` or `main`.

## Reading context efficiently
- **Read `docs/en/` for context.** `docs/es/` is a mirror: open it only to edit it.
- Use `docs/en/glossary.md` for every term, in docs, code and translations.
- Never read `design/prototype/*.html` (1.5 MB bundle, blocked in `.claude/settings.json`); `docs/en/design/prototype.md` describes it.
- Search by ID (`REQ-`, `Q-`, `D-`, `FEAT-`) instead of reading whole folders.
- In the build phase, `frontend/CLAUDE.md` and `backend/CLAUDE.md` hold the rules of each part and load only when working there.

## Rules
- **English everywhere** in code, database and file names. User-facing text never hard-coded: always i18n, written in `en`, `nb`, `es` and `it` with each feature (`docs/en/architecture/i18n.md`).
- **Bilingual docs**: documentation lives in two mirror folders, `docs/en/` (English, source of truth) and `docs/es/` (neutral Spanish), with the same subfolders and file names. Each file links to its counterpart below its title. **Whenever you create, change, move or delete a doc, do the same in both folders in the same commit.** If they disagree, English wins. Identifiers, paths and code stay in English in both. English only: `README.md` (root), `CHANGELOG.md`, `CLAUDE.md`, `.claude/`, the short READMEs inside code/design folders, `.github/`, `LICENSE`. Spanish only: `docs/reviews/*.html`.
- **Generic product**: docs and code never depend on a specific customer. Anything that varies is configuration (`docs/en/product/configuration.md`).
- **Multi-tenant**: every business table has `organization_id`; no data crosses organizations.
- **Points ledger**: `points_transaction` is insert-only; balance = sum of transactions.
- **Single-use QR codes**, and the customer never sends amounts or points.
- **Idempotent writes** (D-21): every operation that moves points can be retried without effect.
- **Denied by default** (D-18): every endpoint requires an explicit permission; sign-in through an OpenID Connect provider (D-17).
- **OpenAPI contract** (D-20): types, client, validation schemas and the Postman collection are generated from `openapi.yaml`, never written twice.
- **Test data factories** (D-26) in every kind of test.
- **GDPR**: only the personal data we need; customers can export and delete it.
- Keep docs short.
- **Interface quality** (D-15): responsive with the brand breakpoints, smooth motion with `prefers-reduced-motion`, skeleton loading, empty and error states.
- **Navigation** (D-31): collapsible sidebar on every web panel; bottom navigation with central scan button on phones. Customer app takes the active wallet's theme (D-32).
- **Brand tokens only** (D-14): every HTML page and screen uses the tokens of `docs/en/design/brand.md` (apply the `brand` skill).
- **Diagrams only in Mermaid** (D-12), inside the doc they belong to, in both languages. No Excalidraw, draw.io or image files for diagrams.
- **Impersonal, formal tone** in the app and the docs, in every language (D-11): no casual expressions, slang, contractions or regional forms (no voseo); impersonal constructions instead of addressing the reader.

## Workflow
- New idea → `notes/`. Undecided → `discovery/open-questions.md`. Decided → `decisions.md`. What the system does → `discovery/requirements.md` (all under `docs/en/` and `docs/es/`).
- Repeatable flows are skills in `.claude/skills/`: `/new-feature`, `/new-decision`, `/close-session`, `/review-page`, `/brand`, `/set-role`, `/save-work`. Follow them instead of improvising.
- After any doc change, run `python scripts/check-docs.py` (CI runs it too).
- PR titles are Conventional Commits (checked by `pr-title`); they become `CHANGELOG.md`, which is generated at release time and never edited by hand (D-16).
- Branches, PRs, CI/CD, tests and security: follow `docs/en/engineering/`. Every bug fix comes with a test.
- Never commit secrets or real customer data.
- **No AI attribution**: never add `Co-Authored-By: Claude …` to commits nor "Generated with Claude Code" to PRs. Also enforced by `attribution` in `.claude/settings.json`.
