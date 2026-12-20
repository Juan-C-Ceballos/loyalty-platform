# Domain model

**English** · [Español](../../es/architecture/domain-model.md)

## Tenant hierarchy

```mermaid
flowchart TD
  O["Organization<br/>holds the license, plan/subscription"] --> B["Brand<br/>commercial brand of the organization"]
  B --> L["Location<br/>physical restaurant: points are earned and redeemed"]
  P["Program<br/>the points club and its rules"] -. "participating locations<br/>(may span brands; later, different owners)" .-> L
```

Keeping **Program** separate from **Organization** lets a group share points across all its brands and, later, build programs with locations from different owners.

## Entities

| Entity (table) | What it is | Notes |
|---|---|---|
| `organization` | Holds the license | Plan, subscription status, currency, default locale, enabled locales |
| `brand` | Commercial brand of the organization | Logo and colors can override the organization's |
| `location` | Physical restaurant | Belongs to a brand |
| `program` | The points club | Points per currency unit, expiry, tiers |
| `program_location` | Locations participating in a program | |
| `customer` | The person, **global** account | Signs in with email or phone + one-time code; preferred locale |
| `membership` | Customer ↔ Program | One person can belong to several clubs; current tier |
| `purchase` | Recorded by the location | Amount, receipt number, cashier, location |
| `purchase_token` | The QR code of a purchase | Unique, single-use, expires within minutes |
| `points_transaction` | Ledger, **insert-only** | Type: earn, redeem, expire, adjust. Records the originating location |
| `reward` | Catalog per location or program | Point cost, stock, validity, category (food, merch); translatable name and description |
| `redemption` | A reward request | Code with expiry; validated by the cashier |
| `staff_user` + `role` | Staff | Organization admin, location manager, cashier |
| `settings` | Branding and extra rules | Logo, colors, club name (translatable), subdomain, extra rules (e.g. "double points on Tuesdays") |

## Key rules
- **Balance = sum of transactions**. There is no balance field that gets overwritten: this provides auditing and expiry at no extra cost (it can be cached later, but the ledger is the source of truth).
- **Origin of every point**: each transaction records the location where it was earned, even if unused at first. Needed for settlement between locations (Q-06).
- **Multi-tenancy**: every business table has `organization_id` and every dashboard query filters by it. The customer is global, but their memberships and transactions belong to a program.
- **Translatable content**: text entered by tenants (reward names, club name) is stored per locale (Q-10).

## The QR code
A fixed QR code on the table does not work (anyone can scan it many times). Instead:
1. The cashier enters the amount → the backend creates a random `purchase_token`, single-use, expiring within a few minutes.
2. The customer scans it and signs in; in a single transaction the backend marks the token as used and creates the earn transaction.
3. Redemption is the other way round: the customer shows their redemption code and the cashier validates it.

## High-level architecture

```mermaid
flowchart LR
  C["Customer PWA"] --> API["Backend API"]
  S["Staff dashboard"] --> API
  API --> DB[("PostgreSQL")]
```

- Frontend: one React app with two areas (customer and dashboard).
- Backend: REST API (technology: Q-02).
- Database: PostgreSQL 17 with versioned migrations; local in Docker, managed in staging/production (D-09).
