# PLAN

**English** · [Español](../es/plan.md)

## Current phase: Discovery

Goal: agree on the MVP requirements with the product owner. Work happens in [`docs/en/discovery/`](discovery/README.md).

## Phases

1. **Discovery** ← now. Requirements `agreed`, open questions for the MVP answered.
2. **MVP definition**. Split the agreed requirements into build stages (one file per stage, created then).
3. **Build**.
4. **Pilot** with the first customer.

## Next steps

- [ ] **Next: design system.** Inputs: `docs/en/design/inspiration.md`, D-15 and REQ-60 to REQ-66; the owner provides the remaining interface features. From them, define components, screens and final tokens in `docs/en/design/design-system.md` (replaces the v0 tokens of `brand.md`).
- [x] First review sent and answered (`notes/2026-12-24-first-review-answers.md`).
- [ ] **Decide the delivery model** (Q-23, `business/delivery-model.md`): it affects wallets, backoffice, hosting and price.
- [ ] Second round with the product owner: wallets (Q-28), reports (Q-30), and the ideas of 2026-12-28 (Q-35, Q-39).
- [x] Waiter screens redesigned for a phone in prototype v3 (D-38). The feedback on wallets is still pending (Q-28).
- [ ] On hold: order system of the pilot (Q-26), until its administrator is consulted.
- [ ] **Pending modeling**: staff roles and permissions (Q-15) and subscription plans (Q-16), before the build phase.
- [ ] Create a general email address for the project (tests, support notifications); owner task.
- [ ] Landing page to present the product (REQ-53).
- [x] Backend: Spring Boot (D-28).
- [x] Identity provider: Keycloak for now (D-29).
- [ ] **Before production**: review the identity provider with real prices (keep Keycloak or migrate, D-29).
- [ ] Answer Q-03 (hosting) before the build phase. Deployment detail (containers, environments) is designed with the first build stage, which deploys a minimal skeleton to staging; it is not left for the end.
- [ ] Choose a product name (Q-01, deferred).
- [x] GitHub repository created and pushed (`main`, `develop`).
- [x] Apply `docs/en/engineering/github-setup.md` ("Now" section).
- [x] Add `docs` as a required status check (`docs/en/engineering/github-setup.md`).
- [x] Add `pr-title` as a required status check once the workflow has run (`docs/en/engineering/github-setup.md`).
- [ ] Have a native speaker review the `nb` and `it` columns of `docs/en/glossary.md`.

## Log

<!-- Most recent first: ### YYYY-MM-DD · what happened -->

### 2026-12-28
- Clickable prototypes v3: customer, waiter and panel (`design/prototype.md`).
- Rounding up, one customer per purchase and claiming later with a code (D-42 to D-44; D-23 replaced).
- Customer code, rewards per location, goals of the first version, survey as a module, alcohol excluded and product stock out of scope (D-45 to D-51). Points stay and rewards can be discounts, applied by the restaurant (D-52, D-53). The customer confirms the purchase (D-54). No claim limit; a report instead (D-55). Each reward is redeemed separately (D-56). Products are promoted with a reward on offer (D-57). Customers join a program in the app before earning (D-58). Only the admin creates locations and programs (D-59).
- Collaborator roles in the repository, `product` and `developer`, with the `set-role` and `save-work` skills (D-60). Not yet tested in a real session.
- Ideas recorded as notes and open questions (Q-32 to Q-44): cashback, customer code, confirmation and survey, rewards per location, categories and goals, other industries, membership at the pilot. Research on miles programs.

### 2026-12-24
- First review answered: waiter role, 24-month expiry, promotional emails and tiers in the MVP, mobile-first waiter screens (D-35 to D-38); 12 requirements agreed.
- New questions Q-23 to Q-31; delivery model per customer under review. Q-27, Q-29 and Q-31 answered (D-39 to D-41); integrations proposal.

### 2026-12-20
- Repository structure, English everywhere, i18n approach, discovery docs, configuration and legal drafts.
- Working name `loyalty-platform`; launch locales en, nb, es, it; engineering policies (`docs/en/engineering/`) and feature doc template.
- Database decision (D-09), no AI attribution in commits, bilingual docs in `docs/en/` and `docs/es/` (D-10).
- Mermaid-only diagrams (D-12); repository set up for working sessions: skills, shared settings, docs check in CI, glossary (D-13).
- Brand guide with v0 tokens and `brand` skill (D-14); design system scheduled as the next step.
- Interface quality rules (D-15, REQ-60 to REQ-66), motion and breakpoint tokens, inspiration analysis.
- Generated changelog with git-cliff and `pr-title` check (D-16).
- Discovery round 2: sign-in, authorization, environments, API contract, idempotency, themes, wallets, factories, scale (D-17 to D-27; Q-04 and Q-09 answered). Backend: Spring Boot (D-28). Pilot volume estimate (`notes/2026-12-20-pilot-volume.md`). Identity provider: Keycloak, reviewed before production (D-29). Entity map, prototype v2 and first review page; feedback round: brand v0.1, sidebar, stacked wallets, fixed roles proposal (D-30 to D-32). Answers: 1 point per 10 (D-33), email sign-in without SMS (D-34); Q-01 and Q-07 deferred.
