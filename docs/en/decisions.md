# Decisions

**English** · [Español](../es/decisions.md)

Closed decisions only. Open topics live in [`discovery/open-questions.md`](discovery/open-questions.md). Numbers are never reused; to revert a decision, add a new one that replaces it.

### D-01 · Monorepo
2026-12-20. One repository with `frontend/`, `backend/`, `docs/en/` and `design/`. Can be split later.

### D-02 · English everywhere
2026-12-20. The product targets Norway first and other markets later: code, database, docs and file names in English. User-facing text always goes through i18n.

### D-03 · Frontend i18n with react-i18next
2026-12-20. `i18next` + `react-i18next`, JSON files per locale; money and dates with `Intl`. Launch locales: `en` (fallback), `nb`, `es`, `it`, translated feature by feature during development. The most used option for React, and its files are easy to hand to a translator.

### D-04 · One currency per organization
2026-12-20. Each organization works in a single currency (e.g. NOK), set at onboarding. No multi-currency: amounts entered at the till are always in that currency, and any conversion for a customer paying in another currency happens outside the app (card/payment terminal).

### D-05 · Generic product, pilot as a customer
2026-12-20. Docs and code describe the general product. The pilot customer is merely the first organization configured; it is only named in `docs/en/notes/`.

### D-06 · Working name `loyalty-platform`
2026-12-20. Folder and repository name until the product name is chosen (Q-01).

### D-07 · Engineering policies
2026-12-20. Git flow with `main`/`develop`, Conventional Commits, squash into `develop`, SemVer releases; GitHub Actions with staging on `develop` and production on `main` after manual approval; unit + integration + E2E tests with full regression before every release; one feature doc per feature. Details in `docs/en/engineering/`.

### D-08 · Public repository, proprietary license
2026-12-20. The repository is public so GitHub enforces branch rulesets on the free plan. Visible is not open source: `LICENSE` reserves all rights. Never commit secrets, real customer data, prices or contracts: quotes go in `docs/private/quotes/` (ignored by git).

### D-09 · Plain PostgreSQL, hosted database switched by environment variables
2026-12-20. Development and tests use PostgreSQL 17 in Docker (same major version as the hosted one). Staging and production use a managed PostgreSQL (Supabase is the candidate, EU region, Q-03), reached only through `DB_URL`, `DB_USER` and `DB_PASSWORD`. The app uses Supabase **only as a Postgres host**: no Supabase Auth, RLS policies or client SDK, so the database can be moved to any provider. Schema changes only through the backend's migrations, never by hand in the Supabase dashboard.

### D-10 · Bilingual documentation (English + Spanish)
2026-12-20. Refines D-02 for docs: docs live in two mirror folders, `docs/en/` (English, source of truth) and `docs/es/` (Spanish), with the same subfolders and file names, updated together in the same commit. The team works in Spanish; the English version is for customers and future collaborators. Code, identifiers and file names stay in English. English only: root `README.md`, `CLAUDE.md`, the short READMEs in code/design folders, `.github/` templates, `LICENSE`.

### D-11 · Impersonal, formal tone
2026-12-20. The app and the documentation use an impersonal, formal tone in every language: no casual expressions, no slang, no contractions, and no direct address when an impersonal form works ("Scan the code", "Points credited", "The cashier validates the code"). Where direct address is unavoidable: `en` "you", `es` "usted", `it` "Lei", `nb` "du" (the only standard form in modern Norwegian). Spanish is neutral, not regional. Details in `architecture/i18n.md`.

### D-12 · Diagrams only in Mermaid
2026-12-20. Every diagram (functional or technical) is written in Mermaid inside the Markdown doc it belongs to, in both `docs/en/` and `docs/es/` with translated labels. No other diagram tools or image files for diagrams. Reasons: plain text that can be reviewed in diffs, rendered by GitHub and by the review HTML pages. Large diagrams are split into several small ones.

### D-13 · Repository set up for working sessions with Claude
2026-12-20. Sessions start from `CLAUDE.md` and `docs/en/plan.md` and read only `docs/en/` for context. Shared settings in `.claude/settings.json` (permissions, no AI attribution, the prototype bundle blocked from reading). Repeatable flows are skills in `.claude/skills/` (`new-feature`, `new-decision`, `close-session`, `review-page`). `scripts/check-docs.py` checks the docs mirror and links, locally and in the `docs` CI job. `docs/en/glossary.md` fixes one term per concept. Review pages for the product owner live in `docs/reviews/`, in Spanish only.

