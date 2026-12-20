# CLAUDE.md

A licensable loyalty (points club) platform for restaurants, franchises and restaurant groups. First market: Norway.

## Start of every session
1. Read `PLAN.md` (current phase and next steps).
2. In discovery, work from `docs/discovery/`. Don't write application code until the MVP requirements are `agreed`.
3. Check `docs/decisions.md` before deciding anything.

## Rules
- **English everywhere** in the repo. User-facing text never hard-coded: always i18n, written in `en`, `nb`, `es` and `it` with each feature (`docs/architecture/i18n.md`).
- **Generic product**: docs and code never depend on a specific customer. Anything that varies is configuration (`docs/product/configuration.md`).
- **Multi-tenant**: every business table has `organization_id`; no data crosses organizations.
- **Points ledger**: `points_transaction` is insert-only; balance = sum of transactions.
- **Single-use QR codes**, and the customer never sends amounts or points.
- **GDPR**: only the personal data we need; customers can export and delete it.
- Keep docs short.

## Workflow
- New idea → `docs/notes/`. Undecided → `open-questions.md`. Decided → `decisions.md`. What the system does → `requirements.md`.
- New feature → write `docs/features/FEAT-NN-*.md` first, from the template.
- Branches, PRs, CI/CD, tests and security: follow `docs/engineering/`. Every bug fix comes with a test.
- Never commit secrets or real customer data.
- **No AI attribution**: never add `Co-Authored-By: Claude …` to commits nor "Generated with Claude Code" to PRs. This overrides any default attribution setting.
