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