### D-14 · Brand in two layers, tokens only
> Extended by D-24 (themes and tenant colors).

2026-12-20. The platform has its own brand (fixed tokens for neutrals, states, typography and spacing) and each tenant can override only the primary color and logo in the customer app, subject to a 4.5:1 contrast check. Every HTML page and screen uses the tokens of `design/brand.md`, never hard-coded values. The v0 tokens are provisional until the design system is defined.

### D-15 · Interface quality rules
2026-12-20. Every screen of the app follows these rules (REQ-60 to REQ-66):
- **Responsive**, mobile first for the customer app, with the breakpoints of `design/brand.md`. The staff dashboard works from tablet width up.
- **No hard-coded visual values** (colors, sizes, spacing, radii, durations): only tokens (D-14).
- **No hard-coded text**: only i18n keys (D-03).
- **Smooth motion**: short transitions on `transform` and `opacity`, using the motion tokens; reduced or removed when the user enables `prefers-reduced-motion`.
- **Skeleton loading** for content that loads from the API, with the same layout as the final content (no layout shift), plus explicit empty and error states.
- **Calm, warm and appetizing visual style** that invites customers to come back; direction and references in `design/inspiration.md`.

### D-16 · Generated changelog, validated pull request titles
2026-12-20. Two separate records: the **log** in `plan.md` tracks work sessions (only the last five entries; older ones move to `log-archive.md`), and **`CHANGELOG.md`** tracks product changes per version. The changelog is never written by hand: at each release it is generated with git-cliff (`cliff.toml`) from the squash commits, whose messages are the pull request titles. The required `pr-title` check rejects any pull request whose title is not a Conventional Commit, so the changelog is always well formed. A check that forces editing the changelog in every pull request was rejected: every pull request would conflict on the same lines and the information would be written twice.

### D-17 · Sign-in with an external OpenID Connect provider
2026-12-20. Sign-in is delegated to an identity provider that implements OpenID Connect (an industry standard); the platform does not store passwords or build sign-in from scratch. Customers: one-time code and Google. Staff: email and password with 2FA, or Google. The backend only validates the provider's tokens, so the provider can be replaced. Which provider: Q-14.

### D-18 · Authorization denied by default
2026-12-20. The identity provider says who the user is; what the user may do lives in the platform database. Every endpoint is denied unless the permission matrix explicitly allows it for a permission. Roles are sets of permissions per organization (predefined roles plus custom ones, Q-15). An organization always keeps at least one admin. The platform administrator role is outside every organization and is the only one that acts across organizations, with 2FA and audit log.

### D-19 · Environments and their databases
2026-12-20. Four environments, each with its own database and the same migrations:

| Environment | Database | Data |
|---|---|---|
| Local | PostgreSQL in Docker on the developer's machine | Fake data from the factories (D-26); reset at will |
| CI | Temporary PostgreSQL per test run (Testcontainers), discarded afterwards | Created by each test |
| Staging | Hosted, deployed from `develop` | Fake data only |
| Production | Hosted, deployed from `main` | Real data; only here |

Local is never production, and real data never leaves production.

### D-20 · API contract with OpenAPI
2026-12-20. The backend generates an OpenAPI description of every endpoint, committed as `openapi.yaml`; CI fails if it is outdated. Swagger UI is enabled only in local and staging, behind sign-in, and never in production. The same file generates the frontend types, API client and validation schemas, and the Postman collection with contract tests. Details in `architecture/api.md`.

### D-21 · Idempotent write operations
2026-12-20. Every operation that credits, redeems or adjusts points is idempotent: repeating it (network retry, double tap, timeout) has the same effect as doing it once. Mechanisms: an `Idempotency-Key` header stored with the response, unique constraints (a purchase token is used once; one ledger entry per source operation) and a single database transaction. Details in `architecture/api.md`.

