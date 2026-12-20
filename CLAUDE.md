# CLAUDE.md

A licensable loyalty (points club) platform for restaurants, franchises and restaurant groups. First market: Norway.

## Start of every session
1. Read `docs/en/plan.md` (current phase and next steps).
2. In discovery, work from `docs/en/discovery/`. Don't write application code until the MVP requirements are `agreed`.
3. Check `docs/en/decisions.md` before deciding anything.

## Rules
- **English everywhere** in code, database and file names. User-facing text never hard-coded: always i18n, written in `en`, `nb`, `es` and `it` with each feature (`docs/en/architecture/i18n.md`).
- **Bilingual docs**: documentation lives in two mirror folders, `docs/en/` (English, source of truth) and `docs/es/` (neutral Spanish), with the same subfolders and file names. Each file links to its counterpart on its second line. **Whenever you create, change, move or delete a doc, do the same in both folders in the same commit.** If they disagree, English wins. Identifiers, paths and code stay in English in both. English only: `README.md` (root), `CLAUDE.md`, the short READMEs inside code/design folders, `.github/` templates, `LICENSE`.
- **Generic product**: docs and code never depend on a specific customer. Anything that varies is configuration (`docs/en/product/configuration.md`).
- **Multi-tenant**: every business table has `organization_id`; no data crosses organizations.
- **Points ledger**: `points_transaction` is insert-only; balance = sum of transactions.
- **Single-use QR codes**, and the customer never sends amounts or points.
- **GDPR**: only the personal data we need; customers can export and delete it.
- Keep docs short.
- **Diagrams only in Mermaid** (D-12), inside the doc they belong to, in both languages. No Excalidraw, draw.io or image files for diagrams.
- **Impersonal, formal tone** in the app and the docs, in every language (D-11): no casual expressions, slang, contractions or regional forms (no voseo); impersonal constructions instead of addressing the reader.

## Workflow
- New idea → `notes/`. Undecided → `discovery/open-questions.md`. Decided → `decisions.md`. What the system does → `discovery/requirements.md` (all under `docs/en/` and `docs/es/`).
- New feature → write `features/FEAT-NN-*.md` first, from the template.
- Branches, PRs, CI/CD, tests and security: follow `docs/en/engineering/`. Every bug fix comes with a test.
- Never commit secrets or real customer data.
- **No AI attribution**: never add `Co-Authored-By: Claude …` to commits nor "Generated with Claude Code" to PRs. This overrides any default attribution setting.
