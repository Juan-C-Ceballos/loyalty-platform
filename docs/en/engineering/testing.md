# Testing

**English** · [Español](../../es/engineering/testing.md)

| Level | What it covers | Frontend | Backend | Where it runs |
|---|---|---|---|---|
| **Unit** | Pure logic: points calculation, formatting, validation, components in isolation | Vitest + Testing Library | JUnit 5 + Mockito | every PR |
| **Integration** | API + real database: endpoints, transactions, migrations, tenant isolation | — | Spring Boot Test + Testcontainers (PostgreSQL) | every PR |
| **UI / end-to-end** | Real browser against the full app | Playwright | — | smoke on every PR; full suite on staging |
| **API contract** | Every endpoint against `openapi.yaml`: status codes and response schemas | — | Postman collection generated from OpenAPI, run with Newman | after deploy to staging, before release |
| **Regression** | The whole E2E suite + all of the above | | | after deploy to staging, nightly, before release |

(Backend tools are those of Spring Boot, D-28. Vitest is used instead of Jest: same API, but it shares the Vite configuration.)

## Test data factories (D-26)

Each entity has a factory that returns a valid object with fake values; each test overrides only what matters to it:

```ts
// frontend/src/test/factories/customer.ts
export const customerFactory = (overrides: Partial<Customer> = {}): Customer => ({
  id: faker.string.uuid(),
  email: faker.internet.email(),
  preferredLocale: 'en',
  ...overrides,
});

const customer = customerFactory({ preferredLocale: 'nb' });
```

- One factory per entity, valid by default, in `src/test/factories/` (frontend) and the equivalent backend test package.
- No shared mutable fixtures: every test creates its own data.
- The same factories seed the local database and feed the Postman collection.

## Rules
- Tests next to the code (`*.test.ts(x)`; `src/test/java/...`). E2E tests in `e2e/`.
- Every bug fix comes with a test that fails without the fix: this is how the regression suite grows.
- Every feature lists its test cases in its feature doc (`docs/en/features/`), and each case is covered at some level.
- **Mandatory tests**, whatever the feature:
  - Tenant isolation: one organization cannot read or change another's data.
  - Ledger: points cannot be credited twice with the same QR code; transactions are never updated or deleted.
  - Permissions: each role can only do what it should.
  - i18n: every key exists in `en`, `nb`, `es` and `it`.
  - Idempotency: repeating a write request with the same key does not change the result (D-21).
  - Authorization matrix: every endpoint denies the roles that are not allowed (D-18).
- E2E tests run in at least two locales (`en` and `nb`) and on a mobile viewport for the customer app.
- Coverage is reported, not enforced; the goal is that business rules are 100% covered by unit tests.
- Test data is fake. Never production data.