### D-22 · Points expiry configurable per program
2026-12-20. Answers Q-04. Each program sets whether points expire and after how many months; new programs take the organization's default. Since points belong to a program, a location that needs different rules uses its own program.

### D-23 · No points without an account
2026-12-20. Answers Q-09. Points are credited only to a signed-in customer who scans the purchase QR before it expires; purchases cannot be claimed later.

**Replaced by D-44.**

### D-24 · Light and dark themes
2026-12-20. Every app supports a light and a dark theme built with the same tokens (`design/brand.md`). Each organization decides whether its customers see the theme switch, and sets its logo and its primary and secondary colors; every color passes the contrast check in both themes, otherwise the platform adjusts it. Extends D-14.

### D-25 · One wallet per program
2026-12-20. A customer has one global account and one membership (wallet) per program. Points earned in a program can only be used in that program's locations. Each organization decides which locations share a program: one program for all of them (shared points) or several (separate wallets). Partially answers Q-06: settlement is only needed if a program ever mixes owners.

### D-26 · Test data factories
2026-12-20. Tests build their data with factories: functions that create valid objects with fake values and accept overrides for each case. The same factories serve unit, integration and end-to-end tests and seed the local database. Frontend tools: Vitest (Jest-compatible, native to Vite), Testing Library and Playwright. The Postman collection generated from OpenAPI runs contract tests with factory data (D-20).

### D-27 · Scale target
2026-12-20. The model and architecture are sized for about 50 restaurants of one group: in the order of 100,000 customers and a few million ledger entries per year (assumption to validate with the product owner). Indexes and a cached balance per membership, rebuilt from the ledger, are planned from the start; no sharding or microservices.

### D-28 · Backend with Spring Boot
2026-12-20. Answers Q-02. The backend uses Java (current LTS version) with Spring Boot: Spring Security as OpenID Connect resource server, Flyway migrations, springdoc-openapi, Bean Validation, JUnit and Testcontainers. Reasons in `architecture/backend.md`.

### D-29 · Keycloak as identity provider, reviewed before production
2026-12-20. Answers Q-14 for now. Development and the first stages use Keycloak: a container next to PostgreSQL, with its configuration (realm, applications, roles, Google sign-in) versioned in the repository. Before going to production the choice is reviewed: keep Keycloak (and operate it) or move to a managed service, comparing real prices for the expected monthly active users. The design keeps that migration possible (`engineering/security.md`, "Changing the identity provider").

### D-30 · Brand tokens v0.1
2026-12-20. Answers Q-21. The first palette was rejected. v0.1 adopts warm neutrals (off-white and sand backgrounds), a sage primary and a terracotta secondary for the platform, large radii (`--radius-lg`, `--radius-xl`) and two shadow levels. Each points transaction type gets its own color (earn, redeem, expire, adjust), always together with an icon and a label. Scrollbars are thin and use the primary color. Every pair passes 4.5:1 in both themes. Still provisional until the design system.

### D-31 · Collapsible sidebar navigation
2026-12-20. Every web panel (till, organization dashboard, platform backoffice) uses a sidebar that collapses to icons; the choice is remembered. The customer app uses a bottom navigation with a central scan button on phones and the same collapsible sidebar from the `md` breakpoint.

### D-32 · Stacked wallets and active wallet theme
2026-12-20. In the customer app the wallets are stacked cards; switching brings the next one to the front. The theme of the organization that owns the active wallet applies to the whole app: primary and secondary colors, logo and a subtle background tint derived from the primary color.

### D-33 · Default earning rate: 1 point per 10 currency units
2026-12-20. Answers Q-05. New programs earn 1 point for every 10 units of the organization's currency (1 point per 10 NOK in Norway). Each organization can change it per program.

### D-34 · Customer sign-in by email, no SMS
2026-12-20. Answers Q-08. Customers sign in with a one-time code sent by email, or with Google. No SMS: it adds a cost per message and a phone number is not needed. The phone is not collected.

### D-35 · Staff roles: admin, location manager and waiter
2026-12-24. The product owner confirms that three roles are enough, and that the person who deals with the customer is the **waiter**. `waiter` replaces `cashier` everywhere. The exact permissions of each role stay open (Q-15).

