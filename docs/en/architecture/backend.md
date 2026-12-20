# Backend

**English** · [Español](../../es/architecture/backend.md)

Product API in Java with Spring Boot (D-28); contract, validation and idempotency in `api.md`.

## Technology (Q-02, decided in D-28)

| | Spring Boot (Java 21) | NestJS (TypeScript) |
|---|---|---|
| Language | Different from the frontend | Same as the frontend |
| Transactions and ledger | Very mature (`@Transactional`, JPA/JDBC) | Good (Prisma or TypeORM) |
| OpenID Connect token validation | Spring Security resource server, very mature | Passport, good |
| OpenAPI generation | springdoc-openapi | `@nestjs/swagger` |
| Validation | Bean Validation | class-validator or Zod |
| Integration tests | JUnit + Testcontainers | Vitest + Testcontainers |
| Migrations | Flyway | Prisma Migrate or Flyway |

**Decision: Spring Boot (D-28).** It is the team's stated preference, and it is especially solid for what matters most here: database transactions, security and multi-tenancy. The main advantage of NestJS, one language for frontend and backend, is largely covered by the OpenAPI contract (D-20): types, client and validation schemas reach the frontend generated, not written twice. NestJS is the better choice only if the team prefers to work in a single language.

Returns error codes instead of messages (the frontend translates them) and uses message bundles (`messages_{en,nb,es,it}.properties`) only for text it sends directly, such as sign-in code emails. See `docs/en/architecture/i18n.md`.

Created in the build phase (see `docs/en/plan.md`).
