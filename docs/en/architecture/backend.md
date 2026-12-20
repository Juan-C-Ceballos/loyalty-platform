# Backend

**English** · [Español](../../es/architecture/backend.md)

Product API. Technology pending Q-02 (`docs/en/discovery/open-questions.md`); candidate: Java 21 + Spring Boot 3 + PostgreSQL + Flyway.

Returns error codes instead of messages (the frontend translates them) and uses message bundles (`messages_{en,nb,es,it}.properties`) only for text it sends directly, such as sign-in code emails. See `docs/en/architecture/i18n.md`.

Created in the build phase (see `docs/en/plan.md`).