### D-36 · Default points expiry: 24 months
2026-12-24. Answers Q-22. New programs start with a 24-month expiry; the product owner also considers 18. Each program can change it (D-22).

### D-37 · Promotional emails and customer tiers in the MVP
2026-12-24. Answers Q-17 and Q-19: the product owner wants both from the start. Promotional emails go only to customers who gave marketing consent, and every email allows unsubscribing (GDPR). The rules of the tiers are open (Q-25). Automatic promotions such as double points stay out of the MVP (REQ-92).

**Tiers move to the second version: see D-47.**

### D-38 · Waiter screens are mobile first
2026-12-24. At the pilot, the waiter does everything on a single mobile device. The screens to add points and validate redemptions are designed for a phone first. Extends D-15 and D-31, which placed them on a tablet or desktop panel; managers and admins keep the web panel.

### D-39 · Vipps to add points when paying
2026-12-24. Answers Q-27. The purpose of the Vipps integration is to add the points when the customer pays, not to sign in. It stays out of the MVP: it depends on the integration with the order system (Q-26). Findings in `architecture/integrations.md`.

### D-40 · One account per waiter
2026-12-24. Answers Q-29. Each waiter has their own account, so every action is attributed to a person in the audit log. The account can store the number the waiter has in the order system.

### D-41 · The four launch languages are kept
2026-12-24. Answers Q-31. Confirms D-03: `en`, `nb`, `es` and `it` from the start. Each organization enables the ones it needs; the pilot enables Norwegian and English.

### D-42 · Points are rounded up
2026-12-28. When the amount does not give a whole number of points, the result is rounded up: 645 NOK at 1 point per 10 earns 65 points. Complements D-33.

### D-43 · One purchase, one customer
2026-12-28. The points of a purchase are credited in full to a single customer, once. They are never split, even if several customers share the table.

### D-44 · Purchases can be claimed later with a code
2026-12-28. Replaces D-23 and answers Q-09 again. At busy times the customer should not have to scan or sign up at the table: they can take the code of the purchase and enter it later on the website. Points are still credited only to a signed-in customer.

- The code is random and single-use. The receipt number is not enough: it is usually sequential and can be guessed.
- The period to claim is set per program; 1 month by default.
- There is no limit of claims per account; a report shows the accounts with many claims (D-55).
- The points expire counting from the purchase, not from the claim.

Preprinted cards with a code were considered and rejected.

### D-45 · The waiter can credit points with the customer's code
2026-12-28. Answers Q-34. Second way to earn, next to the QR code of the purchase: the customer shows an identification code (QR and text), the waiter scans or types it, enters amount and receipt, and the points are credited at once. The code only serves to earn, never to redeem. The waiter sees which customer it belongs to, and the customer gets a notice.

### D-46 · Rewards per location with a shared wallet
2026-12-28. Answers Q-36. A location can have its own rewards even when it shares the wallet with others; they are redeemed only there. The organization admin and the location manager can create them. Stock is counted per location: the same cap can be available in one and sold out in another. Reports show points earned at one location and spent at another.

### D-47 · Goals of the first version; tiers in the second
2026-12-28. Answers Q-37. The first version aims at two goals: that the customer returns, and promoting products or product categories. Tiers move to the second version, designed from the real behaviour of the customers; this changes the part of D-37 that placed them in the MVP. The product owner agreed with the change. In the first version the customer returns for the points and rewards themselves; an extra benefit for returning within a period also waits for the second version (Q-42). How a product is promoted: D-57.

### D-48 · The survey is an optional module
2026-12-28. Answers part of Q-35. The satisfaction survey can be switched on or off by each organization. By default it appears after every purchase that earns points, because it asks about that specific service; the frequency is configurable. The points never depend on answering.

Each organization writes its own questions, as many as it needs. For each question it chooses whether it has a scale from 1 to 5 and whether it has a text field, optional or required.

Each organization also chooses whether the answers are anonymous or show the customer. The customer sees which one applies before answering.

### D-49 · Alcohol is excluded
2026-12-28. Answers Q-38. Alcohol earns no points and is not offered as a reward. Without integration with the order system, the waiter enters the amount without alcohol. The platform cannot detect alcohol in an amount, so complying is the responsibility of the restaurant, and the license contract must say so. It can be reviewed with legal advice.

