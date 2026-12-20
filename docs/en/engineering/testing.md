# Testing

**English** · [Español](../../es/engineering/testing.md)

| Level | What it covers | Frontend | Backend | Where it runs |
|---|---|---|---|---|
| **Unit** | Pure logic: points calculation, formatting, validation, components in isolation | Vitest + Testing Library | JUnit 5 + Mockito | every PR |
| **Integration** | API + real database: endpoints, transactions, migrations, tenant isolation | — | Spring Boot Test + Testcontainers (PostgreSQL) | every PR |
| **UI / end-to-end** | Real browser against the full app | Playwright | — | smoke on every PR; full suite on staging |
| **Regression** | The whole E2E suite + all of the above | | | after deploy to staging, nightly, before release |

(Backend tools assume Spring Boot, Q-02.)

## Rules
- Tests next to the code (`*.test.ts(x)`; `src/test/java/...`). E2E tests in `e2e/`.
- Every bug fix comes with a test that fails without the fix: this is how the regression suite grows.
- Every feature lists its test cases in its feature doc (`docs/en/features/`), and each case is covered at some level.
- **Mandatory tests**, whatever the feature:
  - Tenant isolation: one organization cannot read or change another's data.
  - Ledger: points cannot be credited twice with the same QR code; transactions are never updated or deleted.
  - Permissions: each role can only do what it should.
  - i18n: every key exists in `en`, `nb`, `es` and `it`.
- E2E tests run in at least two locales (`en` and `nb`) and on a mobile viewport for the customer app.
- Coverage is reported, not enforced; the goal is that business rules are 100% covered by unit tests.
- Test data is fake. Never production data.
