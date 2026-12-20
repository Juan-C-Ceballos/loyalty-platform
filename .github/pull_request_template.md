## Scope

<!-- Feature (FEAT-NN), requirements (REQ-NN) or bug this PR covers. -->
FEAT-

## What changes

- 

## How it was tested

- [ ] Unit tests
- [ ] Integration tests (if the backend or database changed)
- [ ] E2E tests added or updated (if a user flow changed)
- [ ] Manually in: `en` / `nb` / `es` / `it` · mobile / desktop

## Checklist

- [ ] Branch and title follow `docs/en/engineering/branching-and-prs.md`.
- [ ] Feature doc (`docs/en/features/`, `docs/es/features/`) up to date.
- [ ] **Docs**: every changed doc updated in both `docs/en/` and `docs/es/`.
- [ ] **i18n**: no hard-coded user-facing text; every new key exists in `en`, `nb`, `es` and `it`, in an impersonal, formal tone (D-11).
- [ ] **Multi-tenancy**: new business tables have `organization_id`, with isolation tests.
- [ ] **Points**: `points_transaction` is never updated or deleted; the customer never sends amounts or points.
- [ ] **Security**: permissions checked on the server; no new personal data without a recorded reason; no secrets in the diff.
- [ ] **Migrations**: new files only, backward-compatible.