### D-50 · Product stock and benefits per product belong to the order system
2026-12-28. The platform does not manage the stock of the products on sale nor calculate a percentage per product sold: that is the role of the order system. It manages only the stock of its rewards, and that stock is optional: a cap has units, a dish made to order does not.

### D-51 · Other industries are a condition for the design, not a goal
2026-12-28. Answers Q-40. The first version is only for restaurants. It is built so that other events, such as attendance at a gym, can earn points later without rebuilding it. No screen or function is added now for other industries.

### D-52 · Points stay; a reward can be a discount
2026-12-28. Answers Q-33. The program uses points, not cashback. Besides an item, a reward can be a discount that the customer obtains with points: a percentage on the whole order or on one product, up to 100% (a free product). The restaurant chooses the percentage. The waiter validates the redemption and applies the discount by hand in the order system, so no integration is needed. How it is applied is up to the restaurant (D-53).

### D-53 · Applying a discount is managed by the restaurant
2026-12-28. Answers Q-43. The platform's part ends when the redemption is validated. Points are calculated on the final amount of the receipt, with or without a discount. Whether discounts are combined, whether they have a maximum, how alcohol is left out of them and whether the staff applies the right one are matters of the restaurant and its order system. The platform sets no rules or checks for them.

### D-54 · The customer confirms the purchase before receiving the points
2026-12-28. Answers part of Q-35. After scanning the QR code, or entering the code later, the customer sees the location, the amount, the points and the account, and confirms. Only then are the points credited and the code used. With "It is not my purchase" nothing is credited and the code stays valid until it expires. When the waiter scans the customer's code (D-45) there is no confirmation: the points are credited at once and the customer gets a notice.

The customer who confirms does not have to be the person who paid: someone else can pay, and the points go to the account that confirms.

### D-55 · No limit of claims per account; a report instead
2026-12-28. Answers Q-32 and changes the limit set in D-44. Claiming later is a normal way to earn at busy times, so a limit would penalize frequent customers. The random single-use code and the period to claim already protect it. The remaining risk is someone of the staff using codes that nobody claimed: the location manager sees a report of the accounts with many claims. No account is blocked automatically.

### D-56 · Each redeemed reward is a separate transaction
2026-12-28. A customer who wants several rewards requests them one by one. Each one has its own redemption code, its own validation by the waiter and its own ledger entry, so one can expire or be rejected without affecting the others.

The platform has no rules, nor settings, on combining rewards. Whether several can be used in one visit is up to each restaurant, outside the platform; this extends D-53 to every reward.

### D-57 · Products are promoted with a reward on offer
2026-12-28. Answers Q-41. In the first version, a product or category is promoted with a reward on offer: between two dates it costs fewer points and appears first in the list, for example a dessert for 60 points instead of 100. It can be an item or a discount (D-52) and needs no integration. A benefit for buying the product waits for the integration with the order system (Q-26).

### D-58 · The customer joins a program in the app before earning
2026-12-28. Answers Q-44. A customer joins a program by an explicit step in the app: the app shows the program and its terms, and the customer accepts them once. Only then does the wallet exist and can receive points. A purchase never adds a customer to a program on its own.

A customer who scans or claims a purchase of a program not joined yet is asked to join first; the code stays valid until it expires (D-44), so the purchase is not lost. With the customer code (D-45), the waiter sees that the customer has not joined and no points are credited; the purchase QR code is used instead.

### D-59 · Only the admin creates locations and programs
2026-12-28. Answers part of Q-15. The organization admin creates and edits locations and programs from the panel, without approval from the provider. The location manager and the waiter cannot. A program without locations is not shown to customers. When a location moves to another program, the points already issued stay in the previous one. Whether a subscription plan limits the number of locations is still open (Q-16).

### D-60 · Collaborator roles in the repository
2026-12-28. Each copy of the repository has a role. `product` is for people who define the product and do not write code: Claude talks without git terms, handles saving and sending for review, and can change only documentation and prototypes. `developer` has full access. The role is stored on each computer, never in the repository. The permissions prevent accidents; the barrier is the pull request on GitHub, merged by the owner (`engineering/collaborator-roles.md`).
